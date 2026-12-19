import "server-only";
import { and, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import {
  crosswalkPerson,
  entity,
  resource,
  sourceConnection,
} from "@/db/schema";
import {
  assembleFetchers,
  type Fetcher,
  pickWindow,
  runCapture,
  type SyncResult,
} from "@/lib/capture-sync";
import {
  draftForEntity,
  draftSignalsForResource,
  type DraftSummary,
  type EntityDraftSummary,
} from "@/lib/draft-db";
import { graphCalendarSource } from "@/lib/integrations/graph-calendar";
import { graphMailSource } from "@/lib/integrations/graph-mail";
import {
  freshOutlookAccessToken,
  getOutlookConnection,
} from "@/lib/integrations/outlook-store";

// One sync both captures raw events and drafts them into confirmable signals.
export type SyncEntityResult = SyncResult & { drafted: EntityDraftSummary };

// Wires the real tokens/connections into the capture orchestrator and runs one
// sync for an entity. Called by the daily cron route (unattended, actorId null)
// and by the "Sync now" action (actorId = the manager who clicked).

const INTERNAL_DOMAINS = ["brooksstevens.com"];
// Look back a full week: capture is idempotent and Draft never touches a block
// the person confirmed or dismissed, so a wide window costs nothing and means a
// missed cron run, a late-synced mailbox, or a re-mapped crosswalk still lands.
const WINDOW_DAYS = 7;
// Miro has no "changed since" filter: every board edited inside the window is
// read whole (about 90 seconds for a 6,600-item board). Two days covers the
// daily run plus one missed run without re-reading a week of boards each
// night. Miro also keeps only the last change to each item, so looking further
// back would recover little.
const MIRO_WINDOW_DAYS = 2;

export async function syncEntity(opts: {
  entityId: string;
  actorId?: string | null;
}): Promise<SyncEntityResult> {
  const [ent] = await db
    .select()
    .from(entity)
    .where(and(eq(entity.id, opts.entityId), isNull(entity.deletedAt)))
    .limit(1);
  if (!ent) throw new Error("No entity to sync.");

  // Monday and Miro: our people's user ids in each, so we capture their
  // activity across ALL boards (unmapped boards land as unresolved drafts to
  // link) and nobody else's.
  const memberIds = async (system: "monday" | "miro") => {
    const rows = await db
      .select({ id: crosswalkPerson.sourceUserId })
      .from(crosswalkPerson)
      .where(
        and(
          eq(crosswalkPerson.entityId, ent.id),
          eq(crosswalkPerson.sourceSystem, system),
          isNull(crosswalkPerson.deletedAt),
        ),
      );
    return [...new Set(rows.map((r) => r.id).filter((x): x is string => !!x))];
  };
  const mondayMemberUserIds = await memberIds("monday");
  const miroMemberUserIds = await memberIds("miro");

  // Outlook: one binding per connected mailbox.
  const conns = await db
    .select()
    .from(sourceConnection)
    .where(
      and(
        eq(sourceConnection.entityId, ent.id),
        eq(sourceConnection.provider, "outlook"),
        eq(sourceConnection.status, "connected"),
        isNull(sourceConnection.deletedAt),
      ),
    );
  const outlook = conns
    .filter((c) => c.externalAccountId)
    .map((c) => ({
      entraId: c.externalAccountId as string,
      getToken: () => freshOutlookAccessToken(c),
    }));

  const nowMs = Date.now();
  const window = pickWindow(nowMs, WINDOW_DAYS);
  const warnings: string[] = [];
  const actor = { orgId: ent.organizationId, actorId: opts.actorId ?? null };

  const fetchers = assembleFetchers({
    window,
    mondayToken: process.env.MONDAY_API_TOKEN,
    mondayMemberUserIds,
    hubspotToken: process.env.HUBSPOT_SERVICE_KEY,
    miroToken: process.env.MIRO_API_TOKEN,
    miroMemberUserIds,
    miroWindow: pickWindow(nowMs, MIRO_WINDOW_DAYS),
    onWarning: (m) => warnings.push(m),
    outlook,
    internalDomains: INTERNAL_DOMAINS,
  });

  // Capture raw events, then draft them into confirmable signals over the same
  // window so one sync delivers ready-to-confirm time.
  const capture = await runCapture(db, actor, ent.id, fetchers);
  const drafted = await draftForEntity(db, actor, ent.id, {
    start: window.startISO,
    end: window.endISO,
  });

  // A source that returned less than everything is reported beside the
  // errors, so "Sync now" and the nightly run both show it.
  return { ...capture, errors: [...capture.errors, ...warnings], drafted };
}

export type SyncAllResult = {
  entities: { entityId: string; name: string; result?: SyncEntityResult; error?: string }[];
};

/** The nightly run: every live entity, each isolated so one failure never
 *  blocks the others. */
export async function syncAllEntities(): Promise<SyncAllResult> {
  const ents = await db
    .select({ id: entity.id, name: entity.name })
    .from(entity)
    .where(isNull(entity.deletedAt));
  const out: SyncAllResult = { entities: [] };
  for (const e of ents) {
    try {
      const result = await syncEntity({ entityId: e.id, actorId: null });
      out.entities.push({ entityId: e.id, name: e.name, result });
    } catch (err) {
      out.entities.push({
        entityId: e.id,
        name: e.name,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }
  return out;
}

/**
 * Per-user unified refresh (the "Refresh from Outlook" button): capture this
 * user's own mail + calendar into activity_event, then draft their signals over
 * the range. Replaces the old direct calendar->signal path so meetings flow
 * through the same pipeline (and the same subject-matching) as everything else.
 */
export async function syncUserOutlook(
  entityId: string,
  appUserId: string,
  range: { start: string; end: string },
): Promise<{ drafted: DraftSummary }> {
  const [res] = await db
    .select()
    .from(resource)
    .where(
      and(
        eq(resource.entityId, entityId),
        eq(resource.userId, appUserId),
        isNull(resource.deletedAt),
      ),
    )
    .limit(1);
  if (!res) throw new Error("You don't have a resource in this entity.");

  const conn = await getOutlookConnection(entityId, appUserId);
  if (!conn?.externalAccountId) throw new Error("Outlook is not connected.");
  const token = await freshOutlookAccessToken(conn);
  const entra = conn.externalAccountId;
  const actor = { orgId: res.organizationId, actorId: appUserId };

  const fetchers: Fetcher[] = [
    {
      label: `outlook-mail:${entra}`,
      run: () =>
        graphMailSource(entra, INTERNAL_DOMAINS).fetch(
          token,
          range.start,
          range.end,
        ),
    },
    {
      label: `outlook-calendar:${entra}`,
      run: () =>
        graphCalendarSource(entra).fetch(token, range.start, range.end),
    },
  ];

  await runCapture(db, actor, entityId, fetchers);
  const drafted = await draftSignalsForResource(
    db,
    actor,
    entityId,
    res.id,
    range,
  );
  return { drafted };
}

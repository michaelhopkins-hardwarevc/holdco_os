import {
  captureActivities,
  type CaptureActor,
  type CaptureSummary,
} from "@/lib/capture-db";
import type { RawActivity } from "@/lib/integrations/capture";
import { graphCalendarSource } from "@/lib/integrations/graph-calendar";
import { graphMailSource } from "@/lib/integrations/graph-mail";
import { hubspotSource } from "@/lib/integrations/hubspot";
import { miroSource } from "@/lib/integrations/miro";
import { mondaySource } from "@/lib/integrations/monday";
import type { QueryDb } from "@/lib/queries";

// The capture orchestrator (WIS Day-One §3.1). Runs each configured source,
// gathers the normalized events, and funnels them through the capture pipeline
// (resolve + store). A source that fails is recorded and skipped — one bad
// connector never blocks the others or the events already gathered.

// A source pre-bound with its token + window, so the orchestrator is trivially
// testable with fakes. The real bindings (env tokens, per-user Graph tokens,
// crosswalked boards) are assembled by the caller.
export type Fetcher = { label: string; run: () => Promise<RawActivity[]> };

export type SyncResult = CaptureSummary & {
  sourcesRun: number;
  sourceLabels: string[];
  errors: string[];
};

export async function runCapture(
  db: QueryDb,
  actor: CaptureActor,
  entityId: string,
  fetchers: Fetcher[],
): Promise<SyncResult> {
  const raws: RawActivity[] = [];
  const errors: string[] = [];

  for (const f of fetchers) {
    try {
      const got = await f.run();
      raws.push(...got);
    } catch (e) {
      errors.push(`${f.label}: ${e instanceof Error ? e.message : String(e)}`);
    }
  }

  const summary = await captureActivities(db, actor, entityId, raws);
  return {
    ...summary,
    sourcesRun: fetchers.length,
    sourceLabels: fetchers.map((f) => f.label),
    errors,
  };
}

// --- Fetcher assembly (pure — no db/env/network at import time) -------------

export type CaptureWindow = { startISO: string; endISO: string };

/** A capture window ending "now" and reaching back `days` (with margin so a
 *  daily cron never misses events from a missed run). */
export function pickWindow(nowMs: number, days: number): CaptureWindow {
  return {
    startISO: new Date(nowMs - days * 86_400_000).toISOString(),
    endISO: new Date(nowMs).toISOString(),
  };
}

// A connected Outlook mailbox: its Entra id (the actor) and a lazy fresh-token
// getter (Microsoft rotates tokens, so we fetch one per run).
export type OutlookBinding = {
  entraId: string;
  getToken: () => Promise<string>;
};

export type AssembleInput = {
  window: CaptureWindow;
  mondayToken?: string | null;
  // Our people's Monday user ids — capture their activity across all boards.
  mondayMemberUserIds: string[];
  hubspotToken?: string | null;
  miroToken?: string | null;
  // Our people's Miro user ids: only their board edits are captured.
  miroMemberUserIds?: string[];
  // Miro reads whole boards, so it looks back a shorter time than the rest.
  miroWindow?: CaptureWindow;
  // Told when a source returned less than everything (a board read in part).
  onWarning?: (message: string) => void;
  outlook: OutlookBinding[];
  internalDomains: string[];
};

/**
 * Turn the available tokens/connections into bound fetchers for runCapture.
 * A source is included only when it can actually run: Monday needs a token AND
 * at least one of our people's user ids (to scope to our team's activity);
 * HubSpot needs its Service Key; Miro needs a token AND at least one of our
 * people matched to a Miro user; Outlook adds one fetcher per connected mailbox.
 */
export function assembleFetchers(input: AssembleInput): Fetcher[] {
  const w = input.window;
  const fetchers: Fetcher[] = [];

  if (input.mondayToken && input.mondayMemberUserIds.length > 0) {
    const token = input.mondayToken;
    fetchers.push({
      label: "monday",
      run: () =>
        mondaySource({ memberUserIds: input.mondayMemberUserIds }).fetch(
          token,
          w.startISO,
          w.endISO,
        ),
    });
  }
  if (input.hubspotToken) {
    const token = input.hubspotToken;
    fetchers.push({
      label: "hubspot",
      run: () => hubspotSource().fetch(token, w.startISO, w.endISO),
    });
  }
  if (input.miroToken && (input.miroMemberUserIds?.length ?? 0) > 0) {
    const token = input.miroToken;
    const memberUserIds = input.miroMemberUserIds ?? [];
    const mw = input.miroWindow ?? w;
    fetchers.push({
      label: "miro",
      run: () =>
        miroSource({ memberUserIds, onWarning: input.onWarning }).fetch(
          token,
          mw.startISO,
          mw.endISO,
        ),
    });
  }
  for (const o of input.outlook) {
    // Each connected mailbox contributes both sent mail and calendar meetings.
    fetchers.push({
      label: `outlook-mail:${o.entraId}`,
      run: async () =>
        graphMailSource(o.entraId, input.internalDomains).fetch(
          await o.getToken(),
          w.startISO,
          w.endISO,
        ),
    });
    fetchers.push({
      label: `outlook-calendar:${o.entraId}`,
      run: async () =>
        graphCalendarSource(o.entraId).fetch(
          await o.getToken(),
          w.startISO,
          w.endISO,
        ),
    });
  }
  return fetchers;
}

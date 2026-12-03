// @vitest-environment node
import { and, eq, isNull } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  auditLog,
  client,
  crosswalkProject,
  entity,
  organization,
  phase,
  project,
  user,
} from "@/db/schema";
import { createTestDb, type TestDb } from "@/db/test-helpers";
import type { TrackingOption } from "@/lib/integrations/accounting";
import {
  parseTrackingOption,
  planProjectSync,
  summarizeSync,
  UNASSIGNED_CLIENT,
} from "@/lib/project-sync";
import {
  applyProjectSync,
  GENERAL_PHASE,
  loadSyncState,
  ProjectClientError,
  setProjectClient,
} from "@/lib/project-sync-db";
import { listProjects } from "@/lib/queries";

let pg: TestDb["pg"];
let db: TestDb["db"];

beforeEach(async () => {
  ({ pg, db } = await createTestDb());
});
afterEach(async () => {
  await pg.close();
});

const opt = (
  id: string,
  name: string,
  status: TrackingOption["status"] = "active",
): TrackingOption => ({ id, name, status });

// The shape of production on the day of the backfill: app projects under the
// app's own numbers, linked to Xero by option name only.
async function setup() {
  const [org] = await db
    .insert(organization)
    .values({ name: "Org", slug: "org" })
    .returning();
  const [ent] = await db
    .insert(entity)
    .values({
      organizationId: org.id,
      name: "Brooks Stevens",
      type: "services",
    })
    .returning();
  const [actorUser] = await db
    .insert(user)
    .values({ organizationId: org.id, email: "a@example.com", name: "Actor" })
    .returning();
  const scope = { organizationId: org.id, entityId: ent.id };
  const [lemans] = await db
    .insert(client)
    .values({ ...scope, name: "LeMans Corporation" })
    .returning();
  const [masen] = await db
    .insert(client)
    .values({ ...scope, name: "Masen" })
    .returning();
  const [plow] = await db
    .insert(project)
    .values({
      ...scope,
      clientId: lemans.id,
      code: "P-6055",
      name: "Plow Platform",
      type: "not_to_exceed",
      contractValue: 12500000,
    })
    .returning();
  const [plowPhase] = await db
    .insert(phase)
    .values({ ...scope, projectId: plow.id, name: "Engineering" })
    .returning();
  const [build] = await db
    .insert(project)
    .values({
      ...scope,
      clientId: masen.id,
      code: "P-6202",
      name: "Masen — Product Build Sprint",
      type: "fixed_fee",
    })
    .returning();
  await db.insert(crosswalkProject).values([
    {
      ...scope,
      projectId: plow.id,
      clientId: lemans.id,
      xeroTrackingOption: "P-6031 LeMans - Plow Platform",
    },
    {
      ...scope,
      projectId: build.id,
      clientId: masen.id,
      xeroTrackingOption: "P-6026 Masen - Product Build Sprint Support",
    },
  ]);
  return {
    org,
    scope,
    entityId: ent.id,
    actor: { orgId: org.id, actorId: actorUser.id },
    lemans,
    masen,
    plow,
    plowPhase,
    build,
  };
}

const XERO = [
  opt("o-plow", "P-6031 LeMans - Plow Platform"),
  opt("o-build", "P-6026 Masen - Product Build Sprint Support"),
  opt("o-sum", "P-6040 SUM Hydration - Fountain Commercialization"),
  opt("o-pet", "P-5973 PetBliss Discovery and Concept Exploration"),
  opt("o-hw1", "P-6001 Highline Warren - CY2025 Engineering"),
  opt("o-hw2", "P-6024 Highline-Warren - 2026 Engineering Services"),
];

async function sync(
  entityId: string,
  actor: { orgId: string; actorId: string },
  options: TrackingOption[],
  activeCodes: Set<string> | null = null,
) {
  const state = await loadSyncState(db, entityId);
  const plan = planProjectSync({ ...state, options, activeCodes });
  const result = await applyProjectSync(db, actor, entityId, plan);
  return { plan, result };
}

const liveProjects = (entityId: string) =>
  db
    .select()
    .from(project)
    .where(and(eq(project.entityId, entityId), isNull(project.deletedAt)));

describe("applyProjectSync", () => {
  it("renumbers the linked projects in place and keeps what hangs off them", async () => {
    const s = await setup();
    const { result } = await sync(
      s.entityId,
      s.actor,
      XERO,
      new Set(["P-6040"]),
    );

    expect(result.projectsUpdated).toBe(2);
    const [plow] = await db
      .select()
      .from(project)
      .where(eq(project.id, s.plow.id));
    expect(plow.code).toBe("P-6031");
    expect(plow.name).toBe("LeMans - Plow Platform");
    // What the app owns is untouched.
    expect(plow.clientId).toBe(s.lemans.id);
    expect(plow.type).toBe("not_to_exceed");
    expect(plow.contractValue).toBe(12500000);
    expect(plow.updatedBy).toBe(s.actor.actorId);

    const [ph] = await db
      .select()
      .from(phase)
      .where(eq(phase.id, s.plowPhase.id));
    expect(ph.projectId).toBe(s.plow.id);

    const [xw] = await db
      .select()
      .from(crosswalkProject)
      .where(eq(crosswalkProject.projectId, s.plow.id));
    expect(xw.xeroTrackingOptionId).toBe("o-plow");
    expect(xw.xeroTrackingOption).toBe("P-6031 LeMans - Plow Platform");
  });

  it("creates the missing projects, their clients, and a General phase on the active one", async () => {
    const s = await setup();
    const { result } = await sync(
      s.entityId,
      s.actor,
      XERO,
      new Set(["P-6040"]),
    );

    expect(result).toEqual({
      clientsCreated: 3, // SUM Hydration, Highline Warren, Unassigned
      projectsCreated: 4,
      projectsUpdated: 2,
      projectsClosed: 0,
      phasesCreated: 1,
    });

    const rows = await liveProjects(s.entityId);
    const by = new Map(rows.map((r) => [r.code, r]));
    const clients = await db
      .select()
      .from(client)
      .where(eq(client.entityId, s.entityId));
    const clientName = new Map(clients.map((c) => [c.id, c.name]));

    const sum = by.get("P-6040")!;
    expect(sum.status).toBe("active");
    expect(sum.type).toBe("time_materials");
    expect(sum.name).toBe("SUM Hydration - Fountain Commercialization");
    expect(clientName.get(sum.clientId)).toBe("SUM Hydration");
    expect(sum.createdBy).toBe(s.actor.actorId);
    const sumPhases = await db
      .select()
      .from(phase)
      .where(eq(phase.projectId, sum.id));
    expect(sumPhases.map((p) => p.name)).toEqual([GENERAL_PHASE]);
    expect(sumPhases[0].budgetHours).toBeNull();

    const pet = by.get("P-5973")!;
    expect(pet.status).toBe("closed");
    expect(clientName.get(pet.clientId)).toBe(UNASSIGNED_CLIENT);
    expect(
      await db.select().from(phase).where(eq(phase.projectId, pet.id)),
    ).toHaveLength(0);

    // One client for both spellings.
    expect(by.get("P-6001")!.clientId).toBe(by.get("P-6024")!.clientId);
    expect(
      clients.filter((c) => c.name.toLowerCase().startsWith("highline")),
    ).toHaveLength(1);

    // Every created project is linked by option id.
    const [xw] = await db
      .select()
      .from(crosswalkProject)
      .where(eq(crosswalkProject.projectId, sum.id));
    expect(xw.xeroTrackingOptionId).toBe("o-sum");
    expect(xw.clientId).toBe(sum.clientId);
  });

  it("ties the app's project list to Xero's option list after a sync", async () => {
    const s = await setup();
    await sync(s.entityId, s.actor, XERO, new Set(["P-6040"]));

    const rows = await liveProjects(s.entityId);
    const app = rows.map((r) => `${r.code} ${r.name}`).sort();
    const xero = XERO.filter((o) => o.status === "active")
      .map((o) => {
        const p = parseTrackingOption(o.name)!;
        return `${p.code} ${p.name}`;
      })
      .sort();
    expect(app).toEqual(xero);
  });

  it("writes an audit row for every project it creates or changes", async () => {
    const s = await setup();
    await sync(s.entityId, s.actor, XERO, new Set(["P-6040"]));

    const audits = await db
      .select()
      .from(auditLog)
      .where(eq(auditLog.tableName, "project"));
    expect(audits.filter((a) => a.action === "insert")).toHaveLength(4);
    const updates = audits.filter((a) => a.action === "update");
    expect(updates).toHaveLength(2);
    const plow = updates.find((a) => a.recordId === s.plow.id)!;
    expect((plow.before as { code: string }).code).toBe("P-6055");
    expect((plow.after as { code: string }).code).toBe("P-6031");
    expect(plow.actorId).toBe(s.actor.actorId);
    expect(plow.entityId).toBe(s.entityId);
  });

  it("does nothing on a second run", async () => {
    const s = await setup();
    await sync(s.entityId, s.actor, XERO, new Set(["P-6040"]));
    const before = await db.select().from(auditLog);

    const { plan, result } = await sync(s.entityId, s.actor, XERO);
    expect(summarizeSync(plan).writes).toBe(0);
    expect(plan.every((a) => a.kind === "ok")).toBe(true);
    expect(result).toEqual({
      clientsCreated: 0,
      projectsCreated: 0,
      projectsUpdated: 0,
      projectsClosed: 0,
      phasesCreated: 0,
    });
    expect(await db.select().from(auditLog)).toHaveLength(before.length);
  });

  it("picks up a rename in Xero on the next run", async () => {
    const s = await setup();
    await sync(s.entityId, s.actor, XERO, new Set(["P-6040"]));
    const renamed = XERO.map((o) =>
      o.id === "o-plow"
        ? opt("o-plow", "P-6031 LeMans - Plow Platform Phase 1")
        : o,
    );
    const { result } = await sync(s.entityId, s.actor, renamed);
    expect(result.projectsUpdated).toBe(1);
    const [plow] = await db
      .select()
      .from(project)
      .where(eq(project.id, s.plow.id));
    expect(plow.name).toBe("LeMans - Plow Platform Phase 1");
    const [xw] = await db
      .select()
      .from(crosswalkProject)
      .where(eq(crosswalkProject.projectId, s.plow.id));
    expect(xw.xeroTrackingOption).toBe("P-6031 LeMans - Plow Platform Phase 1");
  });

  it("swaps two project numbers without tripping the unique rule", async () => {
    const s = await setup();
    await sync(s.entityId, s.actor, [
      opt("o-plow", "P-6055 LeMans - Plow Platform"),
      opt("o-build", "P-6202 Masen - Build"),
    ]);
    const { result } = await sync(s.entityId, s.actor, [
      opt("o-plow", "P-6202 LeMans - Plow Platform"),
      opt("o-build", "P-6055 Masen - Build"),
    ]);
    expect(result.projectsUpdated).toBe(2);
    const rows = await liveProjects(s.entityId);
    const by = new Map(rows.map((r) => [r.id, r.code]));
    expect(by.get(s.plow.id)).toBe("P-6202");
    expect(by.get(s.build.id)).toBe("P-6055");
  });

  it("closes a project whose option was archived in Xero", async () => {
    const s = await setup();
    await sync(s.entityId, s.actor, XERO, new Set(["P-6040"]));
    const archived = XERO.map((o) =>
      o.id === "o-plow" ? opt(o.id, o.name, "archived") : o,
    );
    const { result } = await sync(s.entityId, s.actor, archived);
    expect(result.projectsClosed).toBe(1);
    const [plow] = await db
      .select()
      .from(project)
      .where(eq(project.id, s.plow.id));
    expect(plow.status).toBe("closed");
    expect(plow.deletedAt).toBeNull();
    // And it stays quiet afterwards.
    const again = await sync(s.entityId, s.actor, archived);
    expect(again.result.projectsClosed).toBe(0);
  });

  it("reuses a removed crosswalk row instead of breaking the one-row-per-project rule", async () => {
    const s = await setup();
    await db
      .update(crosswalkProject)
      .set({ deletedAt: new Date() })
      .where(eq(crosswalkProject.projectId, s.plow.id));
    // With its link gone, the project is found by number.
    await sync(s.entityId, s.actor, [
      opt("o-plow", "P-6055 LeMans - Plow Platform"),
    ]);
    const rows = await db
      .select()
      .from(crosswalkProject)
      .where(eq(crosswalkProject.projectId, s.plow.id));
    expect(rows).toHaveLength(1);
    expect(rows[0].deletedAt).toBeNull();
    expect(rows[0].xeroTrackingOptionId).toBe("o-plow");
  });

  it("leaves another entity's projects alone", async () => {
    const s = await setup();
    const [other] = await db
      .insert(entity)
      .values({ organizationId: s.org.id, name: "Other", type: "services" })
      .returning();
    const oscope = { organizationId: s.org.id, entityId: other.id };
    const [oc] = await db
      .insert(client)
      .values({ ...oscope, name: "X" })
      .returning();
    const [op] = await db
      .insert(project)
      .values({
        ...oscope,
        clientId: oc.id,
        code: "P-6040",
        name: "Not ours",
        type: "internal",
      })
      .returning();

    const state = await loadSyncState(db, s.entityId);
    expect(state.projects.map((p) => p.id)).not.toContain(op.id);
    await sync(s.entityId, s.actor, XERO, new Set(["P-6040"]));
    const [after] = await db
      .select()
      .from(project)
      .where(eq(project.id, op.id));
    expect(after.name).toBe("Not ours");
  });

  it("ignores rows that only need a person and writes nothing for them", async () => {
    const s = await setup();
    const { plan, result } = await sync(s.entityId, s.actor, [
      opt("o-x", "General overhead"),
    ]);
    expect(plan.map((a) => a.kind).sort()).toEqual([
      "not-in-xero",
      "not-in-xero",
      "unparseable",
    ]);
    expect(result.projectsCreated + result.projectsUpdated).toBe(0);
    expect(await liveProjects(s.entityId)).toHaveLength(2);
  });
});

describe("after a sync", () => {
  it("keeps closed projects out of the time pickers and on the full list", async () => {
    const s = await setup();
    await sync(s.entityId, s.actor, XERO, new Set(["P-6040"]));
    const all = await listProjects(db, s.entityId);
    const open = await listProjects(db, s.entityId, { openOnly: true });
    expect(all.map((p) => p.code)).toContain("P-5973");
    expect(open.map((p) => p.code).sort()).toEqual([
      "P-6026",
      "P-6031",
      "P-6040",
    ]);
  });

  it("lets a person move a project off Unassigned, link and audit included", async () => {
    const s = await setup();
    await sync(s.entityId, s.actor, XERO, new Set(["P-6040"]));
    const [pet] = (await liveProjects(s.entityId)).filter(
      (p) => p.code === "P-5973",
    );
    await setProjectClient(db, s.actor, s.entityId, pet.id, s.masen.id);

    const [after] = await db
      .select()
      .from(project)
      .where(eq(project.id, pet.id));
    expect(after.clientId).toBe(s.masen.id);
    const [xw] = await db
      .select()
      .from(crosswalkProject)
      .where(eq(crosswalkProject.projectId, pet.id));
    expect(xw.clientId).toBe(s.masen.id);
    const audits = await db
      .select()
      .from(auditLog)
      .where(and(eq(auditLog.recordId, pet.id), eq(auditLog.action, "update")));
    expect(audits).toHaveLength(1);

    // Same client again: nothing written.
    await setProjectClient(db, s.actor, s.entityId, pet.id, s.masen.id);
    expect(
      await db
        .select()
        .from(auditLog)
        .where(
          and(eq(auditLog.recordId, pet.id), eq(auditLog.action, "update")),
        ),
    ).toHaveLength(1);
  });

  it("refuses a client from another entity", async () => {
    const s = await setup();
    const [other] = await db
      .insert(entity)
      .values({ organizationId: s.org.id, name: "Other", type: "services" })
      .returning();
    const [foreign] = await db
      .insert(client)
      .values({ organizationId: s.org.id, entityId: other.id, name: "X" })
      .returning();
    await expect(
      setProjectClient(db, s.actor, s.entityId, s.plow.id, foreign.id),
    ).rejects.toBeInstanceOf(ProjectClientError);
  });
});

// @vitest-environment node
import { and, eq, isNull } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  activityEvent,
  auditLog,
  crosswalkProject,
  entity,
  project,
  user,
} from "@/db/schema";
import { seed } from "@/db/seed";
import { createTestDb, type TestDb } from "@/db/test-helpers";
import { setMiroBoardForProject } from "@/lib/miro-db";

let pg: TestDb["pg"];
let db: TestDb["db"];
beforeEach(async () => {
  ({ pg, db } = await createTestDb());
});
afterEach(async () => {
  await pg.close();
});

async function setup() {
  await seed(db);
  const [ent] = await db.select().from(entity);
  const [u] = await db.select().from(user);
  const byCode = async (code: string) => {
    const [p] = await db
      .select()
      .from(project)
      .where(and(eq(project.entityId, ent.id), eq(project.code, code)));
    return p;
  };
  const rowFor = async (projectId: string) => {
    const [r] = await db
      .select()
      .from(crosswalkProject)
      .where(
        and(
          eq(crosswalkProject.entityId, ent.id),
          eq(crosswalkProject.projectId, projectId),
          isNull(crosswalkProject.deletedAt),
        ),
      );
    return r;
  };
  return {
    ent,
    actor: { orgId: ent.organizationId, actorId: u.id },
    plow: await byCode("P-6055"),
    lighting: await byCode("P-6060"),
    rowFor,
  };
}

describe("setMiroBoardForProject", () => {
  it("sets the board on the project and leaves its other mappings alone", async () => {
    const s = await setup();
    const before = await s.rowFor(s.plow.id);
    await setMiroBoardForProject(db, s.actor, s.ent.id, s.plow.id, "board-plow");
    const after = await s.rowFor(s.plow.id);
    expect(after.miroBoardId).toBe("board-plow");
    // The Xero link in particular must survive: it is the project master.
    expect(after.xeroTrackingOption).toBe(before.xeroTrackingOption);
    expect(after.mondayBoardId).toBe(before.mondayBoardId);
    expect(after.hubspotDealId).toBe(before.hubspotDealId);
    expect(after.sharepointFolder).toBe(before.sharepointFolder);
  });

  it("moves a board that was on another project, so one board has one project", async () => {
    const s = await setup();
    await setMiroBoardForProject(db, s.actor, s.ent.id, s.plow.id, "board-x");
    await setMiroBoardForProject(db, s.actor, s.ent.id, s.lighting.id, "board-x");
    expect((await s.rowFor(s.plow.id)).miroBoardId).toBeNull();
    expect((await s.rowFor(s.lighting.id)).miroBoardId).toBe("board-x");
  });

  it("re-files events already captured from that board", async () => {
    const s = await setup();
    await db.insert(activityEvent).values({
      organizationId: s.ent.organizationId,
      entityId: s.ent.id,
      sourceSystem: "miro",
      sourceEventId: "board-plow:u:2026-07-27T13:05",
      eventType: "miro_edit",
      occurredAt: new Date("2026-07-27T13:05:00Z"),
      hardness: "soft",
      sourceRef: "miro_board:board-plow",
      matchedBy: "none",
    });
    const out = await setMiroBoardForProject(
      db,
      s.actor,
      s.ent.id,
      s.plow.id,
      "board-plow",
    );
    expect(out.reResolved).toBe(1);
    const [ev] = await db
      .select()
      .from(activityEvent)
      .where(eq(activityEvent.sourceSystem, "miro"));
    expect(ev.resolvedProjectId).toBe(s.plow.id);
    expect(ev.resolvedClientId).toBe(s.plow.clientId);
    expect(ev.matchedBy).toBe("miro_board");
  });

  it("clears the board when given nothing", async () => {
    const s = await setup();
    await setMiroBoardForProject(db, s.actor, s.ent.id, s.plow.id, "board-plow");
    await setMiroBoardForProject(db, s.actor, s.ent.id, s.plow.id, null);
    expect((await s.rowFor(s.plow.id)).miroBoardId).toBeNull();
  });

  it("refuses a project from another entity and records the change", async () => {
    const s = await setup();
    await expect(
      setMiroBoardForProject(
        db,
        s.actor,
        s.ent.id,
        "00000000-0000-0000-0000-000000000000",
        "board-x",
      ),
    ).rejects.toThrow(/Project not found/);
    await setMiroBoardForProject(db, s.actor, s.ent.id, s.plow.id, "board-plow");
    const audits = await db
      .select()
      .from(auditLog)
      .where(eq(auditLog.tableName, "crosswalk_project"));
    expect(audits.some((a) => a.action === "miro_board")).toBe(true);
  });
});

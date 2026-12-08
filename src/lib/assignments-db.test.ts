// @vitest-environment node
import { randomUUID } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { applyUserContext } from "@/db/rls";
import {
  assignment,
  auditLog,
  client,
  entity,
  indirectCode,
  membership,
  organization,
  phase,
  project,
  resource,
  timeEntry,
  user,
} from "@/db/schema";
import { createTestDb, type TestDb } from "@/db/test-helpers";
import {
  AssignmentError,
  copyAssignmentsForward,
  listAssignmentsForWeek,
  removeAssignment,
  upsertAssignment,
  weeklyTimeRows,
} from "@/lib/assignments-db";
import { addSingleEntry } from "@/lib/timesheet-db";

let pg: TestDb["pg"];
let db: TestDb["db"];

beforeEach(async () => {
  ({ pg, db } = await createTestDb());
});
afterEach(async () => {
  await pg.close();
});

const WEEK = "2026-11-30"; // a Monday
const NEXT_WEEK = "2026-12-07";

async function setup() {
  const [org] = await db
    .insert(organization)
    .values({ name: "Org", slug: "org" })
    .returning();
  const [ent] = await db
    .insert(entity)
    .values({ organizationId: org.id, name: "E", type: "services" })
    .returning();
  const [actor] = await db
    .insert(user)
    .values({ organizationId: org.id, email: "a@example.com", name: "Actor" })
    .returning();
  const scope = { organizationId: org.id, entityId: ent.id };
  const [ryan] = await db
    .insert(resource)
    .values({ ...scope, name: "Ryan Hahn", billRate: 22500, costRate: 9000 })
    .returning();
  const [justin] = await db
    .insert(resource)
    .values({ ...scope, name: "Justin Gasal", billRate: 20000, costRate: 8000 })
    .returning();
  const [cli] = await db
    .insert(client)
    .values({ ...scope, name: "MicroLumix" })
    .returning();
  const [proj] = await db
    .insert(project)
    .values({
      ...scope,
      clientId: cli.id,
      code: "P-7001",
      name: "GermPass retainer",
      type: "time_materials",
    })
    .returning();
  const [design] = await db
    .insert(phase)
    .values({
      ...scope,
      projectId: proj.id,
      name: "DESIGN",
      budgetHours: "120.00",
    })
    .returning();
  const [develop] = await db
    .insert(phase)
    .values({ ...scope, projectId: proj.id, name: "DEVELOP" })
    .returning();
  const [other] = await db
    .insert(project)
    .values({
      ...scope,
      clientId: cli.id,
      code: "P-7002",
      name: "Other",
      type: "time_materials",
    })
    .returning();
  const [otherPhase] = await db
    .insert(phase)
    .values({ ...scope, projectId: other.id, name: "PLAN" })
    .returning();
  const [pto] = await db
    .insert(indirectCode)
    .values({ ...scope, code: "PTO", category: "pto" })
    .returning();

  return {
    org,
    ent,
    actor: { orgId: org.id, actorId: actor.id },
    entityId: ent.id,
    ryan,
    justin,
    proj,
    design,
    develop,
    other,
    otherPhase,
    pto,
  };
}

describe("upsertAssignment", () => {
  it("writes the plan with the rate snapshot, the value and an audit row", async () => {
    const s = await setup();
    const id = await upsertAssignment(db, s.actor, {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      projectId: s.proj.id,
      phaseId: s.design.id,
      // A Wednesday: the plan belongs to the week it falls in.
      weekStart: "2026-12-02",
      expectedHours: 12,
      scopeRef: "SOW 2.1 housing concepts",
    });

    const [row] = await db
      .select()
      .from(assignment)
      .where(eq(assignment.id, id));
    expect(row.weekStart).toBe(WEEK);
    expect(Number(row.expectedHours)).toBe(12);
    expect(row.billRate).toBe(22500);
    expect(row.expectedValue).toBe(270000); // 12h x $225
    expect(row.billable).toBe(true);
    expect(row.scopeRef).toBe("SOW 2.1 housing concepts");
    expect(row.createdBy).toBe(s.actor.actorId);

    const audits = await db
      .select()
      .from(auditLog)
      .where(
        and(eq(auditLog.tableName, "assignment"), eq(auditLog.recordId, id)),
      );
    expect(audits.map((a) => a.action)).toEqual(["insert"]);
  });

  it("re-planning the same line updates it in place and audits before/after", async () => {
    const s = await setup();
    const line = {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      projectId: s.proj.id,
      phaseId: s.design.id,
      weekStart: WEEK,
    };
    const first = await upsertAssignment(db, s.actor, {
      ...line,
      expectedHours: 12,
    });
    const second = await upsertAssignment(db, s.actor, {
      ...line,
      expectedHours: 16,
    });
    expect(second).toBe(first);

    const rows = await db.select().from(assignment);
    expect(rows).toHaveLength(1);
    expect(Number(rows[0].expectedHours)).toBe(16);
    expect(rows[0].expectedValue).toBe(360000);

    const [upd] = await db
      .select()
      .from(auditLog)
      .where(and(eq(auditLog.recordId, first), eq(auditLog.action, "update")));
    expect((upd.before as { expectedHours: string }).expectedHours).toBe(
      "12.00",
    );
    expect((upd.after as { expectedHours: string }).expectedHours).toBe(
      "16.00",
    );
  });

  it("rejects a phase from another program, a stranger resource and bad hours", async () => {
    const s = await setup();
    const good = {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      projectId: s.proj.id,
      phaseId: s.design.id,
      weekStart: WEEK,
      expectedHours: 8,
    };
    await expect(
      upsertAssignment(db, s.actor, { ...good, phaseId: s.otherPhase.id }),
    ).rejects.toBeInstanceOf(AssignmentError);
    await expect(
      upsertAssignment(db, s.actor, { ...good, resourceId: randomUUID() }),
    ).rejects.toBeInstanceOf(AssignmentError);
    await expect(
      upsertAssignment(db, s.actor, { ...good, expectedHours: -1 }),
    ).rejects.toBeInstanceOf(AssignmentError);
    await expect(
      upsertAssignment(db, s.actor, { ...good, expectedHours: Number.NaN }),
    ).rejects.toBeInstanceOf(AssignmentError);
    expect(await db.select().from(assignment)).toHaveLength(0);
  });
});

describe("removeAssignment", () => {
  it("soft-deletes, and planning the line again revives the same row", async () => {
    const s = await setup();
    const line = {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      projectId: s.proj.id,
      phaseId: s.design.id,
      weekStart: WEEK,
      expectedHours: 12,
    };
    const id = await upsertAssignment(db, s.actor, line);
    await removeAssignment(db, s.actor, s.entityId, id);

    expect(await listAssignmentsForWeek(db, s.entityId, WEEK)).toHaveLength(0);
    const [gone] = await db
      .select()
      .from(assignment)
      .where(eq(assignment.id, id));
    expect(gone.deletedAt).not.toBeNull();

    const again = await upsertAssignment(db, s.actor, {
      ...line,
      expectedHours: 4,
    });
    expect(again).toBe(id);
    const live = await listAssignmentsForWeek(db, s.entityId, WEEK);
    expect(live).toHaveLength(1);
    expect(Number(live[0].expectedHours)).toBe(4);
  });
});

describe("copyAssignmentsForward", () => {
  it("carries last week's plan forward, skips lines already planned, re-reads the rate", async () => {
    const s = await setup();
    const base = {
      entityId: s.entityId,
      projectId: s.proj.id,
      weekStart: WEEK,
    };
    await upsertAssignment(db, s.actor, {
      ...base,
      resourceId: s.ryan.id,
      phaseId: s.design.id,
      expectedHours: 12,
      scopeRef: "SOW 2.1",
    });
    await upsertAssignment(db, s.actor, {
      ...base,
      resourceId: s.justin.id,
      phaseId: s.develop.id,
      expectedHours: 20,
    });
    // Justin's line is already planned for next week at a different number.
    await upsertAssignment(db, s.actor, {
      ...base,
      weekStart: NEXT_WEEK,
      resourceId: s.justin.id,
      phaseId: s.develop.id,
      expectedHours: 30,
    });
    // Ryan's rate moves before the copy.
    await db
      .update(resource)
      .set({ billRate: 23500 })
      .where(eq(resource.id, s.ryan.id));

    const copied = await copyAssignmentsForward(
      db,
      s.actor,
      s.entityId,
      WEEK,
      NEXT_WEEK,
    );
    expect(copied).toBe(1);

    const next = await listAssignmentsForWeek(db, s.entityId, NEXT_WEEK);
    expect(next).toHaveLength(2);
    const ryanNext = next.find((a) => a.resourceId === s.ryan.id)!;
    expect(Number(ryanNext.expectedHours)).toBe(12);
    expect(ryanNext.billRate).toBe(23500);
    expect(ryanNext.expectedValue).toBe(282000);
    expect(ryanNext.scopeRef).toBe("SOW 2.1");
    const justinNext = next.find((a) => a.resourceId === s.justin.id)!;
    expect(Number(justinNext.expectedHours)).toBe(30); // untouched

    // The source week keeps its original snapshot.
    const [ryanThis] = (
      await listAssignmentsForWeek(db, s.entityId, WEEK)
    ).filter((a) => a.resourceId === s.ryan.id);
    expect(ryanThis.billRate).toBe(22500);
  });
});

describe("weeklyTimeRows (the export reconciles to the records)", () => {
  it("ties actual hours and value to time_entry, and expected to assignment", async () => {
    const s = await setup();
    const ryanRates = { billRate: 22500, costRate: 9000 };
    const justinRates = { billRate: 20000, costRate: 8000 };
    const proj = {
      chargeType: "project" as const,
      projectId: s.proj.id,
      indirectCodeId: null,
    };

    // The plan.
    await upsertAssignment(db, s.actor, {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      projectId: s.proj.id,
      phaseId: s.design.id,
      weekStart: WEEK,
      expectedHours: 12,
      scopeRef: "SOW 2.1",
    });
    // Planned and never worked: must still appear, as an expected row.
    await upsertAssignment(db, s.actor, {
      entityId: s.entityId,
      resourceId: s.justin.id,
      projectId: s.proj.id,
      phaseId: s.develop.id,
      weekStart: WEEK,
      expectedHours: 20,
      billable: false,
    });
    // A plan in another week stays out of this file.
    await upsertAssignment(db, s.actor, {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      projectId: s.proj.id,
      phaseId: s.design.id,
      weekStart: NEXT_WEEK,
      expectedHours: 40,
    });

    // The actuals.
    await addSingleEntry(db, s.actor, ryanRates, {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      date: "2026-11-30",
      ...proj,
      phaseId: s.design.id,
      hours: 6.5,
    });
    await addSingleEntry(db, s.actor, ryanRates, {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      date: "2026-12-01",
      ...proj,
      phaseId: s.design.id,
      hours: 7.25,
    });
    await addSingleEntry(db, s.actor, justinRates, {
      entityId: s.entityId,
      resourceId: s.justin.id,
      date: "2026-12-02",
      chargeType: "indirect",
      projectId: null,
      phaseId: null,
      indirectCodeId: s.pto.id,
      hours: 8,
    });
    // Outside the week, and a deleted entry: neither may be counted.
    await addSingleEntry(db, s.actor, ryanRates, {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      date: "2026-12-07",
      ...proj,
      phaseId: s.design.id,
      hours: 3,
    });
    await addSingleEntry(db, s.actor, ryanRates, {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      date: "2026-12-03",
      ...proj,
      phaseId: s.develop.id,
      hours: 5,
    });
    await db
      .update(timeEntry)
      .set({ deletedAt: new Date() })
      .where(eq(timeEntry.workDate, "2026-12-03"));

    const rows = await weeklyTimeRows(db, s.entityId, WEEK);
    const actual = rows.filter((r) => r.rowType === "actual");
    const expected = rows.filter((r) => r.rowType === "expected");

    // Reconcile to the underlying records, read independently.
    const entries = (await db.select().from(timeEntry)).filter(
      (e) =>
        e.deletedAt === null &&
        e.workDate >= WEEK &&
        e.workDate <= "2026-12-06",
    );
    const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);
    expect(actual).toHaveLength(entries.length);
    expect(sum(actual.map((r) => r.hours))).toBe(
      sum(entries.map((e) => Number(e.hours))),
    );
    expect(sum(actual.map((r) => r.hours))).toBe(21.75);
    expect(sum(actual.map((r) => r.billableValue))).toBe(
      sum(entries.map((e) => e.billableAmount)),
    );
    expect(sum(actual.map((r) => r.billableValue))).toBe(309375); // 13.75h x $225

    expect(sum(expected.map((r) => r.hours))).toBe(32);
    expect(sum(expected.map((r) => r.standardValue))).toBe(270000 + 400000);
    // A non-billable plan carries its standard value but no billable value.
    expect(sum(expected.map((r) => r.billableValue))).toBe(270000);

    // Row shapes.
    const ryanMon = actual.find((r) => r.date === "2026-11-30")!;
    expect(ryanMon).toMatchObject({
      weekStart: WEEK,
      weekEnd: "2026-12-06",
      person: "Ryan Hahn",
      programCode: "P-7001",
      programName: "GermPass retainer",
      clientName: "MicroLumix",
      phaseName: "DESIGN",
      chargeType: "project",
      billable: true,
      billRate: 22500,
      standardValue: 146250,
      billableValue: 146250,
      phaseBudgetHours: 120,
      status: "draft",
      basis: "Measured",
    });

    const ptoRow = actual.find((r) => r.chargeType === "indirect")!;
    expect(ptoRow).toMatchObject({
      person: "Justin Gasal",
      programCode: "PTO",
      phaseName: "",
      billable: false,
      billableValue: 0,
      phaseBudgetHours: null,
    });

    const justinPlan = expected.find((r) => r.person === "Justin Gasal")!;
    expect(justinPlan).toMatchObject({
      date: WEEK,
      phaseName: "DEVELOP",
      hours: 20,
      billable: false,
      status: "planned",
      basis: "Plan",
      phaseBudgetHours: null,
    });
    expect(expected.find((r) => r.person === "Ryan Hahn")!.note).toBe(
      "SOW 2.1",
    );
  });
});

describe("assignment row-level security", () => {
  it("a staff user reads only their own entity's plan", async () => {
    const s = await setup();
    await upsertAssignment(db, s.actor, {
      entityId: s.entityId,
      resourceId: s.ryan.id,
      projectId: s.proj.id,
      phaseId: s.design.id,
      weekStart: WEEK,
      expectedHours: 12,
    });

    // A second entity with its own plan.
    const [entB] = await db
      .insert(entity)
      .values({ organizationId: s.org.id, name: "B", type: "services" })
      .returning();
    const scopeB = { organizationId: s.org.id, entityId: entB.id };
    const [resB] = await db
      .insert(resource)
      .values({ ...scopeB, name: "B" })
      .returning();
    const [cliB] = await db
      .insert(client)
      .values({ ...scopeB, name: "CB" })
      .returning();
    const [projB] = await db
      .insert(project)
      .values({
        ...scopeB,
        clientId: cliB.id,
        code: "B1",
        name: "B",
        type: "time_materials",
      })
      .returning();
    const [phB] = await db
      .insert(phase)
      .values({ ...scopeB, projectId: projB.id, name: "PLAN" })
      .returning();
    await upsertAssignment(db, s.actor, {
      entityId: entB.id,
      resourceId: resB.id,
      projectId: projB.id,
      phaseId: phB.id,
      weekStart: WEEK,
      expectedHours: 5,
    });

    const staffAuthId = randomUUID();
    const [staff] = await db
      .insert(user)
      .values({
        organizationId: s.org.id,
        email: "staff@example.com",
        name: "Staff",
        authId: staffAuthId,
      })
      .returning();
    await db.insert(membership).values({
      organizationId: s.org.id,
      entityId: s.entityId,
      userId: staff.id,
      role: "staff",
    });

    // Hours only: a login cannot select the rate or value columns at all
    // (migration 0022), so `select *` on this table is refused.
    const hoursOnly = { expectedHours: assignment.expectedHours };
    const seen = await db.transaction(async (tx) => {
      await applyUserContext(tx, staffAuthId);
      return tx.select(hoursOnly).from(assignment);
    });
    expect(seen.map((a) => Number(a.expectedHours))).toEqual([12]);

    const strangerAuthId = randomUUID();
    const none = await db.transaction(async (tx) => {
      await applyUserContext(tx, strangerAuthId);
      return tx.select(hoursOnly).from(assignment);
    });
    expect(none).toHaveLength(0);
  });
});

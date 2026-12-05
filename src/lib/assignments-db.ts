import { and, asc, eq, gte, isNull, lte } from "drizzle-orm";
import {
  assignment,
  assignmentMoney,
  auditLog,
  client,
  indirectCode,
  phase,
  project,
  resource,
  timeEntry,
  timeEntryMoney,
} from "@/db/schema";
import { expectedValueCents, type WeeklyRow } from "@/lib/assignments";
import type { QueryDb } from "@/lib/queries";
import { getWeek } from "@/lib/timesheet";
import type { Actor } from "@/lib/timesheet-db";

// DB operations for the weekly plan (assignments) and the weekly export, split
// from the server actions so they run against a real Postgres engine in tests
// without an auth request.

export class AssignmentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AssignmentError";
  }
}

export type AssignmentInput = {
  entityId: string;
  resourceId: string;
  projectId: string;
  phaseId: string;
  /** Any date in the week. Stored as that week's Monday. */
  weekStart: string;
  expectedHours: number;
  billable?: boolean;
  scopeRef?: string | null;
};

// A week has 168 hours. Anything above that is a typo, not a plan.
const MAX_WEEK_HOURS = 168;

/** Plan (or re-plan) one person on one program phase for one week. The same
 *  line planned twice updates in place, and a removed line is revived, so the
 *  unique key never blocks a manager. Returns the assignment id. */
export async function upsertAssignment(
  db: QueryDb,
  actor: Actor,
  input: AssignmentInput,
): Promise<string> {
  const hours = Number(input.expectedHours);
  if (!Number.isFinite(hours) || hours < 0 || hours > MAX_WEEK_HOURS) {
    throw new AssignmentError("Expected hours must be between 0 and 168.");
  }
  const weekStart = getWeek(input.weekStart).start;

  const [res] = await db
    .select({ id: resource.id, billRate: resource.billRate })
    .from(resource)
    .where(
      and(
        eq(resource.id, input.resourceId),
        eq(resource.entityId, input.entityId),
        isNull(resource.deletedAt),
      ),
    )
    .limit(1);
  if (!res) throw new AssignmentError("That person is not in this entity.");

  const [ph] = await db
    .select({ id: phase.id })
    .from(phase)
    .where(
      and(
        eq(phase.id, input.phaseId),
        eq(phase.projectId, input.projectId),
        eq(phase.entityId, input.entityId),
        isNull(phase.deletedAt),
      ),
    )
    .limit(1);
  if (!ph)
    throw new AssignmentError("That phase does not belong to the program.");

  const values = {
    expectedHours: hours.toFixed(2),
    billable: input.billable ?? true,
    // Snapshot the person's rate now. A later rate change must not rewrite
    // what this week was expected to be worth.
    billRate: res.billRate,
    expectedValue: expectedValueCents(hours, res.billRate),
    scopeRef: input.scopeRef?.trim() || null,
  };

  // Look past soft deletes: the unique key covers removed rows too.
  const [existing] = await db
    .select()
    .from(assignment)
    .where(
      and(
        eq(assignment.entityId, input.entityId),
        eq(assignment.resourceId, input.resourceId),
        eq(assignment.projectId, input.projectId),
        eq(assignment.phaseId, input.phaseId),
        eq(assignment.weekStart, weekStart),
      ),
    )
    .limit(1);

  if (existing) {
    const [after] = await db
      .update(assignment)
      .set({ ...values, deletedAt: null, updatedBy: actor.actorId })
      .where(eq(assignment.id, existing.id))
      .returning();
    await db.insert(auditLog).values({
      organizationId: actor.orgId,
      entityId: input.entityId,
      tableName: "assignment",
      recordId: existing.id,
      action: "update",
      actorId: actor.actorId,
      before: existing,
      after,
    });
    return existing.id;
  }

  const [created] = await db
    .insert(assignment)
    .values({
      organizationId: actor.orgId,
      entityId: input.entityId,
      resourceId: input.resourceId,
      projectId: input.projectId,
      phaseId: input.phaseId,
      weekStart,
      ...values,
      createdBy: actor.actorId,
      updatedBy: actor.actorId,
    })
    .returning();
  await db.insert(auditLog).values({
    organizationId: actor.orgId,
    entityId: input.entityId,
    tableName: "assignment",
    recordId: created.id,
    action: "insert",
    actorId: actor.actorId,
    before: null,
    after: created,
  });
  return created.id;
}

/** Take a line off the plan. Soft delete: the row and its audit trail stay. */
export async function removeAssignment(
  db: QueryDb,
  actor: Actor,
  entityId: string,
  assignmentId: string,
): Promise<void> {
  const [existing] = await db
    .select()
    .from(assignment)
    .where(
      and(
        eq(assignment.id, assignmentId),
        eq(assignment.entityId, entityId),
        isNull(assignment.deletedAt),
      ),
    )
    .limit(1);
  if (!existing) return;
  const [after] = await db
    .update(assignment)
    .set({ deletedAt: new Date(), updatedBy: actor.actorId })
    .where(eq(assignment.id, assignmentId))
    .returning();
  await db.insert(auditLog).values({
    organizationId: actor.orgId,
    entityId,
    tableName: "assignment",
    recordId: assignmentId,
    action: "delete",
    actorId: actor.actorId,
    before: existing,
    after,
  });
}

/** Carry one week's plan into another. Lines already planned in the target
 *  week are left alone. Rates are read fresh, so the new week is valued at
 *  today's rate. Returns how many lines were copied. */
export async function copyAssignmentsForward(
  db: QueryDb,
  actor: Actor,
  entityId: string,
  fromWeek: string,
  toWeek: string,
): Promise<number> {
  const from = getWeek(fromWeek).start;
  const to = getWeek(toWeek).start;
  if (from === to) return 0;

  const live = (week: string) =>
    db
      .select()
      .from(assignment)
      .where(
        and(
          eq(assignment.entityId, entityId),
          eq(assignment.weekStart, week),
          isNull(assignment.deletedAt),
        ),
      );
  const source = await live(from);
  const target = await live(to);
  const key = (a: { resourceId: string; projectId: string; phaseId: string }) =>
    `${a.resourceId}|${a.projectId}|${a.phaseId}`;
  const taken = new Set(target.map(key));

  let copied = 0;
  for (const a of source) {
    if (taken.has(key(a))) continue;
    try {
      await upsertAssignment(db, actor, {
        entityId,
        resourceId: a.resourceId,
        projectId: a.projectId,
        phaseId: a.phaseId,
        weekStart: to,
        expectedHours: Number(a.expectedHours),
        billable: a.billable,
        scopeRef: a.scopeRef,
      });
      copied += 1;
    } catch (e) {
      // A person or phase retired since last week: skip that line, keep going.
      if (!(e instanceof AssignmentError)) throw e;
    }
  }
  return copied;
}

/** The live plan for a week, with the labels a screen needs. Optionally one
 *  person's lines only. The rate and value come from the assignment_money
 *  view, so they are null unless the caller is owner or admin of the entity. */
export function listAssignmentsForWeek(
  db: QueryDb,
  entityId: string,
  weekStart: string,
  resourceId?: string,
) {
  return db
    .select({
      id: assignment.id,
      resourceId: assignment.resourceId,
      resourceName: resource.name,
      projectId: assignment.projectId,
      projectCode: project.code,
      projectName: project.name,
      clientName: client.name,
      phaseId: assignment.phaseId,
      phaseName: phase.name,
      phaseBudgetHours: phase.budgetHours,
      weekStart: assignment.weekStart,
      expectedHours: assignment.expectedHours,
      billable: assignment.billable,
      billRate: assignmentMoney.billRate,
      expectedValue: assignmentMoney.expectedValue,
      scopeRef: assignment.scopeRef,
    })
    .from(assignment)
    .leftJoin(assignmentMoney, eq(assignmentMoney.id, assignment.id))
    .innerJoin(resource, eq(resource.id, assignment.resourceId))
    .innerJoin(project, eq(project.id, assignment.projectId))
    .innerJoin(client, eq(client.id, project.clientId))
    .innerJoin(phase, eq(phase.id, assignment.phaseId))
    .where(
      and(
        eq(assignment.entityId, entityId),
        eq(assignment.weekStart, getWeek(weekStart).start),
        isNull(assignment.deletedAt),
        resourceId ? eq(assignment.resourceId, resourceId) : undefined,
      ),
    )
    .orderBy(asc(resource.name), asc(project.code), asc(phase.sortOrder));
}

/** Every live time entry in a week, with labels. Any status counts: the MVP
 *  has no approval step, so a draft hour is a worked hour. The rate and amount
 *  come from the time_entry_money view: null unless the caller is owner or
 *  admin of the entity. */
export function listWeekActuals(
  db: QueryDb,
  entityId: string,
  weekStart: string,
  resourceId?: string,
) {
  const week = getWeek(weekStart);
  return db
    .select({
      id: timeEntry.id,
      resourceId: timeEntry.resourceId,
      resourceName: resource.name,
      workDate: timeEntry.workDate,
      chargeType: timeEntry.chargeType,
      projectId: timeEntry.projectId,
      projectCode: project.code,
      projectName: project.name,
      clientName: client.name,
      phaseId: timeEntry.phaseId,
      phaseName: phase.name,
      phaseBudgetHours: phase.budgetHours,
      indirectCode: indirectCode.code,
      indirectDescription: indirectCode.description,
      hours: timeEntry.hours,
      billable: timeEntry.billable,
      billRate: timeEntryMoney.billRate,
      billableAmount: timeEntryMoney.billableAmount,
      status: timeEntry.status,
      notes: timeEntry.notes,
    })
    .from(timeEntry)
    .leftJoin(timeEntryMoney, eq(timeEntryMoney.id, timeEntry.id))
    .innerJoin(resource, eq(resource.id, timeEntry.resourceId))
    .leftJoin(project, eq(project.id, timeEntry.projectId))
    .leftJoin(client, eq(client.id, project.clientId))
    .leftJoin(phase, eq(phase.id, timeEntry.phaseId))
    .leftJoin(indirectCode, eq(indirectCode.id, timeEntry.indirectCodeId))
    .where(
      and(
        eq(timeEntry.entityId, entityId),
        gte(timeEntry.workDate, week.start),
        lte(timeEntry.workDate, week.end),
        isNull(timeEntry.deletedAt),
        resourceId ? eq(timeEntry.resourceId, resourceId) : undefined,
      ),
    )
    .orderBy(asc(resource.name), asc(timeEntry.workDate));
}

const num = (v: string | null): number | null =>
  v === null ? null : Number(v);

/** The weekly file: one `actual` row per time entry and one `expected` row per
 *  assignment, for the Monday-to-Sunday week containing `weekStart`.
 *
 *  A money file: the export route serves it to owners and admins only, and the
 *  database gives rates to nobody else. For any other caller the rate and
 *  value columns are 0, never another person's numbers. */
export async function weeklyTimeRows(
  db: QueryDb,
  entityId: string,
  weekStart: string,
): Promise<WeeklyRow[]> {
  const week = getWeek(weekStart);
  const actuals = await listWeekActuals(db, entityId, week.start);
  const plan = await listAssignmentsForWeek(db, entityId, week.start);

  const rows: WeeklyRow[] = [];
  for (const e of actuals) {
    const hours = Number(e.hours);
    const isProject = e.chargeType === "project";
    rows.push({
      rowType: "actual",
      weekStart: week.start,
      weekEnd: week.end,
      person: e.resourceName,
      date: e.workDate,
      programCode: (isProject ? e.projectCode : e.indirectCode) ?? "",
      programName: (isProject ? e.projectName : e.indirectDescription) ?? "",
      clientName: e.clientName ?? "",
      phaseName: e.phaseName ?? "",
      chargeType: e.chargeType,
      hours,
      billable: e.billable,
      billRate: e.billRate ?? 0,
      standardValue: expectedValueCents(hours, e.billRate ?? 0),
      // The stored amount, not a recomputation: the file must tie to the record.
      billableValue: e.billableAmount ?? 0,
      phaseBudgetHours: num(e.phaseBudgetHours),
      status: e.status,
      note: e.notes ?? "",
      basis: "Measured",
    });
  }
  for (const a of plan) {
    rows.push({
      rowType: "expected",
      weekStart: week.start,
      weekEnd: week.end,
      person: a.resourceName,
      date: week.start,
      programCode: a.projectCode,
      programName: a.projectName,
      clientName: a.clientName,
      phaseName: a.phaseName,
      chargeType: "project",
      hours: Number(a.expectedHours),
      billable: a.billable,
      billRate: a.billRate ?? 0,
      standardValue: a.expectedValue ?? 0,
      billableValue: a.billable ? (a.expectedValue ?? 0) : 0,
      phaseBudgetHours: num(a.phaseBudgetHours),
      status: "planned",
      note: a.scopeRef ?? "",
      basis: "Plan",
    });
  }
  return rows;
}

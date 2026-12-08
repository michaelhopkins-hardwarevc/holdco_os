import { and, eq, gte, inArray, isNull, lte } from "drizzle-orm";
import { auditLog, timeEntry } from "@/db/schema";
import type { QueryDb } from "@/lib/queries";
import {
  computeAmounts,
  getWeek,
  type SaveTimesheetInput,
} from "@/lib/timesheet";

// DB operations for the timesheet, split out from the server actions so they
// can be tested against a real Postgres engine without an auth request.

export type Actor = { orgId: string; actorId: string };
export type ResourceRates = { billRate: number; costRate: number };

export class TimesheetLockedError extends Error {
  constructor() {
    super(
      "This week has been submitted and is locked. Ask a manager to reject it before editing.",
    );
    this.name = "TimesheetLockedError";
  }
}

function cellKey(e: {
  workDate: string;
  chargeType: string;
  projectId: string | null;
  phaseId: string | null;
  indirectCodeId: string | null;
}) {
  return `${e.workDate}|${e.chargeType}|${e.projectId ?? ""}|${e.phaseId ?? ""}|${e.indirectCodeId ?? ""}`;
}

/** Upsert a week's cells for a resource. Throws if the week is locked. */
export async function applyTimesheet(
  db: QueryDb,
  actor: Actor,
  res: ResourceRates,
  input: SaveTimesheetInput,
): Promise<void> {
  const week = getWeek(input.weekStart);
  const existing = await db
    .select()
    .from(timeEntry)
    .where(
      and(
        eq(timeEntry.entityId, input.entityId),
        eq(timeEntry.resourceId, input.resourceId),
        gte(timeEntry.workDate, week.start),
        lte(timeEntry.workDate, week.end),
        isNull(timeEntry.deletedAt),
      ),
    );

  if (existing.some((e) => e.status === "submitted" || e.status === "invoiced")) {
    throw new TimesheetLockedError();
  }

  const existingByKey = new Map(existing.map((e) => [cellKey(e), e]));
  const seen = new Set<string>();

  for (const cell of input.cells) {
    if (!week.days.includes(cell.date)) continue;
    const hours = Number(cell.hours);
    const projectId = cell.chargeType === "project" ? cell.projectId ?? null : null;
    const phaseId = cell.chargeType === "project" ? cell.phaseId ?? null : null;
    const indirectCodeId =
      cell.chargeType === "indirect" ? cell.indirectCodeId ?? null : null;
    const key = cellKey({
      workDate: cell.date,
      chargeType: cell.chargeType,
      projectId,
      phaseId,
      indirectCodeId,
    });
    seen.add(key);

    const found = existingByKey.get(key);

    // Rates auto-populate from the resource. An admin can override them per
    // cell. A cell that carries no rate (the grid of someone who may not see
    // money) keeps the rate already stored on the entry, so an override
    // survives that person's next save. Indirect time never bills.
    const billRate = cell.billRate ?? found?.billRate ?? res.billRate;
    const costRate = cell.costRate ?? found?.costRate ?? res.costRate;
    const billable =
      cell.chargeType === "project" ? (cell.billable ?? true) : false;
    const { billableAmount, costAmount } = computeAmounts({
      hours: Number.isFinite(hours) ? hours : 0,
      billable,
      billRate,
      costRate,
    });

    if (!Number.isFinite(hours) || hours <= 0) {
      if (found) {
        await db
          .update(timeEntry)
          .set({ deletedAt: new Date(), updatedBy: actor.actorId })
          .where(eq(timeEntry.id, found.id));
      }
      continue;
    }

    if (found) {
      await db
        .update(timeEntry)
        .set({
          hours: hours.toFixed(2),
          billable,
          billRate,
          costRate,
          billableAmount,
          costAmount,
          updatedBy: actor.actorId,
        })
        .where(eq(timeEntry.id, found.id));
    } else {
      await db.insert(timeEntry).values({
        organizationId: actor.orgId,
        entityId: input.entityId,
        resourceId: input.resourceId,
        workDate: cell.date,
        chargeType: cell.chargeType,
        projectId,
        phaseId,
        indirectCodeId,
        hours: hours.toFixed(2),
        billable,
        billRate,
        costRate,
        billableAmount,
        costAmount,
        status: "draft",
        createdBy: actor.actorId,
        updatedBy: actor.actorId,
      });
    }
  }

  // Cells the grid no longer sends are removed, but only drafts: confirmed
  // (approved) time is not silently dropped by a grid save.
  for (const [key, e] of existingByKey) {
    if (!seen.has(key) && e.status === "draft") {
      await db
        .update(timeEntry)
        .set({ deletedAt: new Date(), updatedBy: actor.actorId })
        .where(eq(timeEntry.id, e.id));
    }
  }
}

/** Add one entry to the week (the single-entry add form), folding into an
 *  existing draft cell for the same charge + day. Refuses a locked week. */
export async function addSingleEntry(
  db: QueryDb,
  actor: Actor,
  res: ResourceRates,
  params: {
    entityId: string;
    resourceId: string;
    date: string;
    chargeType: "project" | "indirect";
    projectId: string | null;
    phaseId: string | null;
    indirectCodeId: string | null;
    hours: number;
  },
): Promise<void> {
  const week = getWeek(params.date);
  const weekEntries = await db
    .select({ status: timeEntry.status })
    .from(timeEntry)
    .where(
      and(
        eq(timeEntry.entityId, params.entityId),
        eq(timeEntry.resourceId, params.resourceId),
        gte(timeEntry.workDate, week.start),
        lte(timeEntry.workDate, week.end),
        isNull(timeEntry.deletedAt),
      ),
    );
  if (
    weekEntries.some((e) => e.status === "submitted" || e.status === "invoiced")
  ) {
    throw new TimesheetLockedError();
  }
  if (!(params.hours > 0)) return;

  const billable = params.chargeType === "project";
  const rate = { billRate: res.billRate, costRate: res.costRate };

  const dayEntries = await db
    .select()
    .from(timeEntry)
    .where(
      and(
        eq(timeEntry.resourceId, params.resourceId),
        eq(timeEntry.workDate, params.date),
        inArray(timeEntry.status, ["draft", "approved"]),
        isNull(timeEntry.deletedAt),
      ),
    );
  const match = dayEntries.find(
    (e) =>
      e.chargeType === params.chargeType &&
      e.projectId === params.projectId &&
      e.phaseId === params.phaseId &&
      e.indirectCodeId === params.indirectCodeId,
  );

  if (match) {
    const newHours = Number(match.hours) + params.hours;
    const amounts = computeAmounts({ hours: newHours, billable, ...rate });
    await db
      .update(timeEntry)
      .set({
        hours: newHours.toFixed(2),
        billableAmount: amounts.billableAmount,
        costAmount: amounts.costAmount,
        updatedBy: actor.actorId,
      })
      .where(eq(timeEntry.id, match.id));
  } else {
    const amounts = computeAmounts({ hours: params.hours, billable, ...rate });
    await db.insert(timeEntry).values({
      organizationId: actor.orgId,
      entityId: params.entityId,
      resourceId: params.resourceId,
      workDate: params.date,
      chargeType: params.chargeType,
      projectId: params.projectId,
      phaseId: params.phaseId,
      indirectCodeId: params.indirectCodeId,
      hours: params.hours.toFixed(2),
      billable,
      billRate: res.billRate,
      costRate: res.costRate,
      billableAmount: amounts.billableAmount,
      costAmount: amounts.costAmount,
      status: "draft",
      createdBy: actor.actorId,
      updatedBy: actor.actorId,
    });
  }
}

export async function submitTimesheetWeek(
  db: QueryDb,
  actor: Actor,
  entityId: string,
  resourceId: string,
  weekStart: string,
): Promise<number> {
  const week = getWeek(weekStart);
  const affected = await db
    .update(timeEntry)
    .set({ status: "submitted", updatedBy: actor.actorId })
    .where(
      and(
        eq(timeEntry.entityId, entityId),
        eq(timeEntry.resourceId, resourceId),
        gte(timeEntry.workDate, week.start),
        lte(timeEntry.workDate, week.end),
        eq(timeEntry.status, "draft"),
        isNull(timeEntry.deletedAt),
      ),
    )
    .returning({ id: timeEntry.id });
  return affected.length;
}

/** Approve (submitted->approved) or reject (submitted->draft) a week, and write
 *  the change to the audit log. Returns the number of entries affected. */
export async function transitionTimesheetWeek(
  db: QueryDb,
  actor: Actor,
  entityId: string,
  resourceId: string,
  weekStart: string,
  to: "approved" | "draft",
  action: "approve" | "reject",
  note: string | null,
): Promise<number> {
  const week = getWeek(weekStart);
  // Approve moves submitted time on; a send-back (reject) can also reopen
  // confirmed (approved) time from the manager's exception review.
  const from: ("submitted" | "approved")[] =
    action === "reject" ? ["submitted", "approved"] : ["submitted"];
  const affected = await db
    .update(timeEntry)
    .set({ status: to, updatedBy: actor.actorId })
    .where(
      and(
        eq(timeEntry.entityId, entityId),
        eq(timeEntry.resourceId, resourceId),
        gte(timeEntry.workDate, week.start),
        lte(timeEntry.workDate, week.end),
        inArray(timeEntry.status, from),
        isNull(timeEntry.deletedAt),
      ),
    )
    .returning({ id: timeEntry.id });

  await db.insert(auditLog).values({
    organizationId: actor.orgId,
    entityId,
    tableName: "time_entry",
    recordId: resourceId,
    action,
    actorId: actor.actorId,
    before: { status: from.join("|"), weekStart },
    after: { status: to, weekStart, entries: affected.length, note },
  });

  return affected.length;
}

/**
 * Edit one time entry in place: its hours, its note, or both. This is the
 * day-by-project audit surface — the machine's estimate is a starting point,
 * and the person closest to the work corrects the number and says what it was
 * for in the same place.
 *
 * Amounts recompute from the entry's own stored rates, so a manager's rate
 * override is never clobbered by an hours edit. Empty note stores as null.
 * Throws if the entry's week is locked (submitted or invoiced).
 */
export async function updateEntry(
  db: QueryDb,
  actor: Actor,
  entryId: string,
  input: { hours?: number; notes?: string },
): Promise<void> {
  const [entry] = await db
    .select()
    .from(timeEntry)
    .where(and(eq(timeEntry.id, entryId), isNull(timeEntry.deletedAt)));
  if (!entry) return;

  const week = getWeek(entry.workDate);
  const weekEntries = await db
    .select({ status: timeEntry.status })
    .from(timeEntry)
    .where(
      and(
        eq(timeEntry.resourceId, entry.resourceId),
        gte(timeEntry.workDate, week.start),
        lte(timeEntry.workDate, week.end),
        isNull(timeEntry.deletedAt),
      ),
    );
  if (
    weekEntries.some((e) => e.status === "submitted" || e.status === "invoiced")
  ) {
    throw new TimesheetLockedError();
  }

  const patch: Record<string, unknown> = { updatedBy: actor.actorId };
  const before: Record<string, unknown> = {};
  const after: Record<string, unknown> = {};

  if (input.notes !== undefined) {
    const clean = input.notes.trim() || null;
    before.notes = entry.notes;
    after.notes = clean;
    patch.notes = clean;
  }

  if (input.hours !== undefined) {
    if (!Number.isFinite(input.hours) || input.hours < 0) {
      throw new Error("Hours must be zero or more.");
    }
    const hours = Math.round(input.hours * 100) / 100;
    const amounts = computeAmounts({
      hours,
      billable: entry.billable,
      billRate: entry.billRate,
      costRate: entry.costRate,
    });
    before.hours = entry.hours;
    after.hours = hours.toFixed(2);
    patch.hours = hours.toFixed(2);
    patch.billableAmount = amounts.billableAmount;
    patch.costAmount = amounts.costAmount;
  }

  if (Object.keys(after).length === 0) return;

  await db.update(timeEntry).set(patch).where(eq(timeEntry.id, entryId));

  await db.insert(auditLog).values({
    organizationId: actor.orgId,
    entityId: entry.entityId,
    tableName: "time_entry",
    recordId: entryId,
    action: "update",
    actorId: actor.actorId,
    before,
    after,
  });
}

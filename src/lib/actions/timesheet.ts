"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { canSeeMoney } from "@/lib/access";
import { resource } from "@/db/schema";
import {
  assertEntityRole,
  getEntityRole,
  MANAGER_ROLES,
  requireContext,
} from "@/lib/auth";
import {
  addSingleEntry,
  applyTimesheet,
  submitTimesheetWeek,
  transitionTimesheetWeek,
  updateEntry,
} from "@/lib/timesheet-db";
import { type SaveTimesheetInput, withoutRates } from "@/lib/timesheet";

// Caller may edit a timesheet if it's their own resource, or they're a manager.
async function authorizeTimesheet(entityId: string, resourceId: string) {
  const ctx = await requireContext();
  const role = await getEntityRole(ctx.appUser.id, entityId);
  if (!role) throw new Error("You are not a member of this entity.");
  const [res] = await db
    .select()
    .from(resource)
    .where(and(eq(resource.id, resourceId), eq(resource.entityId, entityId)))
    .limit(1);
  if (!res) throw new Error("Resource not found.");
  if (res.userId !== ctx.appUser.id && !MANAGER_ROLES.includes(role)) {
    throw new Error("You are not allowed to edit this timesheet.");
  }
  return { ctx, res, role };
}

export async function saveTimesheet(input: SaveTimesheetInput): Promise<void> {
  const { ctx, res, role } = await authorizeTimesheet(
    input.entityId,
    input.resourceId,
  );
  // Only someone who may see money may set a rate. Anyone else's rates are
  // ignored, whatever the browser sent.
  const safe = canSeeMoney(role)
    ? input
    : { ...input, cells: withoutRates(input.cells) };
  await applyTimesheet(
    db,
    { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id },
    { billRate: res.billRate, costRate: res.costRate },
    safe,
  );
  revalidatePath("/timesheet");
}

// Single-entry add form: add one charge on one day.
export async function addTimeEntry(formData: FormData): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  const resourceId = String(formData.get("resourceId") ?? "");
  const charge = String(formData.get("charge") ?? "");
  const date = String(formData.get("date") ?? "");
  const hours = Number(formData.get("hours") ?? 0);
  const { ctx, res } = await authorizeTimesheet(entityId, resourceId);

  const [kind, a, b] = charge.split(":");
  const target =
    kind === "project" && a
      ? { chargeType: "project" as const, projectId: a, phaseId: b || null, indirectCodeId: null }
      : kind === "indirect" && a
        ? { chargeType: "indirect" as const, projectId: null, phaseId: null, indirectCodeId: a }
        : null;
  if (!target) throw new Error("Pick a project or indirect code.");
  if (!(hours > 0)) throw new Error("Enter hours greater than zero.");

  await addSingleEntry(
    db,
    { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id },
    { billRate: res.billRate, costRate: res.costRate },
    { entityId, resourceId, date, ...target, hours },
  );
  revalidatePath("/timesheet");
}

export async function submitWeek(formData: FormData): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  const resourceId = String(formData.get("resourceId") ?? "");
  const weekStart = String(formData.get("weekStart") ?? "");
  const { ctx } = await authorizeTimesheet(entityId, resourceId);
  await submitTimesheetWeek(
    db,
    { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id },
    entityId,
    resourceId,
    weekStart,
  );
  revalidatePath("/timesheet");
  revalidatePath("/approvals");
}

async function reviewWeek(
  formData: FormData,
  to: "approved" | "draft",
  action: "approve" | "reject",
): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  const resourceId = String(formData.get("resourceId") ?? "");
  const weekStart = String(formData.get("weekStart") ?? "");
  const note = String(formData.get("note") ?? "").trim() || null;
  const ctx = await assertEntityRole(entityId, MANAGER_ROLES);
  await transitionTimesheetWeek(
    db,
    { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id },
    entityId,
    resourceId,
    weekStart,
    to,
    action,
    note,
  );
  revalidatePath("/approvals");
  revalidatePath("/timesheet");
}

export async function approveWeek(formData: FormData): Promise<void> {
  await reviewWeek(formData, "approved", "approve");
}

export async function rejectWeek(formData: FormData): Promise<void> {
  await reviewWeek(formData, "draft", "reject");
}

// Bulk approve: `weeks` is a JSON array of {resourceId, weekStart}. Each week is
// transitioned in its own call; a single authorization covers the entity.
export async function approveWeeks(formData: FormData): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  let weeks: { resourceId: string; weekStart: string }[] = [];
  try {
    weeks = JSON.parse(String(formData.get("weeks") ?? "[]"));
  } catch {
    weeks = [];
  }
  if (weeks.length === 0) return;
  const ctx = await assertEntityRole(entityId, MANAGER_ROLES);
  const actor = { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id };
  for (const w of weeks) {
    if (!w.resourceId || !w.weekStart) continue;
    await transitionTimesheetWeek(db, actor, entityId, w.resourceId, w.weekStart, "approved", "approve", null);
  }
  revalidatePath("/approvals");
  revalidatePath("/timesheet");
}

// The day-by-project audit row: correct the hours and say what the time was
// for, in one place. The machine's estimate is a starting point; the person
// closest to the work has the last word, and the note is what a client invoice
// line ends up saying.
export async function saveEntryDetail(formData: FormData): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  const resourceId = String(formData.get("resourceId") ?? "");
  const entryId = String(formData.get("entryId") ?? "");
  const notes = String(formData.get("notes") ?? "");
  const hoursRaw = formData.get("hours");
  const { ctx } = await authorizeTimesheet(entityId, resourceId);
  if (!entryId) throw new Error("Missing entry.");

  const input: { hours?: number; notes?: string } = { notes };
  if (hoursRaw !== null && String(hoursRaw).trim() !== "") {
    const hours = Number(hoursRaw);
    if (!Number.isFinite(hours) || hours < 0) {
      throw new Error("Hours must be zero or more.");
    }
    input.hours = hours;
  }

  await updateEntry(
    db,
    { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id },
    entryId,
    input,
  );
  revalidatePath("/timesheet");
}

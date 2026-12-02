"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { assertEntityRole, MANAGER_ROLES } from "@/lib/auth";
import {
  copyAssignmentsForward,
  removeAssignment,
  upsertAssignment,
} from "@/lib/assignments-db";
import { formRequired, formStr } from "@/lib/form";

// The weekly plan is written by managers (owner, admin, manager). Staff read
// their own lines on the timesheet and answer with actual hours.

function refresh() {
  revalidatePath("/assignments");
  revalidatePath("/timesheet");
}

/** Plan one person on one program phase for a week. Planning the same line
 *  again replaces its hours. */
export async function saveAssignment(formData: FormData): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  const ctx = await assertEntityRole(entityId, MANAGER_ROLES);
  // The picker posts "projectId:phaseId".
  const [projectId, phaseId] = formRequired(
    formData,
    "charge",
    "Program and phase",
  ).split(":");
  if (!projectId || !phaseId) throw new Error("Pick a program and phase.");

  await upsertAssignment(
    db,
    { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id },
    {
      entityId,
      resourceId: formRequired(formData, "resourceId", "Person"),
      projectId,
      phaseId,
      weekStart: formRequired(formData, "weekStart", "Week"),
      expectedHours: Number(
        formRequired(formData, "expectedHours", "Expected hours"),
      ),
      billable: formData.get("billable") === "on",
      scopeRef: formStr(formData, "scopeRef"),
    },
  );
  refresh();
}

export async function deleteAssignment(formData: FormData): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  const ctx = await assertEntityRole(entityId, MANAGER_ROLES);
  await removeAssignment(
    db,
    { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id },
    entityId,
    String(formData.get("assignmentId") ?? ""),
  );
  refresh();
}

/** Carry one week's plan into another, leaving lines already planned alone. */
export async function copyPlanForward(formData: FormData): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  const ctx = await assertEntityRole(entityId, MANAGER_ROLES);
  await copyAssignmentsForward(
    db,
    { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id },
    entityId,
    formRequired(formData, "fromWeek", "Source week"),
    formRequired(formData, "toWeek", "Target week"),
  );
  refresh();
}

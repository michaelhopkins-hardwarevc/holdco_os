"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { phase, project, projectStatus, projectType } from "@/db/schema";
import { canSeeMoney } from "@/lib/access";
import { assertEntityRole, getEntityRole, MANAGER_ROLES } from "@/lib/auth";
import { formEnum, formInt, formRequired, formStr } from "@/lib/form";
import { dollarsToCents } from "@/lib/money";
import { setProjectClient } from "@/lib/project-sync-db";

// Projects are not created here. Xero's Project tracking category is the
// master list: lib/actions/project-sync.ts brings a project in, and its number
// and name are Xero's. This action edits what the app owns.
export async function updateProject(formData: FormData): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await assertEntityRole(entityId, MANAGER_ROLES);
  const actor = { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id };

  const clientId = formStr(formData, "clientId");
  if (clientId) await setProjectClient(db, actor, entityId, projectId, clientId);

  // Only touch a field the form actually carries. The edit form does not show
  // manager, dates or notes, and a missing field must not blank a stored one.
  const optional = <T>(key: string, value: () => T) =>
    formData.has(key) ? value() : undefined;
  // A manager who may not see money edits a form with no contract field, and
  // a contract value sent anyway is ignored. The stored value stays.
  const mayEditMoney = canSeeMoney(
    await getEntityRole(ctx.appUser.id, entityId),
  );

  await db
    .update(project)
    .set({
      type: formEnum(formData, "type", projectType.enumValues, "time_materials"),
      status: formEnum(formData, "status", projectStatus.enumValues, "active"),
      contractValue: mayEditMoney
        ? optional("contractValue", () =>
            dollarsToCents(formStr(formData, "contractValue")),
          )
        : undefined,
      projectManagerId: optional("projectManagerId", () =>
        formStr(formData, "projectManagerId"),
      ),
      startDate: optional("startDate", () => formStr(formData, "startDate")),
      endDate: optional("endDate", () => formStr(formData, "endDate")),
      notes: optional("notes", () => formStr(formData, "notes")),
      updatedBy: ctx.appUser.id,
    })
    .where(and(eq(project.id, projectId), eq(project.entityId, entityId)));

  revalidatePath("/projects");
  revalidatePath(`/projects/${projectId}`);
}

export async function createPhase(formData: FormData): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await assertEntityRole(entityId, MANAGER_ROLES);
  const name = formRequired(formData, "name", "Phase name");
  const mayEditMoney = canSeeMoney(
    await getEntityRole(ctx.appUser.id, entityId),
  );

  await db.insert(phase).values({
    organizationId: ctx.appUser.organizationId,
    entityId,
    projectId,
    name,
    code: formStr(formData, "code"),
    budgetHours: formStr(formData, "budgetHours"),
    budgetAmount: mayEditMoney
      ? dollarsToCents(formStr(formData, "budgetAmount"))
      : null,
    sortOrder: formInt(formData, "sortOrder", 0),
    createdBy: ctx.appUser.id,
    updatedBy: ctx.appUser.id,
  });

  revalidatePath(`/projects/${projectId}`);
}

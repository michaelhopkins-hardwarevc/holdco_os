"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { assertEntityRole, MANAGER_ROLES } from "@/lib/auth";
import { applyProjectSync } from "@/lib/project-sync-db";
import { previewProjectSync } from "@/lib/project-sync-service";

/** Make the app's project list match Xero's. Managers and above, the same
 *  people who could create a project before Xero became the master list. The
 *  plan is recomputed here, so a stale preview can never be applied. */
export async function applyXeroProjectSync(formData: FormData): Promise<void> {
  const entityId = String(formData.get("entityId") ?? "");
  const ctx = await assertEntityRole(entityId, MANAGER_ROLES);

  const preview = await previewProjectSync(entityId);
  if (preview.state !== "ready") {
    throw new Error(
      preview.state === "error"
        ? preview.message
        : "Xero is not connected for this entity.",
    );
  }

  const r = await applyProjectSync(
    db,
    { orgId: ctx.appUser.organizationId, actorId: ctx.appUser.id },
    entityId,
    preview.plan,
  );

  for (const path of ["/projects", "/assignments", "/timesheet", "/clients"]) {
    revalidatePath(path);
  }
  redirect(
    `/projects/sync?created=${r.projectsCreated}&changed=${r.projectsUpdated}&closed=${r.projectsClosed}`,
  );
}

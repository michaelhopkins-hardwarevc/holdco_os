import { and, eq, isNull } from "drizzle-orm";
import {
  auditLog,
  client,
  crosswalkProject,
  phase,
  project,
} from "@/db/schema";
import { clientKey, type SyncAction, type SyncInput } from "@/lib/project-sync";
import type { QueryDb } from "@/lib/queries";
import type { Actor } from "@/lib/timesheet-db";

// The database half of the Xero project sync: read what the planner needs,
// and apply a plan. Split from the server action and the script so it runs
// against a real Postgres engine in tests.

/** The one phase a newly created active project gets, so it can be planned
 *  the day it arrives. No hour budget: nobody has scoped it yet. */
export const GENERAL_PHASE = "General";

export async function loadSyncState(
  db: QueryDb,
  entityId: string,
): Promise<Pick<SyncInput, "projects" | "crosswalks" | "clients">> {
  const projects = await db
    .select({
      id: project.id,
      code: project.code,
      name: project.name,
      status: project.status,
      clientId: project.clientId,
    })
    .from(project)
    .where(and(eq(project.entityId, entityId), isNull(project.deletedAt)));
  const crosswalks = await db
    .select({
      projectId: crosswalkProject.projectId,
      xeroTrackingOptionId: crosswalkProject.xeroTrackingOptionId,
      xeroTrackingOption: crosswalkProject.xeroTrackingOption,
    })
    .from(crosswalkProject)
    .where(
      and(
        eq(crosswalkProject.entityId, entityId),
        isNull(crosswalkProject.deletedAt),
      ),
    );
  const clients = await db
    .select({ id: client.id, name: client.name })
    .from(client)
    .where(and(eq(client.entityId, entityId), isNull(client.deletedAt)));
  return { projects, crosswalks, clients };
}

export type ApplyResult = {
  clientsCreated: number;
  projectsCreated: number;
  projectsUpdated: number;
  projectsClosed: number;
  phasesCreated: number;
};

/**
 * Apply a plan from planProjectSync. One transaction: either the app's list
 * matches Xero afterwards or nothing changed. Rows that need a person
 * (unparseable, duplicate-code, code-taken, not-in-xero) and rows already
 * right (ok) are skipped.
 */
export async function applyProjectSync(
  db: QueryDb,
  actor: Actor,
  entityId: string,
  plan: SyncAction[],
): Promise<ApplyResult> {
  const result: ApplyResult = {
    clientsCreated: 0,
    projectsCreated: 0,
    projectsUpdated: 0,
    projectsClosed: 0,
    phasesCreated: 0,
  };
  const scope = { organizationId: actor.orgId, entityId };
  const stamp = { createdBy: actor.actorId, updatedBy: actor.actorId };

  await db.transaction(async (tx) => {
    const audit = (
      action: "insert" | "update",
      recordId: string,
      before: unknown,
      after: unknown,
    ) =>
      tx.insert(auditLog).values({
        organizationId: actor.orgId,
        entityId,
        tableName: "project",
        recordId,
        action,
        actorId: actor.actorId,
        before,
        after,
      });

    // One crosswalk row per project, removed rows included, so a link that
    // was removed is reused rather than tripping the unique rule.
    const link = async (
      projectId: string,
      clientId: string,
      optionId: string,
      optionName: string,
    ) => {
      const [row] = await tx
        .select({ id: crosswalkProject.id })
        .from(crosswalkProject)
        .where(
          and(
            eq(crosswalkProject.entityId, entityId),
            eq(crosswalkProject.projectId, projectId),
          ),
        )
        .limit(1);
      if (row) {
        await tx
          .update(crosswalkProject)
          .set({
            xeroTrackingOptionId: optionId,
            xeroTrackingOption: optionName,
            deletedAt: null,
            updatedBy: actor.actorId,
          })
          .where(eq(crosswalkProject.id, row.id));
      } else {
        await tx.insert(crosswalkProject).values({
          ...scope,
          ...stamp,
          projectId,
          clientId,
          xeroTrackingOptionId: optionId,
          xeroTrackingOption: optionName,
        });
      }
    };

    const liveProject = async (projectId: string) => {
      const [row] = await tx
        .select()
        .from(project)
        .where(
          and(
            eq(project.id, projectId),
            eq(project.entityId, entityId),
            isNull(project.deletedAt),
          ),
        )
        .limit(1);
      return row;
    };

    // --- Existing projects: number and name from Xero ------------------------
    const updates = plan.filter((a) => a.kind === "update");
    const before = new Map<string, typeof project.$inferSelect>();
    for (const a of updates) {
      const row = await liveProject(a.projectId);
      if (row) before.set(a.projectId, row);
    }
    // Numbers are unique per entity, so a swap (A takes B's number while B
    // takes A's) cannot be done one row at a time. Park every project that is
    // changing number on a placeholder first.
    for (const a of updates) {
      const row = before.get(a.projectId);
      if (row && row.code !== a.code) {
        await tx
          .update(project)
          .set({ code: `~sync-${a.projectId}` })
          .where(eq(project.id, a.projectId));
      }
    }
    for (const a of updates) {
      const row = before.get(a.projectId);
      if (!row) continue;
      const [after] = await tx
        .update(project)
        .set({ code: a.code, name: a.name, updatedBy: actor.actorId })
        .where(eq(project.id, a.projectId))
        .returning();
      await link(a.projectId, row.clientId, a.optionId, a.optionName);
      // A project that only gained its option id did not change; the link
      // table is not a financial record and carries no audit row.
      if (row.code !== a.code || row.name !== a.name) {
        await audit("update", a.projectId, row, after);
      }
      result.projectsUpdated += 1;
    }

    // --- New projects --------------------------------------------------------
    const newClientIds = new Map<string, string>();
    for (const a of plan) {
      if (a.kind !== "create") continue;
      let clientId: string;
      if (a.client.kind === "existing") clientId = a.client.clientId;
      else {
        const key = clientKey(a.client.name);
        let id = newClientIds.get(key);
        if (!id) {
          const [made] = await tx
            .insert(client)
            .values({ ...scope, ...stamp, name: a.client.name })
            .returning({ id: client.id });
          id = made.id;
          newClientIds.set(key, id);
          result.clientsCreated += 1;
        }
        clientId = id;
      }

      const [made] = await tx
        .insert(project)
        .values({
          ...scope,
          ...stamp,
          clientId,
          code: a.code,
          name: a.name,
          // Xero does not say how a job is billed. Time and materials is the
          // type that assumes nothing about a fee; a person corrects it.
          type: "time_materials",
          status: a.status,
        })
        .returning();
      await audit("insert", made.id, null, made);
      await link(made.id, clientId, a.optionId, a.optionName);
      result.projectsCreated += 1;

      if (a.addGeneralPhase) {
        await tx.insert(phase).values({
          ...scope,
          ...stamp,
          projectId: made.id,
          name: GENERAL_PHASE,
          sortOrder: 0,
        });
        result.phasesCreated += 1;
      }
    }

    // --- Archived in Xero ----------------------------------------------------
    for (const a of plan) {
      if (a.kind !== "close") continue;
      const row = await liveProject(a.projectId);
      if (!row || row.status === "closed") continue;
      const [after] = await tx
        .update(project)
        .set({ status: "closed", updatedBy: actor.actorId })
        .where(eq(project.id, a.projectId))
        .returning();
      await audit("update", a.projectId, row, after);
      result.projectsClosed += 1;
    }
  });

  return result;
}

export class ProjectClientError extends Error {}

/**
 * Move a project to another client. The sync guesses the client from the Xero
 * name and parks what it cannot read under "Unassigned", so this is how a
 * person puts it right. The crosswalk row carries the client too and moves
 * with it. No-op when the project is already on that client.
 */
export async function setProjectClient(
  db: QueryDb,
  actor: Actor,
  entityId: string,
  projectId: string,
  clientId: string,
): Promise<void> {
  const [row] = await db
    .select()
    .from(project)
    .where(
      and(
        eq(project.id, projectId),
        eq(project.entityId, entityId),
        isNull(project.deletedAt),
      ),
    )
    .limit(1);
  if (!row) throw new ProjectClientError("Project not found.");
  if (row.clientId === clientId) return;

  const [target] = await db
    .select({ id: client.id })
    .from(client)
    .where(
      and(
        eq(client.id, clientId),
        eq(client.entityId, entityId),
        isNull(client.deletedAt),
      ),
    )
    .limit(1);
  if (!target) throw new ProjectClientError("Pick a client from this entity.");

  await db.transaction(async (tx) => {
    const [after] = await tx
      .update(project)
      .set({ clientId, updatedBy: actor.actorId })
      .where(eq(project.id, projectId))
      .returning();
    await tx
      .update(crosswalkProject)
      .set({ clientId, updatedBy: actor.actorId })
      .where(
        and(
          eq(crosswalkProject.entityId, entityId),
          eq(crosswalkProject.projectId, projectId),
        ),
      );
    await tx.insert(auditLog).values({
      organizationId: actor.orgId,
      entityId,
      tableName: "project",
      recordId: projectId,
      action: "update",
      actorId: actor.actorId,
      before: row,
      after,
    });
  });
}

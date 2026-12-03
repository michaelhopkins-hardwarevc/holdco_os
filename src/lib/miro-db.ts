import { and, eq, isNull, ne, sql } from "drizzle-orm";
import {
  activityEvent,
  auditLog,
  crosswalkProject,
  project,
} from "@/db/schema";
import type { CaptureActor } from "@/lib/capture-db";
import type { QueryDb } from "@/lib/queries";

// A manager's deliberate answer: "this Miro board is this project". Kept apart
// from the generic project-mapping form on purpose. That form rewrites every
// column of the row, so saving it with only a board filled in would blank the
// project's Xero link. This sets the board and nothing else.

export type MiroBoardOutcome = { reResolved: number };

/**
 * Map a Miro board to a project (or clear the project's board with null).
 * One board has one project: a board already on another project moves here.
 * Events already captured from the board, and not yet placed, are re-filed to
 * the project so they show up pre-charged without waiting for the next sync.
 */
export async function setMiroBoardForProject(
  db: QueryDb,
  actor: CaptureActor,
  entityId: string,
  projectId: string,
  boardId: string | null,
): Promise<MiroBoardOutcome> {
  const [p] = await db
    .select({ clientId: project.clientId })
    .from(project)
    .where(and(eq(project.id, projectId), eq(project.entityId, entityId)))
    .limit(1);
  if (!p) throw new Error("Project not found.");

  const [before] = await db
    .select({
      id: crosswalkProject.id,
      miroBoardId: crosswalkProject.miroBoardId,
    })
    .from(crosswalkProject)
    .where(
      and(
        eq(crosswalkProject.entityId, entityId),
        eq(crosswalkProject.projectId, projectId),
      ),
    )
    .limit(1);

  if (boardId) {
    await db
      .update(crosswalkProject)
      .set({ miroBoardId: null, updatedBy: actor.actorId })
      .where(
        and(
          eq(crosswalkProject.entityId, entityId),
          eq(crosswalkProject.miroBoardId, boardId),
          ne(crosswalkProject.projectId, projectId),
        ),
      );
  }

  const [row] = await db
    .insert(crosswalkProject)
    .values({
      organizationId: actor.orgId,
      entityId,
      projectId,
      clientId: p.clientId,
      miroBoardId: boardId,
      createdBy: actor.actorId,
      updatedBy: actor.actorId,
    })
    .onConflictDoUpdate({
      target: [crosswalkProject.entityId, crosswalkProject.projectId],
      set: {
        miroBoardId: boardId,
        deletedAt: null,
        updatedBy: actor.actorId,
        updatedAt: new Date(),
      },
    })
    .returning({ id: crosswalkProject.id });

  let reResolved = 0;
  if (boardId) {
    const rows = await db
      .update(activityEvent)
      .set({
        resolvedProjectId: projectId,
        resolvedClientId: p.clientId,
        resolutionConfidence: "high",
        matchedBy: "miro_board",
        updatedBy: actor.actorId,
      })
      .where(
        and(
          eq(activityEvent.entityId, entityId),
          eq(activityEvent.sourceRef, `miro_board:${boardId}`),
          isNull(activityEvent.resolvedProjectId),
          isNull(activityEvent.resolvedIndirectCodeId),
          // A source a manager chose to ignore stays ignored.
          sql`coalesce(${activityEvent.matchedBy}, '') <> 'ignored'`,
          isNull(activityEvent.deletedAt),
        ),
      )
      .returning({ id: activityEvent.id });
    reResolved = rows.length;
  }

  await db.insert(auditLog).values({
    organizationId: actor.orgId,
    entityId,
    tableName: "crosswalk_project",
    recordId: row.id,
    action: "miro_board",
    actorId: actor.actorId,
    before: { miroBoardId: before?.miroBoardId ?? null },
    after: { projectId, miroBoardId: boardId, reResolved },
  });

  return { reResolved };
}

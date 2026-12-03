import "server-only";
import { db } from "@/db";
import { xeroProvider } from "@/lib/integrations/xero";
import {
  freshXeroAccessToken,
  getXeroConnection,
} from "@/lib/integrations/xero-store";
import {
  planProjectSync,
  summarizeSync,
  type SyncAction,
  type SyncSummary,
} from "@/lib/project-sync";
import { loadSyncState } from "@/lib/project-sync-db";

// Reads Xero's project list through the entity's stored connection and plans
// the sync. The preview screen and the apply action both call this, so what a
// person approves is recomputed from Xero at the moment it is applied.

export type ProjectSyncPreview =
  | { state: "not-connected" }
  | { state: "error"; message: string }
  | {
      state: "ready";
      plan: SyncAction[];
      summary: SyncSummary;
      /** Live options on Xero's project tracking category. */
      xeroActive: number;
    };

export async function previewProjectSync(
  entityId: string,
): Promise<ProjectSyncPreview> {
  const conn = await getXeroConnection(entityId);
  if (!conn) return { state: "not-connected" };

  let options;
  try {
    const { accessToken, tenantId } = await freshXeroAccessToken(conn);
    options = await xeroProvider(accessToken, tenantId).listTrackingOptions();
  } catch (e) {
    return {
      state: "error",
      message: e instanceof Error ? e.message : String(e),
    };
  }

  const current = await loadSyncState(db, entityId);
  const plan = planProjectSync({ ...current, options });
  return {
    state: "ready",
    plan,
    summary: summarizeSync(plan),
    xeroActive: options.filter((o) => o.status === "active").length,
  };
}

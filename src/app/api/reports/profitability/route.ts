import { type NextRequest } from "next/server";
import { runWithUser } from "@/db/rls";
import { profitabilityCsv } from "@/lib/report-csv";
import { canSeeMoney } from "@/lib/access";
import {
  csvResponse,
  moneyForbidden,
  resolveReportRequest,
} from "@/lib/report-request";
import { projectProfitability } from "@/lib/reports-db";

export async function GET(request: NextRequest) {
  const r = await resolveReportRequest(request);
  if (!r.ok) return r.response;
  if (!canSeeMoney(r.role)) return moneyForbidden();
  const rows = await runWithUser(r.authUserId, (tx) =>
    projectProfitability(tx, r.entityId, r.range),
  );
  return csvResponse(profitabilityCsv(rows), "project-profitability.csv");
}

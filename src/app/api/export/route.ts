import { NextResponse, type NextRequest } from "next/server";
import { runWithUser } from "@/db/rls";
import { weeklyTimeCsv } from "@/lib/assignments";
import { weeklyTimeRows } from "@/lib/assignments-db";
import { getContext, getEntityRole, MANAGER_ROLES } from "@/lib/auth";
import { getWeek, toISODate } from "@/lib/timesheet";
import { csvResponse, resolveReportRequest } from "@/lib/report-request";
import {
  clientsCsv,
  expensesCsv,
  indirectCodesCsv,
  invoicesCsv,
  projectsCsv,
  resourcesCsv,
  timeEntriesCsv,
} from "@/lib/list-csv";
import {
  listClients,
  listExpenses,
  listIndirectCodes,
  listInvoices,
  listProjects,
  listResources,
  listTimeEntries,
  type QueryDb,
} from "@/lib/queries";

// Each list export: the query to run and the CSV builder + filename.
const EXPORTS: Record<
  string,
  { file: string; run: (db: QueryDb, entityId: string) => Promise<unknown[]>; csv: (rows: never[]) => string }
> = {
  clients: { file: "clients.csv", run: (db, e) => listClients(db, e), csv: clientsCsv },
  projects: { file: "projects.csv", run: (db, e) => listProjects(db, e), csv: projectsCsv },
  resources: { file: "resources.csv", run: (db, e) => listResources(db, e), csv: resourcesCsv },
  "indirect-codes": { file: "indirect-codes.csv", run: (db, e) => listIndirectCodes(db, e), csv: indirectCodesCsv },
  expenses: { file: "expenses.csv", run: (db, e) => listExpenses(db, e), csv: expensesCsv },
  invoices: { file: "invoices.csv", run: (db, e) => listInvoices(db, e), csv: invoicesCsv },
  "time-entries": { file: "time-entries.csv", run: (db, e) => listTimeEntries(db, e), csv: timeEntriesCsv },
};

export async function GET(request: NextRequest) {
  const r = await resolveReportRequest(request);
  if (!r.ok) return r.response;
  const url = new URL(request.url);
  const type = url.searchParams.get("type") ?? "";

  // The weekly time file (time tracker MVP): every person's actual and
  // expected hours for one Monday-to-Sunday week, with value. It carries the
  // whole team's rates, so it is manager+ only, unlike the list exports.
  if (type === "weekly-time") {
    const ctx = await getContext();
    const role = ctx ? await getEntityRole(ctx.appUser.id, r.entityId) : null;
    if (!role || !MANAGER_ROLES.includes(role)) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const asked = url.searchParams.get("week") ?? "";
    const week = getWeek(
      /^\d{4}-\d{2}-\d{2}$/.test(asked) ? asked : toISODate(new Date()),
    );
    const rows = await runWithUser(r.authUserId, (tx) =>
      weeklyTimeRows(tx, r.entityId, week.start),
    );
    return csvResponse(weeklyTimeCsv(rows), `time-week-ending-${week.end}.csv`);
  }

  const spec = EXPORTS[type];
  if (!spec) {
    return NextResponse.json({ error: `Unknown export type "${type}"` }, { status: 400 });
  }
  const rows = await runWithUser(r.authUserId, (tx) => spec.run(tx, r.entityId));
  return csvResponse(spec.csv(rows as never[]), spec.file);
}

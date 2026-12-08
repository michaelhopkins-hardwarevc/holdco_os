import { and, eq, gte, isNotNull, isNull, lte, sql } from "drizzle-orm";
import Link from "next/link";
import { BurnRow, PageHeader, Panel, SpecCard, StatTile } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";
import { runWithUser } from "@/db/rls";
import { invoice, resource, timeEntry } from "@/db/schema";
import { resolveActiveEntity } from "@/lib/active-entity";
import { requireContext } from "@/lib/auth";
import {
  firmDashboard,
  projectProfitability,
  utilizationByResource,
} from "@/lib/reports-db";
import { dashboardView, projectBurn } from "@/lib/dashboard-view";
import {
  getResourceForUser,
  listOpenSignals,
  listSubmittedEntries,
} from "@/lib/queries";
import { addWeeks, getWeek } from "@/lib/timesheet";

export default async function DashboardPage() {
  const ctx = await requireContext();
  const active = await resolveActiveEntity(ctx.memberships);

  if (!active) {
    return (
      <div className="flex flex-col items-start gap-4">
        <PageHeader
          eyebrow="welcome"
          title="Welcome to HoldCo OS"
          blurb="You're not a member of any entity yet. Create your first entity to get started. You'll become its owner."
        />
        <Link href="/entities" className={buttonVariants()}>
          Create your first entity ›
        </Link>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const week = getWeek(today);
  const range4 = { from: getWeek(addWeeks(today, -3)).start, to: today };
  const role = active.role;

  const data = await runWithUser(ctx.authUser.id, async (tx) => {
    const dashWeek = await firmDashboard(tx, active.entityId, { from: week.start, to: week.end }, today);
    const profit = await projectProfitability(tx, active.entityId);
    const util4 = await utilizationByResource(tx, active.entityId, range4);
    const submitted = await listSubmittedEntries(tx, active.entityId);
    const [myRes] = await getResourceForUser(tx, active.entityId, ctx.appUser.id);

    const weekHours = await tx
      .select({
        resourceId: timeEntry.resourceId,
        total: sql<number>`coalesce(sum(${timeEntry.hours}),0)::float`,
        billable: sql<number>`coalesce(sum(case when ${timeEntry.billable} then ${timeEntry.hours} else 0 end),0)::float`,
      })
      .from(timeEntry)
      .where(
        and(
          eq(timeEntry.entityId, active.entityId),
          gte(timeEntry.workDate, week.start),
          lte(timeEntry.workDate, week.end),
          isNull(timeEntry.deletedAt),
        ),
      )
      .groupBy(timeEntry.resourceId);

    const activeResources = await tx
      .select({ id: resource.id })
      .from(resource)
      .where(and(eq(resource.entityId, active.entityId), eq(resource.status, "active"), isNull(resource.deletedAt)));

    // Invoices handed to Xero in the range (Xero owns AR; the app reports what
    // it pushed, not what is outstanding).
    const [pushed] = await tx
      .select({
        n: sql<number>`count(*)::int`,
        total: sql<number>`coalesce(sum(${invoice.total}),0)::int`,
      })
      .from(invoice)
      .where(
        and(
          eq(invoice.entityId, active.entityId),
          isNotNull(invoice.xeroInvoiceId),
          gte(invoice.invoiceDate, week.start),
          lte(invoice.invoiceDate, week.end),
          isNull(invoice.deletedAt),
        ),
      );

    let mySignals = 0;
    let myWeek = { total: 0, billable: 0 };
    if (myRes) {
      const s = await listOpenSignals(tx, active.entityId, myRes.id, week.start, week.end);
      mySignals = s.length;
      const mine = weekHours.find((w) => w.resourceId === myRes.id);
      if (mine) myWeek = { total: mine.total, billable: mine.billable };
    }

    return { dashWeek, profit, pushed, util4, submitted, myRes, weekHours, activeResources, mySignals, myWeek };
  });

  const submittedWeeks = new Set(
    data.submitted.map((s) => `${s.resourceId}:${getWeek(s.workDate).start}`),
  ).size;
  const hoursById = new Map(data.weekHours.map((w) => [w.resourceId, w.total]));
  const missingTime = data.activeResources.filter((r) => (hoursById.get(r.id) ?? 0) < 40).length;
  // Burn: % of fee consumed for owners and admins, % of budgeted hours for
  // everyone else. The database gives nobody else the dollars a fee
  // percentage is made of (lib/dashboard-view.ts).
  const burnAll = projectBurn(role, data.profit);
  const burn = burnAll.rows.slice(0, 6);
  const burnOf = burnAll.basis === "fee" ? "fee" : "budgeted hours";

  // Needs attention.
  const attention: { color: "cyan" | "blaze" | "acid"; text: string; tag: string }[] = [];
  for (const b of burnAll.rows) {
    if (b.pct >= 90) {
      attention.push({ color: "blaze", text: `${b.code} ${b.name} is at ${b.figure} of its ${burnOf}.`, tag: "OVER" });
    }
  }
  for (const r of data.util4) {
    if (r.utilizationPct !== null && r.targetPct !== null && r.utilizationPct < r.targetPct - 10) {
      attention.push({ color: "cyan", text: `${r.name} is at ${Math.round(r.utilizationPct)}% utilization, below a ${r.targetPct}% target.`, tag: "UTIL" });
    }
  }
  const attentionTop = attention.slice(0, 6);

  // Role-specific header, stats and spec card. Only owners and admins get a
  // view with rates or dollars in it (lib/dashboard-view.ts).
  const { header, stats, specCard, burnTitle } = dashboardView({
    role,
    entityName: active.entityName,
    weekStart: week.start,
    userName: data.myRes?.name ?? ctx.appUser.name ?? "You",
    week: data.dashWeek,
    pushedTotal: data.pushed.total,
    submittedWeeks,
    missingTime,
    myWeek: data.myWeek,
    mySignals: data.mySignals,
    myTargetUtilization: data.myRes?.targetUtilization ?? null,
  });

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        blurb={`${active.entityName} · scoped to this entity. Figures update as time is logged, approved, and invoiced.`}
      />

      <div className="grid grid-cols-2 gap-[13px] lg:grid-cols-4">
        {stats.map((s) => (
          <StatTile key={s.label} label={s.label} value={s.value} accent={s.accent} />
        ))}
      </div>

      <div className="grid gap-[13px] lg:grid-cols-[1.45fr_1fr]">
        <Panel title={burnTitle} right={burnAll.basis === "fee" ? "% of fee" : "% of hours"}>
          {burn.length === 0 ? (
            <div className="px-4 py-6 text-[13px] text-alum-2">
              {burnAll.basis === "fee"
                ? "No fee-based projects with logged time yet."
                : "No projects with an hour budget yet."}
            </div>
          ) : (
            burn.map((b) => (
              <BurnRow
                key={b.code}
                code={b.code}
                name={b.name}
                figure={b.figure}
                pct={b.pct}
                color={b.pct >= 80 ? "blaze" : "cyan"}
              />
            ))
          )}
        </Panel>

        <div className="flex flex-col gap-[13px]">
          <SpecCard label={specCard.label} title={specCard.title} rows={specCard.rows} />
          <Panel title="Needs attention">
            {attentionTop.length === 0 ? (
              <div className="px-4 py-4 text-[13px] text-alum-2">All clear.</div>
            ) : (
              attentionTop.map((a, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 border-b border-dashed border-line px-4 py-3 last:border-0"
                >
                  <span
                    className={`h-[6px] w-[6px] shrink-0 rounded-full ${
                      a.color === "blaze" ? "bg-blaze" : a.color === "acid" ? "bg-acid" : "bg-cyan"
                    }`}
                  />
                  <span className="flex-1 text-[13px] text-alum">{a.text}</span>
                  <span className="font-mono text-[10.5px] tracking-[0.1em] text-alum-2 uppercase">
                    {a.tag}
                  </span>
                </div>
              ))
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}

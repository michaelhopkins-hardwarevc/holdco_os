// What the dashboard shows each role. Pure, so the money rule can be tested:
// only owners and admins get a view with rates or dollars in it. Managers and
// staff get the same week in hours.
import { canSeeMoney, isManagerRole } from "@/lib/access";
import { formatCents } from "@/lib/money";

type Accent = "cyan" | "acid" | "blaze" | "alum";

export type DashboardInput = {
  role: string;
  entityName: string;
  weekStart: string;
  userName: string;
  week: {
    wip: number;
    billable: number;
    cost: number;
    margin: number;
    utilizationPct: number | null;
    billableHours: number;
    totalHours: number;
  };
  pushedTotal: number;
  submittedWeeks: number;
  missingTime: number;
  myWeek: { total: number; billable: number };
  mySignals: number;
  myTargetUtilization: number | string | null;
};

export type DashboardView = {
  header: { eyebrow: string; title: string };
  stats: { label: string; value: string; accent: Accent }[];
  specCard: { label: string; title: string; rows: { k: string; v: string }[] };
  burnTitle: string;
};

const pct = (n: number | null) => (n === null ? "—" : `${Math.round(n)}%`);
const hrs = (n: number) => `${n.toFixed(2)} h`;

export function dashboardView(d: DashboardInput): DashboardView {
  if (canSeeMoney(d.role)) {
    // Guarded divide: no billable hours means no effective rate.
    const effRate =
      d.week.billableHours > 0
        ? Math.round(d.week.billable / d.week.billableHours)
        : 0;
    const eff = effRate ? `${formatCents(effRate)}/h` : "—";
    return {
      header: {
        eyebrow: "principal view",
        title: "Venture returns from simple businesses.",
      },
      stats: [
        { label: "Backlog (WIP)", value: formatCents(d.week.wip), accent: "cyan" },
        { label: "Utilization", value: pct(d.week.utilizationPct), accent: "acid" },
        { label: "Effective rate", value: eff, accent: "cyan" },
        { label: "Pushed to Xero", value: formatCents(d.pushedTotal), accent: "cyan" },
      ],
      specCard: {
        label: "spec // holdco",
        title: d.entityName,
        rows: [
          { k: "WIP", v: formatCents(d.week.wip) },
          { k: "Pushed to Xero (week)", v: formatCents(d.pushedTotal) },
          { k: "Utilization", v: pct(d.week.utilizationPct) },
          { k: "Effective rate", v: eff },
        ],
      },
      burnTitle: "Contract burn",
    };
  }

  if (isManagerRole(d.role)) {
    return {
      header: { eyebrow: "manager view", title: "Owned together, run better." },
      stats: [
        { label: "Awaiting review", value: String(d.submittedWeeks), accent: "blaze" },
        { label: "Team utilization", value: pct(d.week.utilizationPct), accent: "acid" },
        { label: "Billable this week", value: hrs(d.week.billableHours), accent: "cyan" },
        { label: "Missing time", value: String(d.missingTime), accent: "blaze" },
      ],
      specCard: {
        label: "spec // week",
        title: `Week of ${d.weekStart}`,
        rows: [
          { k: "Billable hours", v: hrs(d.week.billableHours) },
          { k: "Total hours", v: hrs(d.week.totalHours) },
          { k: "Utilization", v: pct(d.week.utilizationPct) },
        ],
      },
      burnTitle: "Budget burn by project",
    };
  }

  return {
    header: { eyebrow: "my week", title: "Build cool shit. Make it pay." },
    stats: [
      { label: "Logged this week", value: hrs(d.myWeek.total), accent: "cyan" },
      {
        label: "Billable share",
        value:
          d.myWeek.total > 0
            ? `${Math.round((d.myWeek.billable / d.myWeek.total) * 100)}%`
            : "—",
        accent: "acid",
      },
      { label: "Signals waiting", value: String(d.mySignals), accent: "cyan" },
      { label: "Streak", value: "—", accent: "alum" },
    ],
    specCard: {
      label: "spec // me",
      title: d.userName,
      rows: [
        { k: "Logged this week", v: hrs(d.myWeek.total) },
        { k: "Billable hours", v: hrs(d.myWeek.billable) },
        {
          k: "Target util",
          v: d.myTargetUtilization ? `${d.myTargetUtilization}%` : "—",
        },
      ],
    },
    burnTitle: "My projects",
  };
}

// --- Project burn -----------------------------------------------------------

export type BurnInput = {
  code: string;
  name: string;
  contractValue: number | null;
  pctFeeUsed: number | null;
  actualHours: number;
  budgetHours: number | null;
};

export type ProjectBurn = {
  basis: "fee" | "hours";
  rows: { code: string; name: string; pct: number; figure: string }[];
};

/**
 * How far along each project is, highest first.
 *
 * Owners and admins see the share of the fee consumed. Nobody else can: the
 * fee and the billed value are dollars, and the database does not give them
 * to any other role (migration 0022). They see the share of budgeted hours
 * logged instead, which is the same question in the unit they work in.
 */
export function projectBurn(role: string, projects: BurnInput[]): ProjectBurn {
  const byFee = canSeeMoney(role);
  const rows = projects
    .map((p) => {
      let pct: number | null = null;
      if (byFee) {
        pct = p.contractValue && p.contractValue > 0 ? p.pctFeeUsed : null;
      } else if (p.budgetHours && p.budgetHours > 0) {
        // Guarded divide: a zero or missing hour budget has no burn to show.
        pct = Math.round((p.actualHours / p.budgetHours) * 100);
      }
      return pct === null
        ? null
        : { code: p.code, name: p.name, pct, figure: `${pct}%` };
    })
    .filter((r): r is ProjectBurn["rows"][number] => r !== null)
    .sort((a, b) => b.pct - a.pct);
  return { basis: byFee ? "fee" : "hours", rows };
}

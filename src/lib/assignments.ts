// Plan-versus-actual math and the weekly export shape for the time tracker
// MVP. Pure functions: no database, no clock. The DB side lives in
// assignments-db.ts.
//
// The vocabulary: an assignment is the plan ("expected"), a time entry is what
// happened ("actual"). Both are normalized from hours to value at a bill rate,
// so a week can be read in dollars as well as hours.
import { csvDollars, toCsv } from "@/lib/reports";

/** Hours x rate in cents. Guards bad input so a typo never writes a negative
 *  or NaN value into a plan. */
export function expectedValueCents(
  hours: number,
  billRateCents: number,
): number {
  if (!Number.isFinite(hours) || !Number.isFinite(billRateCents)) return 0;
  if (hours <= 0 || billRateCents <= 0) return 0;
  return Math.round(hours * billRateCents);
}

export type PlanLine = {
  assignmentId: string;
  resourceId: string;
  projectId: string;
  phaseId: string;
  expectedHours: number;
  billRate: number; // cents, snapshotted on the assignment
};

export type ActualLine = {
  resourceId: string;
  projectId: string | null;
  phaseId: string | null;
  hours: number;
  billRate: number; // cents, as stored on the time entry
};

export type PlanVsActualLine = PlanLine & {
  expectedValue: number;
  actualHours: number;
  actualValue: number;
  /** actual - expected. Positive is over plan. */
  varianceHours: number;
  varianceValue: number;
};

const lineKey = (resourceId: string, projectId: string, phaseId: string) =>
  `${resourceId}|${projectId}|${phaseId}`;

// Floating-point hours (0.1 + 0.2) must not leak into a variance.
const round2 = (n: number) => Math.round(n * 100) / 100;

/** Match logged time to the plan by person + program + phase. Time that has no
 *  plan behind it (another program, a phase nobody assigned, indirect time) is
 *  totaled as `unplannedHours` and never folded into a planned line. */
export function planVsActual(
  plan: PlanLine[],
  actuals: ActualLine[],
): {
  lines: PlanVsActualLine[];
  unplannedHours: number;
  totalExpectedHours: number;
  totalActualHours: number;
  totalExpectedValue: number;
  totalActualValue: number;
} {
  const hoursByKey = new Map<string, number>();
  const valueByKey = new Map<string, number>();
  const planned = new Set(
    plan.map((p) => lineKey(p.resourceId, p.projectId, p.phaseId)),
  );
  let unplannedHours = 0;

  for (const a of actuals) {
    const key =
      a.projectId && a.phaseId
        ? lineKey(a.resourceId, a.projectId, a.phaseId)
        : null;
    if (!key || !planned.has(key)) {
      unplannedHours += a.hours;
      continue;
    }
    hoursByKey.set(key, (hoursByKey.get(key) ?? 0) + a.hours);
    valueByKey.set(
      key,
      (valueByKey.get(key) ?? 0) + expectedValueCents(a.hours, a.billRate),
    );
  }

  const lines = plan.map((p) => {
    const key = lineKey(p.resourceId, p.projectId, p.phaseId);
    const expectedValue = expectedValueCents(p.expectedHours, p.billRate);
    const actualHours = round2(hoursByKey.get(key) ?? 0);
    const actualValue = valueByKey.get(key) ?? 0;
    return {
      ...p,
      expectedValue,
      actualHours,
      actualValue,
      varianceHours: round2(actualHours - p.expectedHours),
      varianceValue: actualValue - expectedValue,
    };
  });

  return {
    lines,
    unplannedHours: round2(unplannedHours),
    totalExpectedHours: round2(lines.reduce((s, l) => s + l.expectedHours, 0)),
    totalActualHours: round2(lines.reduce((s, l) => s + l.actualHours, 0)),
    totalExpectedValue: lines.reduce((s, l) => s + l.expectedValue, 0),
    totalActualValue: lines.reduce((s, l) => s + l.actualValue, 0),
  };
}

/** Spread a week's planned hours across the given days in quarter hours, so
 *  the person starts from the plan and adjusts. The spread always sums to the
 *  plan (rounded to the quarter hour); earlier days take the remainder. This
 *  only proposes numbers on screen. Nothing is logged until the person saves. */
export function spreadPlannedHours(
  expectedHours: number,
  days: string[],
): Record<string, number> {
  const out: Record<string, number> = {};
  if (
    !Number.isFinite(expectedHours) ||
    expectedHours <= 0 ||
    days.length === 0
  ) {
    return out;
  }
  const quarters = Math.round(expectedHours * 4);
  const base = Math.floor(quarters / days.length);
  const extra = quarters % days.length;
  days.forEach((d, i) => {
    const q = base + (i < extra ? 1 : 0);
    if (q > 0) out[d] = q / 4;
  });
  return out;
}

// --- Weekly export -----------------------------------------------------------

/** One line of the weekly file. `actual` rows are time entries (one per person
 *  per day per charge). `expected` rows are assignments (one per person per
 *  program phase, dated the Monday of the week). Sum Hours by Row Type; never
 *  across the two. */
export type WeeklyRow = {
  rowType: "actual" | "expected";
  weekStart: string;
  weekEnd: string;
  person: string;
  date: string;
  programCode: string;
  programName: string;
  clientName: string;
  phaseName: string;
  chargeType: "project" | "indirect";
  hours: number;
  billable: boolean;
  billRate: number; // cents
  /** hours x bill rate, billable or not. */
  standardValue: number; // cents
  /** The value when billable, else 0. */
  billableValue: number; // cents
  /** The phase's hour budget from the SOW. An attribute of the phase, repeated
   *  on every row for that phase. Do not sum it. */
  phaseBudgetHours: number | null;
  status: string;
  note: string;
  basis: "Measured" | "Plan";
};

// The column contract the time-and-margin role reads. Changing a header here
// changes what that role sees: update docs/WEEKLY-TIME-EXPORT.md with it.
export const WEEKLY_TIME_HEADERS = [
  "Row Type",
  "Week Start",
  "Week Ending",
  "Person",
  "Date",
  "Program Code",
  "Program",
  "Client",
  "Phase",
  "Charge Type",
  "Hours",
  "Billable",
  "Bill Rate ($/hr)",
  "Standard Value ($)",
  "Billable Value ($)",
  "Phase Budget Hours",
  "Status",
  "Note",
  "Basis",
];

export function weeklyTimeCsv(rows: WeeklyRow[]): string {
  return toCsv(
    WEEKLY_TIME_HEADERS,
    rows.map((r) => [
      r.rowType,
      r.weekStart,
      r.weekEnd,
      r.person,
      r.date,
      r.programCode,
      r.programName,
      r.clientName,
      r.phaseName,
      r.chargeType,
      r.hours.toFixed(2),
      r.billable ? "Yes" : "No",
      csvDollars(r.billRate),
      csvDollars(r.standardValue),
      csvDollars(r.billableValue),
      r.phaseBudgetHours === null ? "" : r.phaseBudgetHours.toFixed(2),
      r.status,
      r.note,
      r.basis,
    ]),
  );
}

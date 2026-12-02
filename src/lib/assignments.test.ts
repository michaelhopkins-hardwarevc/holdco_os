import { describe, expect, it } from "vitest";
import {
  expectedValueCents,
  planVsActual,
  spreadPlannedHours,
  WEEKLY_TIME_HEADERS,
  weeklyTimeCsv,
  type WeeklyRow,
} from "@/lib/assignments";

describe("expectedValueCents", () => {
  it("normalizes hours to value at the snapshotted rate", () => {
    // 12 hours at $225.00/hr = $2,700.00
    expect(expectedValueCents(12, 22500)).toBe(270000);
  });
  it("rounds to the cent and never goes negative or NaN", () => {
    expect(expectedValueCents(0.25, 19999)).toBe(5000);
    expect(expectedValueCents(-3, 22500)).toBe(0);
    expect(expectedValueCents(Number.NaN, 22500)).toBe(0);
  });
});

describe("planVsActual", () => {
  const plan = [
    {
      assignmentId: "a1",
      resourceId: "r1",
      projectId: "p1",
      phaseId: "ph1",
      expectedHours: 12,
      billRate: 22500,
    },
    {
      assignmentId: "a2",
      resourceId: "r1",
      projectId: "p2",
      phaseId: "ph2",
      expectedHours: 8,
      billRate: 22500,
    },
  ];

  it("compares each planned line with the hours logged against it", () => {
    const out = planVsActual(plan, [
      {
        resourceId: "r1",
        projectId: "p1",
        phaseId: "ph1",
        hours: 6,
        billRate: 22500,
      },
      {
        resourceId: "r1",
        projectId: "p1",
        phaseId: "ph1",
        hours: 8.5,
        billRate: 22500,
      },
    ]);
    const a1 = out.lines.find((l) => l.assignmentId === "a1")!;
    expect(a1.actualHours).toBe(14.5);
    expect(a1.varianceHours).toBe(2.5); // over plan
    expect(a1.expectedValue).toBe(270000);
    expect(a1.actualValue).toBe(326250);
    expect(a1.varianceValue).toBe(56250);

    // Nothing logged yet reads as the full shortfall, not as missing.
    const a2 = out.lines.find((l) => l.assignmentId === "a2")!;
    expect(a2.actualHours).toBe(0);
    expect(a2.varianceHours).toBe(-8);
  });

  it("reports time with no plan behind it separately, never inside a line", () => {
    const out = planVsActual(plan, [
      {
        resourceId: "r1",
        projectId: "p9",
        phaseId: "ph9",
        hours: 3,
        billRate: 22500,
      },
      {
        resourceId: "r1",
        projectId: null,
        phaseId: null,
        hours: 2,
        billRate: 0,
      },
      // Same program phase, different person: not this plan's time.
      {
        resourceId: "r2",
        projectId: "p1",
        phaseId: "ph1",
        hours: 4,
        billRate: 20000,
      },
    ]);
    expect(out.unplannedHours).toBe(9);
    expect(out.lines.every((l) => l.actualHours === 0)).toBe(true);
  });

  it("totals tie out to the lines", () => {
    const out = planVsActual(plan, [
      {
        resourceId: "r1",
        projectId: "p1",
        phaseId: "ph1",
        hours: 10,
        billRate: 22500,
      },
      {
        resourceId: "r1",
        projectId: "p2",
        phaseId: "ph2",
        hours: 8,
        billRate: 22500,
      },
    ]);
    expect(out.totalExpectedHours).toBe(20);
    expect(out.totalActualHours).toBe(18);
    expect(out.totalExpectedValue).toBe(450000);
    expect(out.totalActualValue).toBe(405000);
  });
});

describe("spreadPlannedHours", () => {
  const weekdays = [
    "2026-11-30",
    "2026-12-01",
    "2026-12-02",
    "2026-12-03",
    "2026-12-04",
  ];

  it("spreads the plan across the days in quarter hours and sums exactly", () => {
    const out = spreadPlannedHours(12, weekdays);
    const total = Object.values(out).reduce((a, b) => a + b, 0);
    expect(total).toBe(12);
    for (const h of Object.values(out)) expect((h * 4) % 1).toBe(0);
    // 12h over 5 days = 48 quarter hours: three days of 2.5 and two of 2.25.
    expect(Object.values(out)).toEqual([2.5, 2.5, 2.5, 2.25, 2.25]);
  });

  it("leaves days empty when there is less plan than days", () => {
    const out = spreadPlannedHours(0.5, weekdays);
    expect(out).toEqual({ "2026-11-30": 0.25, "2026-12-01": 0.25 });
  });

  it("returns nothing for a zero plan or no days", () => {
    expect(spreadPlannedHours(0, weekdays)).toEqual({});
    expect(spreadPlannedHours(8, [])).toEqual({});
  });
});

describe("weeklyTimeCsv", () => {
  const base: WeeklyRow = {
    rowType: "actual",
    weekStart: "2026-11-30",
    weekEnd: "2026-12-06",
    person: "Ryan Hahn",
    date: "2026-12-01",
    programCode: "P-7001",
    programName: "MicroLumix, rolling retainer",
    clientName: "MicroLumix",
    phaseName: "DESIGN",
    chargeType: "project",
    hours: 6.5,
    billable: true,
    billRate: 22500,
    standardValue: 146250,
    billableValue: 146250,
    phaseBudgetHours: 120,
    status: "draft",
    note: "Housing concept review",
    basis: "Measured",
  };

  it("writes the contract header and one line per row", () => {
    const csv = weeklyTimeCsv([base]);
    const [header, line] = csv.split("\r\n");
    expect(header).toBe(WEEKLY_TIME_HEADERS.join(","));
    expect(line).toBe(
      'actual,2026-11-30,2026-12-06,Ryan Hahn,2026-12-01,P-7001,"MicroLumix, rolling retainer",MicroLumix,DESIGN,project,6.50,Yes,225.00,1462.50,1462.50,120.00,draft,Housing concept review,Measured',
    );
  });

  it("carries the six MVP inputs under plain names", () => {
    for (const h of [
      "Person",
      "Date",
      "Program Code",
      "Phase",
      "Hours",
      "Billable",
    ]) {
      expect(WEEKLY_TIME_HEADERS).toContain(h);
    }
  });

  it("leaves a missing phase budget blank rather than zero", () => {
    const csv = weeklyTimeCsv([{ ...base, phaseBudgetHours: null }]);
    expect(csv.split("\r\n")[1]).toContain(",1462.50,,draft,");
  });
});

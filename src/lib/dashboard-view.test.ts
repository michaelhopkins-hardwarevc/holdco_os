import { describe, expect, it } from "vitest";
import { type DashboardInput, dashboardView } from "@/lib/dashboard-view";

const base: Omit<DashboardInput, "role"> = {
  entityName: "Brooks Stevens",
  weekStart: "2026-11-30",
  userName: "Ryan Hahn",
  week: {
    wip: 1234500,
    billable: 900000,
    cost: 400000,
    margin: 500000,
    utilizationPct: 72,
    billableHours: 40,
    totalHours: 55,
  },
  pushedTotal: 250000,
  submittedWeeks: 2,
  missingTime: 1,
  myWeek: { total: 32, billable: 24 },
  mySignals: 3,
  myTargetUtilization: 80,
};

// Every piece of text the view puts on screen.
function allText(role: string): string {
  const v = dashboardView({ ...base, role });
  return [
    v.header.eyebrow,
    v.header.title,
    v.burnTitle,
    v.specCard.label,
    v.specCard.title,
    ...v.stats.flatMap((s) => [s.label, s.value]),
    ...v.specCard.rows.flatMap((r) => [r.k, r.v]),
  ].join(" | ");
}

describe("dashboardView", () => {
  it("shows no dollar amount and no rate to staff", () => {
    const text = allText("staff");
    expect(text).not.toContain("$");
    expect(text.toLowerCase()).not.toContain("rate");
    expect(text).toContain("32.00 h");
  });

  it("shows no dollar amount and no rate to a manager", () => {
    const text = allText("manager");
    expect(text).not.toContain("$");
    expect(text.toLowerCase()).not.toContain("rate");
    expect(text).toContain("40.00 h");
  });

  it("treats an unknown role like staff", () => {
    expect(allText("viewer")).not.toContain("$");
  });

  it("keeps the money view for owners and admins", () => {
    for (const role of ["owner", "admin"]) {
      const text = allText(role);
      expect(text).toContain("$12,345.00");
      // $9,000.00 billable over 40 billable hours.
      expect(text).toContain("$225.00/h");
    }
  });

  it("guards the effective rate against zero billable hours", () => {
    const v = dashboardView({
      ...base,
      role: "owner",
      week: { ...base.week, billableHours: 0 },
    });
    expect(v.stats.find((s) => s.label === "Effective rate")!.value).toBe("—");
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { type GridRow, TimesheetGrid } from "@/components/timesheet-grid";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@/lib/actions/timesheet", () => ({ saveTimesheet: vi.fn() }));

const days = ["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"];
const row: GridRow = {
  key: "project:p1:ph1",
  label: "MicroLumix - Retainer (P-6025) · DESIGN",
  chargeType: "project",
  projectId: "p1",
  phaseId: "ph1",
  indirectCodeId: null,
  hours: { "2026-11-30": 2 },
  billable: true,
};

function renderGrid(opts: { canOverride: boolean; showMoney: boolean; row?: GridRow }) {
  return render(
    <TimesheetGrid
      entityId="e1"
      resourceId="r1"
      weekStart={days[0]}
      days={days}
      dayLabels={days}
      editable
      canOverride={opts.canOverride}
      showMoney={opts.showMoney}
      resourceBillRate={opts.showMoney ? 22500 : undefined}
      resourceCostRate={opts.showMoney ? 9000 : undefined}
      initialRows={[opts.row ?? row]}
      projects={[{ id: "p1", label: "MicroLumix - Retainer (P-6025)" }]}
      phases={[{ id: "ph1", projectId: "p1", name: "DESIGN" }]}
      indirectCodes={[{ id: "i1", code: "PTO" }]}
    />,
  );
}

describe("TimesheetGrid money visibility", () => {
  it("shows staff the project name and no rate or dollar field", () => {
    const { container } = renderGrid({ canOverride: false, showMoney: false });
    expect(screen.getByText("MicroLumix - Retainer (P-6025) · DESIGN")).toBeTruthy();
    expect(container.textContent).not.toContain("$");
    expect(screen.queryByText(/Bill \$/)).toBeNull();
    expect(screen.queryByText(/Cost \$/)).toBeNull();
    expect(screen.queryByText("Billing")).toBeNull();
  });

  it("lets a manager set billable without showing rates", () => {
    const { container } = renderGrid({ canOverride: true, showMoney: false });
    expect(screen.getByText("Billable")).toBeTruthy();
    expect(container.textContent).not.toContain("$");
  });

  it("shows an owner or admin the bill and cost rates", () => {
    renderGrid({
      canOverride: true,
      showMoney: true,
      row: { ...row, billRate: 22500, costRate: 9000 },
    });
    expect(screen.getByText(/Bill \$/)).toBeTruthy();
    expect(screen.getByText(/Cost \$/)).toBeTruthy();
    expect(screen.getByDisplayValue("225.00")).toBeTruthy();
  });
});

import { describe, expect, it } from "vitest";
import { chargeLabel, projectLabel } from "@/lib/labels";

describe("projectLabel", () => {
  it("leads with the name people know and keeps the number after it", () => {
    expect(projectLabel({ code: "P-6025", name: "MicroLumix - Retainer" })).toBe(
      "MicroLumix - Retainer (P-6025)",
    );
  });
  it("falls back to whichever part exists", () => {
    expect(projectLabel({ code: "P-6025", name: null })).toBe("P-6025");
    expect(projectLabel({ code: null, name: "MicroLumix" })).toBe("MicroLumix");
    expect(projectLabel({ code: "", name: "  " })).toBe("Project");
  });
});

describe("chargeLabel", () => {
  it("adds the phase when there is one", () => {
    expect(
      chargeLabel({ code: "P-6025", name: "MicroLumix - Retainer" }, "DESIGN"),
    ).toBe("MicroLumix - Retainer (P-6025) · DESIGN");
  });
  it("leaves no dangling separator when the phase is missing", () => {
    expect(chargeLabel({ code: "P-6025", name: "MicroLumix" }, null)).toBe(
      "MicroLumix (P-6025)",
    );
    expect(chargeLabel({ code: "P-6025", name: "MicroLumix" }, "")).toBe(
      "MicroLumix (P-6025)",
    );
  });
});

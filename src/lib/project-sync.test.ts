import { describe, expect, it } from "vitest";
import {
  parseTrackingOption,
  planProjectSync,
  summarizeSync,
  UNASSIGNED_CLIENT,
  type SyncAction,
  type SyncInput,
} from "@/lib/project-sync";

const opt = (
  id: string,
  name: string,
  status: "active" | "archived" = "active",
) => ({ id, name, status });

const base = (over: Partial<SyncInput> = {}): SyncInput => ({
  options: [],
  projects: [],
  crosswalks: [],
  clients: [],
  ...over,
});

const only = <K extends SyncAction["kind"]>(plan: SyncAction[], kind: K) =>
  plan.filter((a) => a.kind === kind) as Extract<SyncAction, { kind: K }>[];

describe("parseTrackingOption", () => {
  it("splits the number, the name and the client", () => {
    expect(parseTrackingOption("P-6031 LeMans - Plow Platform")).toEqual({
      code: "P-6031",
      name: "LeMans - Plow Platform",
      clientHint: "LeMans",
    });
  });

  it("takes only the first dash as the client break", () => {
    expect(
      parseTrackingOption("P-6003 Michels - PN 007341 - Welding Cage"),
    ).toEqual({
      code: "P-6003",
      name: "Michels - PN 007341 - Welding Cage",
      clientHint: "Michels",
    });
  });

  it("keeps a lettered suffix on the number", () => {
    const p = parseTrackingOption(
      "P-5620-L Soliton Jet Development (BSI Launchpad)",
    );
    expect(p?.code).toBe("P-5620-L");
    expect(p?.clientHint).toBeNull();
  });

  it("gives no client when the name has no dash", () => {
    expect(parseTrackingOption("P-6002 Canoe Claw")).toEqual({
      code: "P-6002",
      name: "Canoe Claw",
      clientHint: null,
    });
  });

  it("does not read a hyphenated word as the client break", () => {
    const p = parseTrackingOption(
      "P-6024 Highline-Warren - 2026 Engineering Services",
    );
    expect(p?.clientHint).toBe("Highline-Warren");
  });

  it("accepts a bare number and rejects anything without one", () => {
    expect(parseTrackingOption(" P-6050 ")).toEqual({
      code: "P-6050",
      name: "P-6050",
      clientHint: null,
    });
    expect(parseTrackingOption("General overhead")).toBeNull();
    expect(parseTrackingOption("")).toBeNull();
  });
});

describe("planProjectSync", () => {
  it("renumbers and renames a project already linked by option name", () => {
    const plan = planProjectSync(
      base({
        options: [opt("o1", "P-6031 LeMans - Plow Platform")],
        projects: [
          {
            id: "p1",
            code: "P-6055",
            name: "Plow Platform",
            status: "active",
            clientId: "c1",
          },
        ],
        crosswalks: [
          {
            projectId: "p1",
            xeroTrackingOptionId: null,
            xeroTrackingOption: "P-6031 LeMans - Plow Platform",
          },
        ],
        clients: [{ id: "c1", name: "LeMans Corporation" }],
      }),
    );
    expect(plan).toEqual([
      {
        kind: "update",
        projectId: "p1",
        optionId: "o1",
        optionName: "P-6031 LeMans - Plow Platform",
        code: "P-6031",
        name: "LeMans - Plow Platform",
        from: { code: "P-6055", name: "Plow Platform" },
      },
    ]);
  });

  it("follows the option id through a rename in Xero", () => {
    const plan = planProjectSync(
      base({
        options: [opt("o1", "P-6031 LeMans - Plow Platform Phase 1")],
        projects: [
          {
            id: "p1",
            code: "P-6031",
            name: "LeMans - Plow Platform",
            status: "active",
            clientId: "c1",
          },
        ],
        crosswalks: [
          {
            projectId: "p1",
            xeroTrackingOptionId: "o1",
            xeroTrackingOption: "P-6031 LeMans - Plow Platform",
          },
        ],
      }),
    );
    const [u] = only(plan, "update");
    expect(u.name).toBe("LeMans - Plow Platform Phase 1");
    expect(u.code).toBe("P-6031");
  });

  it("reports nothing to do when the app already matches Xero", () => {
    const plan = planProjectSync(
      base({
        options: [opt("o1", "P-6031 LeMans - Plow Platform")],
        projects: [
          {
            id: "p1",
            code: "P-6031",
            name: "LeMans - Plow Platform",
            status: "active",
            clientId: "c1",
          },
        ],
        crosswalks: [
          {
            projectId: "p1",
            xeroTrackingOptionId: "o1",
            xeroTrackingOption: "P-6031 LeMans - Plow Platform",
          },
        ],
      }),
    );
    expect(plan.map((a) => a.kind)).toEqual(["ok"]);
    expect(summarizeSync(plan).writes).toBe(0);
  });

  it("links an unlinked project that already carries the Xero number", () => {
    const plan = planProjectSync(
      base({
        options: [opt("o1", "P-6040 SUM Hydration - Fountain")],
        projects: [
          {
            id: "p1",
            code: "p-6040",
            name: "Fountain",
            status: "active",
            clientId: "c1",
          },
        ],
      }),
    );
    const [u] = only(plan, "update");
    expect(u.projectId).toBe("p1");
    expect(u.code).toBe("P-6040");
    expect(only(plan, "create")).toHaveLength(0);
  });

  it("creates a project for an option the app does not have", () => {
    const plan = planProjectSync(
      base({
        options: [
          opt("o9", "P-6040 SUM Hydration - Fountain Commercialization"),
        ],
        clients: [{ id: "c7", name: "Sum Hydration" }],
      }),
    );
    expect(plan).toEqual([
      {
        kind: "create",
        optionId: "o9",
        optionName: "P-6040 SUM Hydration - Fountain Commercialization",
        code: "P-6040",
        name: "SUM Hydration - Fountain Commercialization",
        status: "active",
        client: { kind: "existing", clientId: "c7", name: "Sum Hydration" },
        addGeneralPhase: true,
      },
    ]);
  });

  it("proposes a new client, and treats hyphen and case as the same client", () => {
    const plan = planProjectSync(
      base({
        options: [
          opt("o1", "P-6001 Highline Warren - CY2025 Engineering"),
          opt("o2", "P-6024 Highline-Warren - 2026 Engineering Services"),
        ],
      }),
    );
    const creates = only(plan, "create");
    expect(creates.map((c) => c.client)).toEqual([
      { kind: "new", name: "Highline Warren" },
      { kind: "new", name: "Highline Warren" },
    ]);
  });

  it("parks a project with no readable client under Unassigned", () => {
    const plan = planProjectSync(
      base({ options: [opt("o1", "P-6002 Canoe Claw")] }),
    );
    expect(only(plan, "create")[0].client).toEqual({
      kind: "new",
      name: UNASSIGNED_CLIENT,
    });
  });

  it("closes new projects outside the active list and gives them no phase", () => {
    const plan = planProjectSync(
      base({
        options: [
          opt("o1", "P-5973 PetBliss Discovery"),
          opt("o2", "P-6041 Brown Dog Gadgets - BristleBot Brush Head"),
        ],
        activeCodes: new Set(["P-6041"]),
      }),
    );
    const creates = only(plan, "create");
    expect(creates.map((c) => [c.code, c.status, c.addGeneralPhase])).toEqual([
      ["P-5973", "closed", false],
      ["P-6041", "active", true],
    ]);
  });

  it("closes an open project whose option was archived in Xero", () => {
    const plan = planProjectSync(
      base({
        options: [opt("o1", "P-6031 LeMans - Plow Platform", "archived")],
        projects: [
          {
            id: "p1",
            code: "P-6031",
            name: "LeMans - Plow Platform",
            status: "active",
            clientId: "c1",
          },
        ],
        crosswalks: [
          {
            projectId: "p1",
            xeroTrackingOptionId: "o1",
            xeroTrackingOption: "P-6031 LeMans - Plow Platform",
          },
        ],
      }),
    );
    expect(plan.map((a) => a.kind)).toEqual(["close"]);
  });

  it("never creates a project from an archived option", () => {
    const plan = planProjectSync(
      base({ options: [opt("o1", "P-5900 Old Job", "archived")] }),
    );
    expect(plan).toEqual([]);
  });

  it("flags an option with no project number and writes nothing for it", () => {
    const plan = planProjectSync(
      base({ options: [opt("o1", "General overhead")] }),
    );
    expect(plan.map((a) => a.kind)).toEqual(["unparseable"]);
    expect(summarizeSync(plan).needsAttention).toBe(1);
  });

  it("flags two active options that share a number", () => {
    const plan = planProjectSync(
      base({
        options: [opt("o1", "P-6040 One"), opt("o2", "P-6040 Two")],
      }),
    );
    expect(plan.map((a) => a.kind)).toEqual([
      "duplicate-code",
      "duplicate-code",
    ]);
  });

  it("flags an app project that Xero does not have", () => {
    const plan = planProjectSync(
      base({
        projects: [
          {
            id: "p1",
            code: "P-9999",
            name: "Internal tooling",
            status: "active",
            clientId: "c1",
          },
        ],
      }),
    );
    expect(plan).toEqual([
      {
        kind: "not-in-xero",
        projectId: "p1",
        code: "P-9999",
        name: "Internal tooling",
      },
    ]);
  });

  it("stops a renumber onto a number another project keeps", () => {
    const plan = planProjectSync(
      base({
        options: [opt("o1", "P-6031 LeMans - Plow Platform")],
        projects: [
          {
            id: "p1",
            code: "P-6055",
            name: "Plow Platform",
            status: "active",
            clientId: "c1",
          },
          {
            id: "p2",
            code: "P-6031",
            name: "Something else",
            status: "active",
            clientId: "c1",
          },
        ],
        crosswalks: [
          {
            projectId: "p1",
            xeroTrackingOptionId: null,
            xeroTrackingOption: "P-6031 LeMans - Plow Platform",
          },
          {
            projectId: "p2",
            xeroTrackingOptionId: "gone",
            xeroTrackingOption: "P-6031 Something else",
          },
        ],
      }),
    );
    const taken = only(plan, "code-taken");
    expect(taken).toHaveLength(1);
    expect(taken[0].heldByProjectId).toBe("p2");
    expect(only(plan, "update")).toHaveLength(0);
  });

  it("allows two projects to swap numbers", () => {
    const plan = planProjectSync(
      base({
        options: [opt("o1", "P-2 Alpha"), opt("o2", "P-1 Beta")],
        projects: [
          {
            id: "p1",
            code: "P-1",
            name: "Alpha",
            status: "active",
            clientId: "c",
          },
          {
            id: "p2",
            code: "P-2",
            name: "Beta",
            status: "active",
            clientId: "c",
          },
        ],
        crosswalks: [
          {
            projectId: "p1",
            xeroTrackingOptionId: "o1",
            xeroTrackingOption: "x",
          },
          {
            projectId: "p2",
            xeroTrackingOptionId: "o2",
            xeroTrackingOption: "y",
          },
        ],
      }),
    );
    expect(only(plan, "update").map((u) => [u.projectId, u.code])).toEqual([
      ["p2", "P-1"],
      ["p1", "P-2"],
    ]);
    expect(only(plan, "code-taken")).toHaveLength(0);
  });

  it("orders the plan by project number", () => {
    const plan = planProjectSync(
      base({
        options: [opt("o2", "P-6041 B - Two"), opt("o1", "P-6040 A - One")],
      }),
    );
    expect(only(plan, "create").map((c) => c.code)).toEqual([
      "P-6040",
      "P-6041",
    ]);
  });
});

describe("summarizeSync", () => {
  it("counts writes and items that need a person", () => {
    const plan = planProjectSync(
      base({
        options: [
          opt("o1", "P-6040 A - One"),
          opt("o2", "No number"),
          opt("o3", "P-6031 LeMans - Plow Platform"),
        ],
        projects: [
          {
            id: "p1",
            code: "P-6055",
            name: "Plow Platform",
            status: "active",
            clientId: "c1",
          },
          {
            id: "p2",
            code: "P-9",
            name: "Orphan",
            status: "active",
            clientId: "c1",
          },
        ],
        crosswalks: [
          {
            projectId: "p1",
            xeroTrackingOptionId: null,
            xeroTrackingOption: "P-6031 LeMans - Plow Platform",
          },
        ],
      }),
    );
    const s = summarizeSync(plan);
    expect(s.create).toBe(1);
    expect(s.update).toBe(1);
    expect(s.writes).toBe(2);
    expect(s.needsAttention).toBe(2);
    expect(s.newClients).toEqual(["A"]);
  });
});

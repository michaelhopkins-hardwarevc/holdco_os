import { describe, expect, it } from "vitest";
import { assembleFetchers, pickWindow } from "@/lib/capture-sync";

describe("pickWindow", () => {
  it("spans `days` back from now, inclusive of margin", () => {
    const now = Date.parse("2026-08-09T12:00:00Z");
    const w = pickWindow(now, 2);
    expect(w.endISO).toBe("2026-08-09T12:00:00.000Z");
    expect(w.startISO).toBe("2026-08-07T12:00:00.000Z");
  });
});

const WINDOW = {
  startISO: "2026-08-07T00:00:00Z",
  endISO: "2026-08-09T00:00:00Z",
};
const base = {
  window: WINDOW,
  mondayMemberUserIds: [] as string[],
  outlook: [] as { entraId: string; getToken: () => Promise<string> }[],
  internalDomains: ["brooksstevens.com"],
};

describe("assembleFetchers", () => {
  it("includes Monday only with a token AND at least one member user id", () => {
    expect(
      assembleFetchers({ ...base, mondayToken: "t", mondayMemberUserIds: [] }),
    ).toHaveLength(0);
    expect(
      assembleFetchers({
        ...base,
        mondayToken: null,
        mondayMemberUserIds: ["u1"],
      }),
    ).toHaveLength(0);
    const f = assembleFetchers({
      ...base,
      mondayToken: "t",
      mondayMemberUserIds: ["u1"],
    });
    expect(f.map((x) => x.label)).toEqual(["monday"]);
  });

  it("includes Miro only with a token AND at least one member user id", () => {
    expect(
      assembleFetchers({ ...base, miroToken: "t", miroMemberUserIds: [] }),
    ).toHaveLength(0);
    expect(
      assembleFetchers({ ...base, miroToken: null, miroMemberUserIds: ["u1"] }),
    ).toHaveLength(0);
    expect(
      assembleFetchers({
        ...base,
        miroToken: "t",
        miroMemberUserIds: ["u1"],
      }).map((x) => x.label),
    ).toEqual(["miro"]);
  });

  it("includes HubSpot only with a token", () => {
    expect(assembleFetchers({ ...base, hubspotToken: null })).toHaveLength(0);
    expect(
      assembleFetchers({ ...base, hubspotToken: "k" }).map((x) => x.label),
    ).toEqual(["hubspot"]);
  });

  it("adds mail + calendar fetchers per connected mailbox", () => {
    const f = assembleFetchers({
      ...base,
      outlook: [
        { entraId: "entra-a", getToken: async () => "ta" },
        { entraId: "entra-b", getToken: async () => "tb" },
      ],
    });
    expect(f.map((x) => x.label)).toEqual([
      "outlook-mail:entra-a",
      "outlook-calendar:entra-a",
      "outlook-mail:entra-b",
      "outlook-calendar:entra-b",
    ]);
  });

  it("combines all configured sources", () => {
    const f = assembleFetchers({
      ...base,
      mondayToken: "t",
      mondayMemberUserIds: ["u1", "u2"],
      hubspotToken: "k",
      outlook: [{ entraId: "entra-a", getToken: async () => "ta" }],
    });
    expect(f.map((x) => x.label)).toEqual([
      "monday",
      "hubspot",
      "outlook-mail:entra-a",
      "outlook-calendar:entra-a",
    ]);
  });
});

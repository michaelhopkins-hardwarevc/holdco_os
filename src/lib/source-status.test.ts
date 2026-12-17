import { describe, expect, it } from "vitest";
import { assembleFetchers } from "@/lib/capture-sync";
import { sourceStatus } from "@/lib/source-status";

const person = (sourceSystem: string) => ({ sourceSystem });

describe("sourceStatus", () => {
  it("says no people are matched when a source that needs them has none", () => {
    for (const key of ["miro", "monday"]) {
      expect(
        sourceStatus({ key, configured: true, envVar: "X" }, []),
      ).toEqual({ label: "connected, no people matched", healthy: false });
    }
  });

  it("does not count people matched in another source", () => {
    expect(
      sourceStatus({ key: "miro", configured: true, envVar: "X" }, [
        person("monday"),
        person("hubspot"),
      ]).label,
    ).toBe("connected, no people matched");
  });

  it("says connected once one person is matched", () => {
    expect(
      sourceStatus({ key: "miro", configured: true, envVar: "X" }, [
        person("miro"),
      ]),
    ).toEqual({ label: "connected", healthy: true });
  });

  it("leaves HubSpot and Microsoft 365 connected without matched people", () => {
    for (const key of ["hubspot", "microsoft"]) {
      expect(
        sourceStatus({ key, configured: true, envVar: null }, []),
      ).toEqual({ label: "connected", healthy: true });
    }
  });

  it("asks for the key first when it is missing, matched people or not", () => {
    expect(
      sourceStatus(
        { key: "miro", configured: false, envVar: "MIRO_API_TOKEN" },
        [person("miro")],
      ),
    ).toEqual({ label: "set MIRO_API_TOKEN", healthy: false });
    expect(
      sourceStatus({ key: "microsoft", configured: false, envVar: null }, []),
    ).toEqual({ label: "not connected", healthy: false });
  });

  // The point of the label: it must agree with what a sync really reads.
  it("is healthy exactly when the sync reads the source", () => {
    const window = {
      startISO: "2026-12-01T00:00:00Z",
      endISO: "2026-12-03T00:00:00Z",
    };
    for (const ids of [[], ["u1"]]) {
      const read = assembleFetchers({
        window,
        mondayToken: "t",
        mondayMemberUserIds: ids,
        hubspotToken: "t",
        miroToken: "t",
        miroMemberUserIds: ids,
        outlook: [],
        internalDomains: [],
      }).map((f) => f.label);
      for (const key of ["monday", "hubspot", "miro"]) {
        const people = ids.map(() => person(key));
        expect(
          sourceStatus({ key, configured: true, envVar: "X" }, people).healthy,
        ).toBe(read.includes(key));
      }
    }
  });
});

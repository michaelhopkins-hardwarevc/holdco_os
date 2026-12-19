import { describe, expect, it } from "vitest";
import {
  describeSourceRef,
  learnsOnAcceptance,
  parseSourceRef,
  sourceRefOf,
} from "@/lib/source-ref";

describe("sourceRefOf", () => {
  it("prefers the strongest hint: board, then deal, then folder, then domain", () => {
    expect(sourceRefOf({ mondayBoardId: "1", hubspotDealId: "2" })).toBe("monday_board:1");
    expect(sourceRefOf({ hubspotDealId: "2", senderDomain: "acme.com" })).toBe("hubspot_deal:2");
    expect(sourceRefOf({ sharepointFolder: "/Clients/Acme/" })).toBe("sharepoint:/clients/acme");
    expect(sourceRefOf({ senderDomain: "@Acme.COM" })).toBe("email_domain:acme.com");
    expect(sourceRefOf({})).toBeNull();
  });
});

describe("Miro board refs", () => {
  it("names a Miro board, round-trips it and describes it", () => {
    expect(sourceRefOf({ miroBoardId: "uXjVPL2jGxE=" })).toBe("miro_board:uXjVPL2jGxE=");
    // A Miro board ranks after the Monday board and the HubSpot deal.
    expect(sourceRefOf({ hubspotDealId: "2", miroBoardId: "b" })).toBe("hubspot_deal:2");
    expect(sourceRefOf({ miroBoardId: "b", senderDomain: "acme.com" })).toBe("miro_board:b");
    expect(parseSourceRef("miro_board:uXjVPL2jGxE=")).toEqual({
      kind: "miro_board",
      value: "uXjVPL2jGxE=",
    });
    expect(describeSourceRef("miro_board:uXjVPL2jGxE=")).toBe("Miro board uXjVPL2jGxE=");
  });
  it("uses the board's name when it is known", () => {
    expect(
      describeSourceRef("miro_board:uXjVPL2jGxE=", { "miro_board:uXjVPL2jGxE=": "MicroLumix" }),
    ).toBe('Miro board "MicroLumix"');
  });
  it("does not learn a Miro board from one confirmed timesheet line", () => {
    // One board can hold many projects (a sprint board). A person confirming
    // one block must not bind the whole board to that project for everyone.
    expect(learnsOnAcceptance("miro_board:b")).toBe(false);
    expect(learnsOnAcceptance("monday_board:1")).toBe(true);
    expect(learnsOnAcceptance("email_domain:acme.com")).toBe(true);
  });
});

describe("parseSourceRef / describeSourceRef", () => {
  it("round-trips a ref and rejects junk", () => {
    expect(parseSourceRef("monday_board:123")).toEqual({ kind: "monday_board", value: "123" });
    expect(parseSourceRef("email_domain:acme.com")).toEqual({ kind: "email_domain", value: "acme.com" });
    expect(parseSourceRef("nonsense:1")).toBeNull();
    expect(parseSourceRef("monday_board:")).toBeNull();
  });
  it("describes a ref in plain words", () => {
    expect(describeSourceRef("hubspot_deal:9")).toBe("HubSpot deal 9");
    expect(describeSourceRef("email_domain:acme.com")).toBe("email to acme.com");
  });
});

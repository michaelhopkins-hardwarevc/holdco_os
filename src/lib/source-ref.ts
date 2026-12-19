import { normalizeDomain, normalizeFolder } from "@/lib/crosswalk-map";

// A source ref is one token naming the strongest external hint an activity
// event carried: "monday_board:123", "hubspot_deal:456", "miro_board:uXj...",
// "sharepoint:/x/y", "email_domain:acme.com". Draft rolls the distinct refs of a block into the
// signal's learn hints; a confirm-time correction turns a ref into a crosswalk
// row so the same pattern resolves by itself next time. Pure and testable.

export type SourceRefKind =
  | "monday_board"
  | "hubspot_deal"
  | "miro_board"
  | "sharepoint"
  | "email_domain";

export type SourceRef = { kind: SourceRefKind; value: string };

const KINDS: SourceRefKind[] = [
  "monday_board",
  "hubspot_deal",
  "miro_board",
  "sharepoint",
  "email_domain",
];

/** The strongest hint on an event, as a token. Null when it carried none. */
export function sourceRefOf(h: {
  mondayBoardId?: string | null;
  hubspotDealId?: string | null;
  miroBoardId?: string | null;
  sharepointFolder?: string | null;
  senderDomain?: string | null;
}): string | null {
  if (h.mondayBoardId) return `monday_board:${h.mondayBoardId}`;
  if (h.hubspotDealId) return `hubspot_deal:${h.hubspotDealId}`;
  if (h.miroBoardId) return `miro_board:${h.miroBoardId}`;
  if (h.sharepointFolder) return `sharepoint:${normalizeFolder(h.sharepointFolder)}`;
  if (h.senderDomain) return `email_domain:${normalizeDomain(h.senderDomain)}`;
  return null;
}

export function parseSourceRef(ref: string): SourceRef | null {
  const i = ref.indexOf(":");
  if (i <= 0) return null;
  const kind = ref.slice(0, i) as SourceRefKind;
  const value = ref.slice(i + 1);
  if (!KINDS.includes(kind) || !value) return null;
  return { kind, value };
}

/**
 * Whether a person confirming one timesheet block should teach the app that
 * this source always means that charge. True for a Monday board, a deal, a
 * folder or a domain. False for a Miro board: one board often holds several
 * projects (a sprint board), and one person's confirmation would bind the
 * whole board for everyone. A manager maps a Miro board on purpose instead,
 * in the Queue or on Crosswalks.
 */
export function learnsOnAcceptance(ref: string): boolean {
  return parseSourceRef(ref)?.kind !== "miro_board";
}

/**
 * Plain-language label for a ref, for the queue and the evidence line.
 * `names` maps a ref to the name people know it by (a Miro board's title),
 * for screens that have looked the names up.
 */
export function describeSourceRef(
  ref: string,
  names?: Record<string, string>,
): string {
  const p = parseSourceRef(ref);
  if (!p) return ref;
  switch (p.kind) {
    case "miro_board":
      return names?.[ref]
        ? `Miro board "${names[ref]}"`
        : `Miro board ${p.value}`;
    case "monday_board":
      return `Monday board ${p.value}`;
    case "hubspot_deal":
      return `HubSpot deal ${p.value}`;
    case "sharepoint":
      return `SharePoint ${p.value}`;
    case "email_domain":
      return `email to ${p.value}`;
  }
}

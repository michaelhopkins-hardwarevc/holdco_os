// What the Sources table on Connections says about one source.

// These read only our own people's activity, so a sync skips them until at
// least one person is matched in Crosswalks. Keep in step with
// assembleFetchers in capture-sync.ts; source-status.test.ts checks it.
const NEEDS_MATCHED_PEOPLE = new Set(["monday", "miro"]);

export type SourceStatus = { label: string; healthy: boolean };

export function sourceStatus(
  source: { key: string; configured: boolean; envVar: string | null },
  matchedPeople: { sourceSystem: string }[],
): SourceStatus {
  if (!source.configured) {
    return {
      label: source.envVar ? `set ${source.envVar}` : "not connected",
      healthy: false,
    };
  }
  if (
    NEEDS_MATCHED_PEOPLE.has(source.key) &&
    !matchedPeople.some((p) => p.sourceSystem === source.key)
  ) {
    return { label: "connected, no people matched", healthy: false };
  }
  return { label: "connected", healthy: true };
}

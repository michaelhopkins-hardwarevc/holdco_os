// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";

// The rule: only owners and admins see rates or dollars. Any screen file that
// formats money must also ask the gate. This scan fails when someone adds a
// page that shows money and forgets to.

const ROOTS = ["src/app", "src/components"];
const SHOWS_MONEY = /\b(formatCents|centsToDollars)\b/;
const ASKS_GATE = /\b(canSeeMoney|requireMoneyAccess|showMoney)\b/;

// Screens gated another way. Each needs a reason.
const GATED_ELSEWHERE: Record<string, RegExp> = {
  // Admin-only page: notFound() for anyone outside ADMIN_ROLES.
  "src/app/(app)/resources/[resourceId]/page.tsx":
    /if \(!ADMIN_ROLES\.includes\(active\.role\)\) notFound\(\)/,
};

function tsxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = join(dir, e.name);
    if (e.isDirectory()) return tsxFiles(full);
    return e.name.endsWith(".tsx") && !e.name.includes(".test.") ? [full] : [];
  });
}

describe("money gate", () => {
  const files = ROOTS.flatMap(tsxFiles).map((f) => ({
    path: relative(process.cwd(), f).split(sep).join("/"),
    text: readFileSync(f, "utf8"),
  }));

  it("finds the screens to check", () => {
    expect(files.length).toBeGreaterThan(20);
    expect(files.some((f) => SHOWS_MONEY.test(f.text))).toBe(true);
  });

  it("every screen that formats money asks who may see it", () => {
    const ungated = files
      .filter((f) => SHOWS_MONEY.test(f.text))
      .filter((f) => {
        const other = GATED_ELSEWHERE[f.path];
        return !(ASKS_GATE.test(f.text) || (other && other.test(f.text)));
      })
      .map((f) => f.path);
    expect(ungated).toEqual([]);
  });
});

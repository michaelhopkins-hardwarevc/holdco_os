// Who may see what. Pure and safe to import from client components.
//
// The money rule (December 2026): only owners and admins see rates or dollar
// amounts. Everyone else works in hours. Every page, export and action that
// shows or accepts money asks canSeeMoney, so the rule lives in one place.

type RoleLike = string | null | undefined;

export const MONEY_ROLE_NAMES = ["owner", "admin"] as const;
export const MANAGER_ROLE_NAMES = ["owner", "admin", "manager"] as const;

export function canSeeMoney(role: RoleLike): boolean {
  return (MONEY_ROLE_NAMES as readonly string[]).includes(role ?? "");
}

export function isManagerRole(role: RoleLike): boolean {
  return (MANAGER_ROLE_NAMES as readonly string[]).includes(role ?? "");
}

type Audience = "everyone" | "manager" | "money";

// Pages that are not for everyone. A page missing from this list is open to
// any member. Each page still guards itself; this only decides what the
// sidebar and the command palette offer.
const NAV_AUDIENCE: Record<string, Audience> = {
  "/approvals": "manager",
  "/queue": "manager",
  "/crosswalks": "manager",
  "/import": "money",
  "/invoices": "money",
  "/expenses": "money",
};

export function canOpenNav(href: string, role: RoleLike): boolean {
  const audience = NAV_AUDIENCE[href] ?? "everyone";
  if (audience === "money") return canSeeMoney(role);
  if (audience === "manager") return isManagerRole(role);
  return true;
}

// CSV exports whose columns include a rate or a dollar amount.
const MONEY_EXPORTS = new Set([
  "projects",
  "resources",
  "expenses",
  "invoices",
  "time-entries",
  "weekly-time",
]);

export function canExport(type: string, role: RoleLike): boolean {
  return MONEY_EXPORTS.has(type) ? canSeeMoney(role) : true;
}

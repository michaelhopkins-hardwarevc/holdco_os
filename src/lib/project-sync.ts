// Xero is the master list of projects. This module decides what the app's
// project table has to change to match the options on Xero's "Project"
// tracking category. It is pure: no database, no network. The DB side lives in
// project-sync-db.ts and the Xero read in integrations/xero.ts, so the preview
// screen, the apply step and the backfill script all run this same code.
//
// What Xero owns: the project number and name (both come from the option name,
// "P-6031 LeMans - Plow Platform") and whether the project still exists.
// What the app owns: client, type, status while the option is live, contract
// value, phases and budgets. A sync never touches those on an existing project.
import type { TrackingOption } from "@/lib/integrations/accounting";

export type ParsedOption = {
  /** The project number, upper-cased: "P-6031", "P-5620-L". */
  code: string;
  /** Everything after the number. The app's project name. */
  name: string;
  /** The text before the first " - ", when there is one. */
  clientHint: string | null;
};

/** The client a project lands under when its Xero name names none. A person
 *  moves it to the right client on the project page. */
export const UNASSIGNED_CLIENT = "Unassigned";

const OPTION = /^\s*(P-\d+(?:-[A-Za-z0-9]+)?)(?:\s+(.+?))?\s*$/;

/** Read "P-6031 LeMans - Plow Platform" into its parts. Null when the option
 *  carries no project number, which the sync reports and never guesses at. */
export function parseTrackingOption(optionName: string): ParsedOption | null {
  const m = OPTION.exec(optionName);
  if (!m) return null;
  const code = m[1].toUpperCase();
  const name = m[2] ?? code;
  // " - " with spaces is the client break. A bare hyphen is part of a word
  // ("Highline-Warren", "Pro-sumer").
  const cut = name.indexOf(" - ");
  const hint = cut > 0 ? name.slice(0, cut).trim() : "";
  return { code, name, clientHint: hint || null };
}

const norm = (s: string) => s.trim().toLowerCase();
/** Client names compare loosely: case, hyphens and spacing do not make a
 *  second client ("Highline-Warren" is "Highline Warren"). */
export const clientKey = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export type SyncProject = {
  id: string;
  code: string;
  name: string;
  status: "prospect" | "active" | "on_hold" | "closed";
  clientId: string;
};

export type SyncCrosswalk = {
  projectId: string;
  xeroTrackingOptionId: string | null;
  xeroTrackingOption: string | null;
};

export type SyncClient = { id: string; name: string };

export type ClientChoice =
  | { kind: "existing"; clientId: string; name: string }
  | { kind: "new"; name: string };

export type SyncAction =
  /** Xero has a project the app does not. */
  | {
      kind: "create";
      optionId: string;
      optionName: string;
      code: string;
      name: string;
      status: "active" | "closed";
      client: ClientChoice;
      addGeneralPhase: boolean;
    }
  /** The app project exists but its number, name or link differs from Xero. */
  | {
      kind: "update";
      projectId: string;
      optionId: string;
      optionName: string;
      code: string;
      name: string;
      from: { code: string; name: string };
    }
  /** The option was archived in Xero and the app project is still open. */
  | {
      kind: "close";
      projectId: string;
      optionId: string;
      optionName: string;
      code: string;
      name: string;
    }
  /** Already matches. */
  | {
      kind: "ok";
      projectId: string;
      optionId: string;
      code: string;
      name: string;
    }
  /** The option has no project number. Skipped. */
  | { kind: "unparseable"; optionId: string; optionName: string }
  /** Two live options carry the same number. Both skipped. */
  | {
      kind: "duplicate-code";
      optionId: string;
      optionName: string;
      code: string;
    }
  /** The number is held by another project that is keeping it. Skipped. */
  | {
      kind: "code-taken";
      optionId: string;
      optionName: string;
      code: string;
      heldByProjectId: string;
    }
  /** An app project with no option in Xero. Left alone. */
  | { kind: "not-in-xero"; projectId: string; code: string; name: string };

export type SyncInput = {
  /** Every option on the tracking category, archived ones included. */
  options: TrackingOption[];
  /** Live (not removed) app projects for the entity. */
  projects: SyncProject[];
  crosswalks: SyncCrosswalk[];
  /** Live clients for the entity. */
  clients: SyncClient[];
  /**
   * Which newly created projects arrive active. Null or omitted: all of them,
   * which is right for day-to-day use, where a new option in Xero is new work.
   * The one-time backfill passes the short list of current jobs, so two years
   * of finished work does not flood the timesheet.
   */
  activeCodes?: Set<string> | null;
};

export function planProjectSync(input: SyncInput): SyncAction[] {
  const { options, projects, crosswalks, clients } = input;
  const activeCodes = input.activeCodes ?? null;
  const actions: SyncAction[] = [];

  // --- Read the options -----------------------------------------------------
  type Parsed = { opt: TrackingOption; parsed: ParsedOption };
  const parsed: Parsed[] = [];
  for (const opt of options) {
    const p = parseTrackingOption(opt.name);
    if (p) parsed.push({ opt, parsed: p });
    else if (opt.status === "active") {
      actions.push({
        kind: "unparseable",
        optionId: opt.id,
        optionName: opt.name,
      });
    }
  }

  // Two live options with one number cannot both be a project.
  const liveCount = new Map<string, number>();
  for (const { opt, parsed: p } of parsed) {
    if (opt.status !== "active") continue;
    liveCount.set(p.code, (liveCount.get(p.code) ?? 0) + 1);
  }
  const usable: Parsed[] = [];
  for (const row of parsed) {
    if (
      row.opt.status === "active" &&
      (liveCount.get(row.parsed.code) ?? 0) > 1
    ) {
      actions.push({
        kind: "duplicate-code",
        optionId: row.opt.id,
        optionName: row.opt.name,
        code: row.parsed.code,
      });
    } else usable.push(row);
  }

  // --- Match options to projects --------------------------------------------
  // Strongest first: the stored option id survives a rename in Xero; the
  // stored option name is how projects were linked before ids were kept; the
  // number itself is the last resort.
  const xwByProject = new Map(crosswalks.map((x) => [x.projectId, x]));
  const projectById = new Map(projects.map((p) => [p.id, p]));
  const matchOf = new Map<string, string>(); // option id -> project id
  const taken = new Set<string>(); // project ids already matched

  const claim = (optionId: string, projectId: string | undefined) => {
    if (!projectId || taken.has(projectId) || matchOf.has(optionId)) return;
    if (!projectById.has(projectId)) return;
    matchOf.set(optionId, projectId);
    taken.add(projectId);
  };

  for (const { opt } of usable) {
    claim(
      opt.id,
      crosswalks.find((x) => x.xeroTrackingOptionId === opt.id)?.projectId,
    );
  }
  for (const { opt } of usable) {
    claim(
      opt.id,
      crosswalks.find(
        (x) =>
          !x.xeroTrackingOptionId &&
          x.xeroTrackingOption &&
          norm(x.xeroTrackingOption) === norm(opt.name),
      )?.projectId,
    );
  }
  for (const { opt, parsed: p } of usable) {
    claim(
      opt.id,
      projects.find(
        (pr) =>
          norm(pr.code) === norm(p.code) &&
          // A project linked to some other option id is that option's.
          !xwByProject.get(pr.id)?.xeroTrackingOptionId,
      )?.id,
    );
  }

  // --- Decide ---------------------------------------------------------------
  const clientByKey = new Map(clients.map((c) => [clientKey(c.name), c]));
  const newClientName = new Map<string, string>(); // key -> first spelling

  const chooseClient = (hint: string | null): ClientChoice => {
    const want = hint ?? UNASSIGNED_CLIENT;
    const key = clientKey(want);
    const existing = clientByKey.get(key);
    if (existing) {
      return { kind: "existing", clientId: existing.id, name: existing.name };
    }
    if (!newClientName.has(key)) newClientName.set(key, want);
    return { kind: "new", name: newClientName.get(key)! };
  };

  type Pending = Extract<SyncAction, { kind: "update" | "create" }>;
  const pending: Pending[] = [];

  // Number order, so the first spelling of a new client is a stable choice.
  const ordered = [...usable].sort((a, b) =>
    a.parsed.code.localeCompare(b.parsed.code),
  );

  for (const { opt, parsed: p } of ordered) {
    const projectId = matchOf.get(opt.id);
    const proj = projectId ? projectById.get(projectId) : undefined;

    if (opt.status !== "active") {
      // Archived in Xero: close the app project if it is still open. An
      // archived option never creates a project.
      if (proj && proj.status !== "closed") {
        actions.push({
          kind: "close",
          projectId: proj.id,
          optionId: opt.id,
          optionName: opt.name,
          code: proj.code,
          name: proj.name,
        });
      }
      continue;
    }

    if (proj) {
      const xw = xwByProject.get(proj.id);
      const same =
        proj.code === p.code &&
        proj.name === p.name &&
        xw?.xeroTrackingOptionId === opt.id &&
        xw?.xeroTrackingOption === opt.name;
      if (same) {
        actions.push({
          kind: "ok",
          projectId: proj.id,
          optionId: opt.id,
          code: p.code,
          name: p.name,
        });
      } else {
        pending.push({
          kind: "update",
          projectId: proj.id,
          optionId: opt.id,
          optionName: opt.name,
          code: p.code,
          name: p.name,
          from: { code: proj.code, name: proj.name },
        });
      }
      continue;
    }

    const status =
      activeCodes === null || activeCodes.has(p.code) ? "active" : "closed";
    pending.push({
      kind: "create",
      optionId: opt.id,
      optionName: opt.name,
      code: p.code,
      name: p.name,
      status,
      client: chooseClient(p.clientHint),
      addGeneralPhase: status === "active",
    });
  }

  // --- Number collisions ----------------------------------------------------
  // A number is free when its current holder is itself moving to another
  // number in this plan (the apply step renumbers through placeholders, so a
  // swap is safe). Otherwise the holder keeps it and this option is reported.
  const finalCode = new Map<string, string>(); // project id -> code after sync
  for (const pr of projects) finalCode.set(pr.id, norm(pr.code));
  for (const a of pending) {
    if (a.kind === "update") finalCode.set(a.projectId, norm(a.code));
  }
  for (const a of pending) {
    const self = a.kind === "update" ? a.projectId : null;
    const holder = projects.find(
      (pr) => pr.id !== self && finalCode.get(pr.id) === norm(a.code),
    );
    if (holder) {
      actions.push({
        kind: "code-taken",
        optionId: a.optionId,
        optionName: a.optionName,
        code: a.code,
        heldByProjectId: holder.id,
      });
    } else actions.push(a);
  }

  // --- App projects Xero does not know --------------------------------------
  for (const pr of projects) {
    if (!taken.has(pr.id)) {
      actions.push({
        kind: "not-in-xero",
        projectId: pr.id,
        code: pr.code,
        name: pr.name,
      });
    }
  }

  // Stable order, so the preview and the apply step read the same.
  const key = (a: SyncAction) => ("code" in a ? a.code : `~${a.optionName}`);
  return actions.sort(
    (a, b) => key(a).localeCompare(key(b)) || a.kind.localeCompare(b.kind),
  );
}

export type SyncSummary = Record<SyncAction["kind"], number> & {
  /** Projects that would be created, changed or closed. */
  writes: number;
  /** Rows a person has to look at. Nothing is written for these. */
  needsAttention: number;
  /** Clients that would be created, in the spelling that will be used. */
  newClients: string[];
  /** Projects that would be created active. */
  createActive: number;
};

export function summarizeSync(plan: SyncAction[]): SyncSummary {
  const s: SyncSummary = {
    create: 0,
    update: 0,
    close: 0,
    ok: 0,
    unparseable: 0,
    "duplicate-code": 0,
    "code-taken": 0,
    "not-in-xero": 0,
    writes: 0,
    needsAttention: 0,
    newClients: [],
    createActive: 0,
  };
  const names = new Set<string>();
  for (const a of plan) {
    s[a.kind] += 1;
    if (a.kind === "create") {
      if (a.status === "active") s.createActive += 1;
      if (a.client.kind === "new") names.add(a.client.name);
    }
  }
  s.writes = s.create + s.update + s.close;
  s.needsAttention =
    s.unparseable + s["duplicate-code"] + s["code-taken"] + s["not-in-xero"];
  s.newClients = [...names].sort((a, b) => a.localeCompare(b));
  return s;
}

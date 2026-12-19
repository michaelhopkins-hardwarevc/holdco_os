import type { CaptureSource, RawActivity } from "./capture";

// Miro capture. Ryan Hahn manages work on Miro boards, so an edit on a board
// is evidence of work on that board's project.
//
// What Miro's API gives, and what it does not (checked December 3, 2026):
//   - Every item on a board carries who created it and when, and who LAST
//     changed it and when. Earlier changes to the same item are gone.
//   - There is no "changed since" filter and no newest-first order, so a
//     board edited inside the window is read whole, oldest item first, 50
//     items a request. Brooks Stevens' project boards hold 4,000 to 7,000
//     items, which is about 90 seconds a board.
//   - Full edit history exists only on Miro's Enterprise plan.
// So the signal is coarse on purpose: the minutes in which one of our people
// touched a board. Draft turns the first-to-last span of those minutes into
// proposed hours, which the person confirms.
//
// The contract ("What is not tracked"): only the board, its name, the person
// and the time are kept. Nothing written or drawn on a board is ever read into
// the app's records.

const API = "https://api.miro.com/v2";
const PAGE_SIZE = 50;
// Recent boards read in one sync, and how many at once.
const MAX_BOARDS = 30;
const BOARD_CONCURRENCY = 4;
// A page costs about 0.7 seconds, so a 6,600-item board takes about 90
// seconds. Boards are read side by side, so this budget covers the largest
// one with room to spare. Past it, no more pages are requested: what was read
// still counts, and the caller is told the board was read in part (the items
// missed are the newest ones, so a partial read is worth knowing about).
const DEFAULT_BUDGET_MS = 150_000;

type FetchImpl = (input: string | URL, init?: RequestInit) => Promise<Response>;

type MiroUserRef = { id?: string | number; name?: string } | null | undefined;

type MiroBoard = {
  id: string;
  name?: string;
  modifiedAt?: string;
  createdBy?: MiroUserRef;
  modifiedBy?: MiroUserRef;
  owner?: MiroUserRef;
  lastOpenedBy?: MiroUserRef;
};

// Only these fields of an item are ever looked at.
type MiroItem = {
  createdAt?: string;
  createdBy?: MiroUserRef;
  modifiedAt?: string;
  modifiedBy?: MiroUserRef;
};

/** One touch of a board by one person. Carries no board content. */
export type MiroEdit = {
  boardId: string;
  boardName: string;
  userId: string;
  at: string; // ISO 8601
  created: boolean; // true when the item was made, false when it was changed
};

type Window = { startISO: string; endISO: string };

function inWindow(iso: string | undefined, w: Window): iso is string {
  if (!iso) return false;
  const t = Date.parse(iso);
  return (
    Number.isFinite(t) &&
    t >= Date.parse(w.startISO) &&
    t < Date.parse(w.endISO)
  );
}

const idOf = (u: MiroUserRef): string | null =>
  u?.id != null ? String(u.id) : null;

/**
 * The touches one item records: its creation and its last change, each kept
 * only when one of our people did it inside the window. A brand-new item
 * counts once, as a creation.
 */
export function miroItemToEdits(
  item: MiroItem,
  board: { id: string; name: string },
  window: Window,
  members: ReadonlySet<string>,
): MiroEdit[] {
  const edits: MiroEdit[] = [];
  const creator = idOf(item.createdBy);
  const modifier = idOf(item.modifiedBy);
  const base = { boardId: board.id, boardName: board.name };

  if (creator && members.has(creator) && inWindow(item.createdAt, window)) {
    edits.push({ ...base, userId: creator, at: item.createdAt, created: true });
  }
  const sameAsCreation =
    modifier === creator && item.modifiedAt === item.createdAt;
  if (
    modifier &&
    members.has(modifier) &&
    inWindow(item.modifiedAt, window) &&
    !sameAsCreation
  ) {
    edits.push({
      ...base,
      userId: modifier,
      at: item.modifiedAt,
      created: false,
    });
  }
  return edits;
}

/**
 * Fold touches into one event per person, board and minute. Pasting 200 items
 * is one moment of work, not 200, and the minute is a stable id, so a re-sync
 * refreshes the same row instead of adding another. A minute in which
 * something new was made is a hard signal; moving or changing things is soft.
 */
export function miroEditsToActivities(edits: MiroEdit[]): RawActivity[] {
  const buckets = new Map<
    string,
    { edit: MiroEdit; minute: string; items: number; created: number }
  >();
  for (const e of edits) {
    const t = Date.parse(e.at);
    if (!Number.isFinite(t)) continue;
    const minute = new Date(t).toISOString().slice(0, 16); // 2026-12-03T17:42
    const key = `${e.boardId}:${e.userId}:${minute}`;
    const b = buckets.get(key) ?? { edit: e, minute, items: 0, created: 0 };
    b.items += 1;
    if (e.created) b.created += 1;
    buckets.set(key, b);
  }
  return [...buckets.entries()]
    .map(([key, b]): RawActivity => ({
      sourceSystem: "miro",
      sourceUserId: b.edit.userId,
      sourceEventId: key,
      eventType: "miro_edit",
      occurredAt: `${b.minute}:00.000Z`,
      hardness: b.created > 0 ? "hard" : "soft",
      miroBoardId: b.edit.boardId,
      // The board's name is the evidence a person reads on the timesheet.
      subject: b.edit.boardName,
      raw: {
        boardId: b.edit.boardId,
        boardName: b.edit.boardName,
        minute: b.minute,
        items: b.items,
        created: b.created,
      },
    }))
    .sort(
      (a, b) =>
        a.occurredAt.localeCompare(b.occurredAt) ||
        a.sourceUserId.localeCompare(b.sourceUserId) ||
        a.sourceEventId.localeCompare(b.sourceEventId),
    );
}

async function miroGet<T>(
  fetchImpl: FetchImpl,
  accessToken: string,
  path: string,
): Promise<T> {
  const res = await fetchImpl(`${API}${path}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`Miro API failed (${res.status}): ${await res.text()}`);
  }
  return (await res.json()) as T;
}

/** Boards, most recently edited first, one page. */
async function boardsPage(
  fetchImpl: FetchImpl,
  accessToken: string,
  offset: number,
): Promise<{ data: MiroBoard[]; total: number }> {
  const json = await miroGet<{ data?: MiroBoard[]; total?: number }>(
    fetchImpl,
    accessToken,
    `/boards?sort=last_modified&limit=${PAGE_SIZE}&offset=${offset}`,
  );
  return { data: json.data ?? [], total: json.total ?? 0 };
}

/** Run `work` over `items`, at most `limit` at a time, keeping order. */
async function pooled<T, R>(
  items: T[],
  limit: number,
  work: (item: T) => Promise<R>,
): Promise<R[]> {
  const out = new Array<R>(items.length);
  let next = 0;
  const runner = async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await work(items[i]);
    }
  };
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, runner),
  );
  return out;
}

/**
 * A CaptureSource over the Miro API. Finds the boards edited inside the
 * window, reads their items, and keeps the touches made by our own people
 * (`memberUserIds`, from Crosswalks). Boards nobody has mapped to a project
 * are read too: their edits land as blocks the person places themselves.
 */
export function miroSource(opts: {
  memberUserIds: string[];
  fetchImpl?: FetchImpl;
  budgetMs?: number;
  now?: () => number;
  /** Told when a board could only be read in part. */
  onWarning?: (message: string) => void;
}): CaptureSource {
  const members = new Set(opts.memberUserIds.map(String));
  const fetchImpl: FetchImpl = opts.fetchImpl ?? ((i, init) => fetch(i, init));
  const now = opts.now ?? (() => Date.now());
  const budgetMs = opts.budgetMs ?? DEFAULT_BUDGET_MS;
  const warn = opts.onWarning ?? ((m: string) => console.warn(m));

  return {
    sourceSystem: "miro",
    async fetch(accessToken, startISO, endISO) {
      const window = { startISO, endISO };
      const deadline = now() + budgetMs;
      const startMs = Date.parse(startISO);

      // Boards come newest-edit first, so stop at the first one last edited
      // before the window opened.
      const boards: MiroBoard[] = [];
      for (let offset = 0; boards.length < MAX_BOARDS; offset += PAGE_SIZE) {
        const page = await boardsPage(fetchImpl, accessToken, offset);
        let reachedOlder = false;
        for (const b of page.data) {
          const t = b.modifiedAt ? Date.parse(b.modifiedAt) : NaN;
          if (!Number.isFinite(t) || t < startMs) {
            reachedOlder = true;
            break;
          }
          if (boards.length < MAX_BOARDS) boards.push(b);
        }
        if (
          reachedOlder ||
          page.data.length < PAGE_SIZE ||
          offset + PAGE_SIZE >= page.total
        ) {
          break;
        }
      }

      const perBoard = await pooled(boards, BOARD_CONCURRENCY, async (b) => {
        const board = { id: b.id, name: b.name ?? "Untitled board" };
        const edits: MiroEdit[] = [];
        let cursor: string | undefined;
        let pages = 0;
        do {
          if (now() > deadline) {
            // Never silent: a board read only in part is missing evidence.
            warn(
              `Miro board "${board.name}" was read only in part (${pages * PAGE_SIZE} items) because the sync ran out of time.`,
            );
            break;
          }
          const page = await miroGet<{ data?: MiroItem[]; cursor?: string }>(
            fetchImpl,
            accessToken,
            `/boards/${encodeURIComponent(board.id)}/items?limit=${PAGE_SIZE}${
              cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""
            }`,
          );
          pages += 1;
          for (const item of page.data ?? []) {
            edits.push(...miroItemToEdits(item, board, window, members));
          }
          cursor = page.cursor;
        } while (cursor);
        return edits;
      });

      return miroEditsToActivities(perBoard.flat());
    },
  };
}

export type MiroDirectory = {
  boards: { id: string; name: string; modifiedAt: string | null }[];
  people: { id: string; name: string }[];
};

/**
 * The 50 most recently edited boards and the people named on them, for the
 * pickers on Crosswalks. Lets a manager match by name instead of pasting ids.
 */
export async function listMiroDirectory(
  accessToken: string,
  fetchImpl: FetchImpl = (i, init) => fetch(i, init),
): Promise<MiroDirectory> {
  const page = await boardsPage(fetchImpl, accessToken, 0);
  const people = new Map<string, string>();
  for (const b of page.data) {
    for (const u of [b.modifiedBy, b.createdBy, b.owner, b.lastOpenedBy]) {
      const id = idOf(u);
      if (id && u?.name) people.set(id, u.name);
    }
  }
  return {
    boards: page.data.map((b) => ({
      id: b.id,
      name: b.name ?? "Untitled board",
      modifiedAt: b.modifiedAt ?? null,
    })),
    people: [...people.entries()]
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  };
}

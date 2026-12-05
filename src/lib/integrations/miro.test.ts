// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import {
  listMiroDirectory,
  miroEditsToActivities,
  miroItemToEdits,
  miroSource,
} from "@/lib/integrations/miro";

const WINDOW = {
  startISO: "2026-12-01T00:00:00Z",
  endISO: "2026-12-04T00:00:00Z",
};
const RYAN = "3074457367199105500";
const MIKE = "3074457352464407860";
const BOARD = { id: "uXjVPL2jGxE=", name: "MicroLumix" };
const members = new Set([RYAN]);

const item = (over: Record<string, unknown>) => ({
  id: "i1",
  type: "sticky_note",
  // Content the app must never keep.
  data: { content: "SECRET client pricing note" },
  createdAt: "2026-11-01T10:00:00Z",
  createdBy: { id: MIKE, type: "user" },
  modifiedAt: "2026-11-01T10:00:00Z",
  modifiedBy: { id: MIKE, type: "user" },
  ...over,
});

describe("miroItemToEdits", () => {
  it("turns an edit by one of our people inside the window into one edit", () => {
    const edits = miroItemToEdits(
      item({
        modifiedAt: "2026-12-03T17:42:47Z",
        modifiedBy: { id: RYAN, type: "user" },
      }),
      BOARD,
      WINDOW,
      members,
    );
    expect(edits).toEqual([
      {
        boardId: BOARD.id,
        boardName: "MicroLumix",
        userId: RYAN,
        at: "2026-12-03T17:42:47Z",
        created: false,
      },
    ]);
  });

  it("counts a new item once, as a creation", () => {
    const edits = miroItemToEdits(
      item({
        createdAt: "2026-12-03T09:00:05Z",
        createdBy: { id: RYAN, type: "user" },
        modifiedAt: "2026-12-03T09:00:05Z",
        modifiedBy: { id: RYAN, type: "user" },
      }),
      BOARD,
      WINDOW,
      members,
    );
    expect(edits).toHaveLength(1);
    expect(edits[0].created).toBe(true);
  });

  it("keeps both the creation and a later edit of the same item", () => {
    const edits = miroItemToEdits(
      item({
        createdAt: "2026-12-02T09:00:00Z",
        createdBy: { id: RYAN, type: "user" },
        modifiedAt: "2026-12-03T15:00:00Z",
        modifiedBy: { id: RYAN, type: "user" },
      }),
      BOARD,
      WINDOW,
      members,
    );
    expect(edits.map((e) => [e.at, e.created])).toEqual([
      ["2026-12-02T09:00:00Z", true],
      ["2026-12-03T15:00:00Z", false],
    ]);
  });

  it("ignores people who are not ours and edits outside the window", () => {
    expect(
      miroItemToEdits(
        item({
          modifiedAt: "2026-12-03T17:42:47Z",
          modifiedBy: { id: MIKE, type: "user" },
        }),
        BOARD,
        WINDOW,
        members,
      ),
    ).toEqual([]);
    expect(
      miroItemToEdits(
        item({
          modifiedAt: "2026-11-20T17:42:47Z",
          modifiedBy: { id: RYAN, type: "user" },
        }),
        BOARD,
        WINDOW,
        members,
      ),
    ).toEqual([]);
    // The end of the window is exclusive.
    expect(
      miroItemToEdits(
        item({
          modifiedAt: "2026-12-04T00:00:00Z",
          modifiedBy: { id: RYAN, type: "user" },
        }),
        BOARD,
        WINDOW,
        members,
      ),
    ).toEqual([]);
  });
});

describe("miroEditsToActivities", () => {
  const edit = (at: string, created = false, userId = RYAN) => ({
    boardId: BOARD.id,
    boardName: BOARD.name,
    userId,
    at,
    created,
  });

  it("folds one person's edits in the same minute into one soft event", () => {
    const acts = miroEditsToActivities([
      edit("2026-12-03T17:42:47Z"),
      edit("2026-12-03T17:42:03Z"),
      edit("2026-12-03T17:42:59Z"),
    ]);
    expect(acts).toHaveLength(1);
    expect(acts[0]).toMatchObject({
      sourceSystem: "miro",
      sourceUserId: RYAN,
      sourceEventId: `${BOARD.id}:${RYAN}:2026-12-03T17:42`,
      eventType: "miro_edit",
      occurredAt: "2026-12-03T17:42:00.000Z",
      hardness: "soft",
      miroBoardId: BOARD.id,
      subject: "MicroLumix",
    });
    expect(acts[0].raw).toEqual({
      boardId: BOARD.id,
      boardName: "MicroLumix",
      minute: "2026-12-03T17:42",
      items: 3,
      created: 0,
    });
  });

  it("marks a minute hard when something new was made in it", () => {
    const [a] = miroEditsToActivities([
      edit("2026-12-03T17:42:47Z"),
      edit("2026-12-03T17:42:50Z", true),
    ]);
    expect(a.hardness).toBe("hard");
    expect(a.raw).toMatchObject({ items: 2, created: 1 });
  });

  it("keeps separate minutes and separate people apart, in time order", () => {
    const acts = miroEditsToActivities([
      edit("2026-12-03T18:10:00Z"),
      edit("2026-12-03T17:42:47Z", false, MIKE),
      edit("2026-12-03T17:42:47Z"),
    ]);
    expect(acts.map((a) => [a.sourceUserId, a.occurredAt])).toEqual([
      [MIKE, "2026-12-03T17:42:00.000Z"],
      [RYAN, "2026-12-03T17:42:00.000Z"],
      [RYAN, "2026-12-03T18:10:00.000Z"],
    ]);
  });

  it("gives the same id on a re-sync, so nothing is captured twice", () => {
    const first = miroEditsToActivities([edit("2026-12-03T17:42:47Z")]);
    const again = miroEditsToActivities([edit("2026-12-03T17:42:10Z")]);
    expect(again[0].sourceEventId).toBe(first[0].sourceEventId);
  });
});

// A fake Miro API: two boards edited in the window, one older board.
function fakeMiro(pages: Record<string, unknown[][]>) {
  const calls: string[] = [];
  const fetchImpl = vi.fn(async (input: string | URL, init?: RequestInit) => {
    const url = new URL(String(input));
    calls.push(url.pathname + url.search);
    expect((init?.headers as Record<string, string>).Authorization).toBe(
      "Bearer tok",
    );
    if (url.pathname === "/v2/boards") {
      return Response.json({
        data: [
          {
            id: "b-new",
            name: "MicroLumix",
            modifiedAt: "2026-12-03T17:42:47Z",
            modifiedBy: { id: RYAN, name: "Ryan Hahn" },
            createdBy: { id: MIKE, name: "Mike Hopkins" },
            owner: { id: MIKE, name: "Mike Hopkins" },
          },
          {
            id: "b-mid",
            name: "SLATE AUTO - Accessories",
            modifiedAt: "2026-12-02T16:44:17Z",
            modifiedBy: { id: RYAN, name: "Ryan Hahn" },
          },
          {
            id: "b-old",
            name: "sprint planning",
            modifiedAt: "2026-11-24T21:12:08Z",
            modifiedBy: { id: RYAN, name: "Ryan Hahn" },
          },
        ],
        total: 3,
      });
    }
    const m = url.pathname.match(/^\/v2\/boards\/([^/]+)\/items$/);
    if (m) {
      const boardId = decodeURIComponent(m[1]);
      const all = pages[boardId] ?? [[]];
      const i = Number(url.searchParams.get("cursor") ?? 0);
      return Response.json({
        data: all[i] ?? [],
        ...(i + 1 < all.length ? { cursor: String(i + 1) } : {}),
      });
    }
    return new Response("not found", { status: 404 });
  });
  return { fetchImpl, calls };
}

describe("miroSource", () => {
  const ryanEdit = (id: string, at: string) =>
    item({ id, modifiedAt: at, modifiedBy: { id: RYAN, type: "user" } });

  it("reads only boards edited in the window, every page, and only our people", async () => {
    const { fetchImpl, calls } = fakeMiro({
      "b-new": [
        [ryanEdit("a", "2026-12-03T17:40:00Z"), item({ id: "x" })],
        [ryanEdit("b", "2026-12-03T17:55:00Z")],
      ],
      "b-mid": [[ryanEdit("c", "2026-12-02T16:44:17Z")]],
      "b-old": [[ryanEdit("z", "2026-12-03T10:00:00Z")]],
    });
    const acts = await miroSource({
      memberUserIds: [RYAN],
      fetchImpl,
    }).fetch("tok", WINDOW.startISO, WINDOW.endISO);

    expect(acts.map((a) => [a.miroBoardId, a.occurredAt])).toEqual([
      ["b-mid", "2026-12-02T16:44:00.000Z"],
      ["b-new", "2026-12-03T17:40:00.000Z"],
      ["b-new", "2026-12-03T17:55:00.000Z"],
    ]);
    // The board last edited before the window is never opened.
    expect(calls.some((c) => c.includes("b-old"))).toBe(false);
    expect(calls.filter((c) => c.includes("/b-new/items"))).toHaveLength(2);
  });

  it("never keeps what is written on the board", async () => {
    const { fetchImpl } = fakeMiro({
      "b-new": [[ryanEdit("a", "2026-12-03T17:40:00Z")]],
      "b-mid": [[]],
    });
    const acts = await miroSource({
      memberUserIds: [RYAN],
      fetchImpl,
    }).fetch("tok", WINDOW.startISO, WINDOW.endISO);
    expect(JSON.stringify(acts)).not.toContain("SECRET");
  });

  it("fails loudly when Miro refuses the token", async () => {
    const fetchImpl = vi.fn(
      async () => new Response("bad token", { status: 401 }),
    );
    await expect(
      miroSource({ memberUserIds: [RYAN], fetchImpl }).fetch(
        "tok",
        WINDOW.startISO,
        WINDOW.endISO,
      ),
    ).rejects.toThrow(/Miro API failed \(401\)/);
  });

  it("stops asking for more pages once its time budget is spent", async () => {
    const { fetchImpl, calls } = fakeMiro({
      "b-new": [
        [ryanEdit("a", "2026-12-03T17:40:00Z")],
        [ryanEdit("b", "2026-12-03T17:55:00Z")],
        [ryanEdit("c", "2026-12-03T18:10:00Z")],
      ],
      "b-mid": [[]],
    });
    const warnings: string[] = [];
    // The clock jumps past the budget after the first items page.
    const acts = await miroSource({
      memberUserIds: [RYAN],
      fetchImpl,
      budgetMs: 1000,
      onWarning: (m) => warnings.push(m),
      now: () =>
        calls.filter((c) => c.includes("/items")).length >= 2 ? 5000 : 0,
    }).fetch("tok", WINDOW.startISO, WINDOW.endISO);
    // What was read before the budget ran out is still returned.
    expect(acts.length).toBeGreaterThan(0);
    expect(calls.filter((c) => c.includes("/b-new/items")).length).toBeLessThan(
      3,
    );
    // The caller is told which board is incomplete.
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain('"MicroLumix"');
  });
});

describe("listMiroDirectory", () => {
  it("lists recent boards and the people seen on them, by name", async () => {
    const { fetchImpl } = fakeMiro({});
    const dir = await listMiroDirectory("tok", fetchImpl);
    expect(dir.boards.map((b) => b.name)).toEqual([
      "MicroLumix",
      "SLATE AUTO - Accessories",
      "sprint planning",
    ]);
    expect(dir.people).toEqual([
      { id: MIKE, name: "Mike Hopkins" },
      { id: RYAN, name: "Ryan Hahn" },
    ]);
  });
});

# Operations team: start here

Written 2026-12-07. This folder is the design for a team of AI roles that keeps the firm's records current: HubSpot, Xero, monday.com, OneDrive, the calendar and the registers. A person does the work where they do it. The team records it and starts what comes next.

**State as of 2026-12-07.** Designed, specified and run once by hand, read-only. The Operations Lead answered the seven decisions below on 2026-12-07. Scheduled tasks exist for three roles in shadow and for `auditor` on Monday 09:10. All four are paused until the Operations Lead attaches their connectors in the Claude app. No role has written to an outside system. The lookalike HubSpot records were flagged and renamed on 2026-12-07 on the Operations Lead's yes.

The working copy for scheduled runs is `_PROJECTS\_SHARED\OPS\` on OneDrive. The repository copy is the design history.

---

## Read in this order

| If you have | Read | What it is |
|---|---|---|
| To decide | `DECISIONS_FOR_YOU.md` | The twelve items that wait on you, each with context, a recommendation and the risk on both sides |
| Steps to take | `WHEN_YOU_RETURN.md` | The ordered list of what only you can do: switch on tasks, create the rest, the fixes |
| To answer the team | `QUICK_ACCEPT.md` | The interim approval process: the urgent lane, the daily reply, `always` per write type |
| 5 minutes | `digest/OPS_DIGEST_2026-12-07.md` | The first digest. What has a clock on it, ten yes or no questions, five things only you can do |
| 10 minutes | `brief/index.html` | The one-page brief: what the audit found, the model, the roster, the decisions |
| 15 minutes | `presentation/index.html` | The case for the model in 25 slides: why it was built, what it does, when it runs, the workflows, the first-pass proof and the ask. Opens in any browser. Arrow keys move between slides |
| 30 minutes | `OPS_OS.md`, then `ROLES.md` | The operating model and the roster |
| A question about one area | `jobs/01` to `jobs/07` | Every job, one sentence each: when this happens, record that, there, so this can start |
| What was written outside this folder | `answers/APPLIED_2026-12-07.md` | Every outside write made on the answers of 2026-12-07, with before, after and undo |
| A question about one role | `roles/<name>/SKILL.md` | The full specification. `TASK.md` is the prompt a scheduled run uses. `BACKFILL*.md` is what its first run found |
| Doubt about a claim | `audit/01` to `audit/08` | The evidence, as read on 2026-12-07 |

Other files: `CHAINS.md` (what each kind of event sets off: the index, with the chain bodies in `CHAINS_A.md` and `CHAINS_B.md`), `FORMATS.md` (file names and the event block), `OPEN_LOOPS.md` (every promise made and owed), `ROUTING_RULES.md` (who is who, unapproved seed), `OPS_REGISTRY.md` (what exists and its state), `REVIEW_2026-12-07.md` (where the design and the evidence disagreed, and the ruling on each), `scheduled/` (the prompt each scheduled task runs).

---

## How it works, in six lines

1. `ops-intake` reads every surface a few times a day and writes one list of what happened.
2. `meeting-scribe` adds what was decided and promised in meetings.
3. Seven recorders each keep one system or register matching that list. One writer per system.
4. Each write has a level. Adding history is done and reported. Changing a value is proposed. Anything that leaves the firm, commits money or cannot be undone is asked. Sending, signing, paying and deleting are never done by a role.
5. `ops-lead` puts every ask into one daily digest, capped at ten yes or no questions and five things only you can do. An urgent item reaches you the run it is found.
6. `ops-architect` watches for work still done by hand and proposes the next job.

---

## What was decided on 2026-12-07

The Operations Lead answered all seven. Each is explained in the brief, with the recommendation made at the time.

1. May the team apply a proposed change when nobody says no within two working days? Not yet. The interim quick-accept process runs in its place: `QUICK_ACCEPT.md`.
2. Who keeps the books? The Operations Lead is the Bookkeeper for the catch-up. `books-recorder` does the data entry now and going forward, as drafts only, once Xero is connected in Zapier.
3. Start the scheduled runs? Yes. Tasks are created for intake, meeting scribe and obligations, in shadow mode, and for `auditor` on Monday. They are paused: a task made from a cloud session carries no connectors. `answers/APPLIED_2026-12-07.md` section 4 lists what each needs.
4. Flag, then archive, the lookalike records in HubSpot? Yes. Flagged and renamed on 2026-12-07. Archiving is a person's click: the connector cannot archive.
5. Copy this design into the firm's canon on OneDrive? Yes. It is copied to `_PROJECTS\_SHARED\OPS\`.
6. Turn off automatic contact creation from logged mail in HubSpot? No. It stays on. `crm-recorder` tests every record it creates, every run.
7. Three fixes: reactivate Calendly, put a working card on the Microsoft account, connect the Brooks Stevens DocuSign login. Accepted as the seat holder's own. Connect Xero in Zapier is the fourth.

---

## What "shadow mode" means

A role in shadow mode reads, then writes only to its own files in this folder: what it saw and what it would have written. It touches no outside system on its own. A yes to an urgent item is the one exception: that run applies it (`QUICK_ACCEPT.md` section 7). A role leaves shadow one write type at a time, after ten working days in which 95 percent of its proposals were accepted unchanged and the auditor is sampling its work. A reversed write moves that write type back one level the same day.

---

## Two things held open on purpose

- **The event ledger and HoldCo OS.** The ledger here is a set of files. HoldCo OS has an `activity_event` table built for the same purpose. Both stay until one proves better.
- **The digest and `/today`.** The digest is a file. HoldCo OS has a `/today` page. Same answer.

Neither blocks starting.

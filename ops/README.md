# Operations team: start here

Written 2026-12-07. This folder is the design for a team of AI roles that keeps the firm's records current: HubSpot, Xero, monday.com, OneDrive, the calendar and the registers. A person does the work where they do it. The team records it and starts what comes next.

**State today.** Designed, specified and run once by hand, read-only. Nothing has been written to any outside system. Nothing is scheduled. No decision below has been made.

---

## Read in this order

| If you have | Read | What it is |
|---|---|---|
| To decide | `DECISIONS_FOR_YOU.md` | The twelve items that wait on you, each with context, a recommendation and the risk on both sides |
| 5 minutes | `digest/OPS_DIGEST_2026-12-07.md` | The first digest. What has a clock on it, ten yes or no questions, five things only you can do |
| 10 minutes | `brief/index.html` | The one-page brief: what the audit found, the model, the roster, the decisions |
| 30 minutes | `OPS_OS.md`, then `ROLES.md` | The operating model and the roster |
| A question about one area | `jobs/01` to `jobs/07` | Every job, one sentence each: when this happens, record that, there, so this can start |
| A question about one role | `roles/<name>/SKILL.md` | The full specification. `TASK.md` is the prompt a scheduled run uses. `BACKFILL*.md` is what its first run found |
| Doubt about a claim | `audit/01` to `audit/08` | The evidence, as read on 2026-12-07 |

Other files: `CHAINS.md` (what each kind of event sets off: the index, with the chain bodies in `CHAINS_A.md` and `CHAINS_B.md`), `FORMATS.md` (file names and the event block), `OPEN_LOOPS.md` (every promise made and owed), `ROUTING_RULES.md` (who is who, unapproved seed), `OPS_REGISTRY.md` (what exists and its state), `REVIEW_2026-12-07.md` (where the design and the evidence disagreed, and the ruling on each).

---

## How it works, in six lines

1. `ops-intake` reads every surface a few times a day and writes one list of what happened.
2. `meeting-scribe` adds what was decided and promised in meetings.
3. Seven recorders each keep one system or register matching that list. One writer per system.
4. Each write has a level. Adding history is done and reported. Changing a value is proposed. Anything that leaves the firm, commits money or cannot be undone is asked. Sending, signing, paying and deleting are never done by a role.
5. `ops-lead` puts every ask into one daily digest, capped at ten yes or no questions and five things only you can do.
6. `ops-architect` watches for work still done by hand and proposes the next job.

---

## What you decide

Each is explained with a recommendation in the brief.

1. May the team apply a proposed change when nobody says no within two working days? Recommended: not yet. Turn it on later, one write type at a time.
2. Who keeps the books? Recommended: a fractional bookkeeper for an August to December catch-up, working from the packet `books-recorder` prepares.
3. Start the scheduled runs? Recommended: intake, meeting scribe and obligations first, in shadow mode, with `auditor` back on its Monday schedule.
4. Flag, then archive, the lookalike records in HubSpot?
5. Copy this design into the firm's canon on OneDrive and update the agent registry?
6. Turn off automatic contact creation from logged mail in HubSpot? Recommended: yes.
7. Three five-minute fixes: reactivate Calendly, put a working card on the Microsoft account, connect the Brooks Stevens DocuSign login.

---

## What "shadow mode" means

A role in shadow mode reads, then writes only to its own files in this folder: what it saw and what it would have written. It touches no outside system. A role leaves shadow one write type at a time, after ten working days in which 95 percent of its proposals were accepted unchanged and the auditor is sampling its work. A reversed write moves that write type back one level the same day.

---

## Two things held open on purpose

- **The event ledger and HoldCo OS.** The ledger here is a set of files. HoldCo OS has an `activity_event` table built for the same purpose. Both stay until one proves better.
- **The digest and `/today`.** The digest is a file. HoldCo OS has a `/today` page. Same answer.

Neither blocks starting.

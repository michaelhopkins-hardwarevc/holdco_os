# ROLES

**The operations team roster. Twelve roles, four layers, three named human seats.**

Written 2026-12-07. Read `OPS_OS.md` first. Companion files: `CHAINS.md` (the index of chains; bodies in `CHAINS_A.md` and `CHAINS_B.md`), `FORMATS.md` (file names and the event block), `OPS_REGISTRY.md` (live status and who holds each seat). Each role has a full buildable spec in `roles/<name>/SKILL.md` and a scheduled-task prompt in `roles/<name>/TASK.md`. This file is the one-page view.

---

## The human seats

**Operations Lead.** One augmented seat owns the whole team. It answers the daily digest and is who every role escalates to. Asks that belong to another Lead go to that Lead, not through this seat.

Holder: Michael Hopkins, interim, from 2026-12-07. This is the seat an executive assistant or operations hire takes over. It is designed so that hand-off is a one-line edit: every role escalates to "Operations Lead" and never to a name (design rule 12). Where the Operations Lead and the Commercial Lead or Engagement Lead are the same person, their items arrive in one digest, not three.

**Bookkeeper.** Held by the Operations Lead, interim, for the catch-up. Decided 2026-12-07. The seat approves each draft batch, reconciles and closes the month. `books-recorder` does the data entry, now and going forward. The Xero connector used by the team is read-only. A write path exists: Zapier's Xero app, whose catalog lists write actions. It is not enabled and Xero is not connected in Zapier as of 2026-12-07. Connecting it is a step for the seat holder. Until it is connected, `books-recorder` keeps producing the posting packet, and `ops-lead` reports its line count and its oldest line weekly under **Only you**.

**IT provider (vacant).** Security response, credential resets, DNS, sign-in rollout. `ops-intake` routes to it through `ops-lead`. No agent does this work and the Operations Lead should not.

Three things stay with a Lead by title and do not move to the Operations Lead: price and anything sent to a prospect (Commercial Lead), client commitments and sign-off on status sent to a client (Engagement Lead), design and technical sign-off (Technical Lead).

---

## The roster

| # | Role | Layer | Tier | One-sentence scope | Trigger | Writes to |
|---|---|---|---|---|---|---|
| 1 | `ops-intake` | L0 | AI-native observer | Enumerate every evidence surface since the last run and write one classified event ledger | Weekdays 05:10, 12:10, 17:10. No Saturday run in shadow. Task created 2026-12-07, paused | `ledger/` |
| 2 | `meeting-scribe` | L1 | AI-native observer | Turn each held meeting into dated events: decisions, commitments, figures, scope changes, new parties, next steps | Weekdays 13:10 and 18:10, after intake. Task created 2026-12-07, paused | `ledger/` |
| 3 | `crm-recorder` | L2 | Augmented doer | Keep HubSpot contacts, companies, deals and activities matching what actually happened | Weekdays 05:40 and 18:40 | HubSpot |
| 4 | `board-recorder` | L2 | Augmented doer | Keep Monday items, statuses, dates and updates matching what actually happened on each program | Weekdays 05:50 and 18:50 | Monday |
| 5 | `books-recorder` | L2 | Augmented doer | Make sure every bill, invoice trigger and payment that occurred is in front of the books, drafted and matched | Weekdays 06:00. Month end plus five business days | Posting packet. Xero as DRAFT only, once Zapier Xero is connected |
| 6 | `records-clerk` | L2 | AI-native doer | File every document that matters where it belongs, index it, and keep the contract register | Weekdays 06:10. Friday sweep stays | OneDrive |
| 7 | `calendar-keeper` | L2 | Augmented doer | Get meetings scheduled, keep agreed next meetings on the calendar, and place holds ahead of deadlines | Weekdays 06:20 and 13:20 | Outlook calendar. Drafts as text in `proposed/` |
| 8 | `loop-tracker` | L2 | AI-native doer, outbound exposure | Keep the register of every promise made and owed, and draft the message that closes each one | Weekdays 06:30 | `OPEN_LOOPS.md`. Drafts as text in `proposed/` |
| 9 | `obligations-keeper` | L2 | AI-native doer | Keep the register of recurring obligations for every entity and surface what falls due | Weekdays 06:35. First of month full review. Task created 2026-12-07, paused | `OBLIGATIONS.md` |
| 10 | `ops-lead` | L3 | Manager, L1 in the doctrine's numbering | Check closure, start chains, assemble the one daily approval queue, carry the answers back | Weekdays 06:50. Friday 15:50 weekly closure report | `OPS_DIGEST`, `answers/` |
| 11 | `ops-architect` | L3 | AI-native observer | Find work a human did by hand three times and events nobody could route, and propose the next job or rule | Friday 16:20 | `ROUTING_RULES.md` proposals, `OPS_REGISTRY.md` proposals |
| 12 | `auditor` | L3 | Existing skill | Sample the recorders' writes and grade any figure they carried | Monday 09:10. Task created 2026-12-07, paused. Dead since 2026-09-14: two runs ever (audit 07) | its own audit file |

Times are US Central and are set so each role's input exists before it runs. The morning block finishes before 07:00 so the digest is waiting when the day starts. The evening block exists so that a meeting held at 14:00 is on the record before the next morning.

**Scheduled by the decision of 2026-12-07.** A scheduled task exists for `ops-intake`, `meeting-scribe`, `obligations-keeper` (shadow) and `auditor` (Monday 09:10). All four are paused: a task made from a cloud session carries no connectors. Each starts when the Operations Lead attaches its connectors and switches it on. `trigger: see answers/APPLIED_2026-12-07.md`. Every other role is specified and not scheduled.

**`auditor` still gates live writes.** No recorder writes live before it has run. Until its first run, `ops-lead` samples five recorder writes a week from the team's files and says so in the Friday report. Where a role spec says a write is sampled by `auditor`, that is what happens until then.

---

## Decision rights at a glance

What each role may do without asking, what it proposes, and what it never touches. Levels are per write type and move with the measured record; `OPS_OS.md` section 5 sets which proposals wait for a yes. Nothing applies on a default: `QUICK_ACCEPT.md` runs in its place. This is where each starts after the shadow week.

| Role | Acts and reports (A1) | Proposes (A2, A3) | Never (A4) |
|---|---|---|---|
| `ops-intake` | Writes the ledger | A routing rule for an unknown counterparty | Any system of record. Any conclusion |
| `meeting-scribe` | Writes extracted events | Nothing | Quoting a figure from a degraded transcript. Paraphrase in quotation marks |
| `crm-recorder` | Log an activity or note. Create a contact from a real exchange where the email domain is already a company on record | Associate an orphan deal to its evident company. A contact or company on a new domain. New deal. Stage, amount, close date, next step. Owner, and closed won or lost, always on a yes from the Commercial Lead | Merge. Delete. Any pipeline figure. Any message |
| `board-recorder` | Post an update on an item | New item. Status, date, owner, timeline. Its asks go to `proposed/` and the one digest, never a list of its own | Delete or archive. Create a board or workspace. Reassign a person without the Technical Lead. Notify a client |
| `books-recorder` | Aging facts for `loop-tracker`. Its own packet file. Once Zapier Xero is connected, as DRAFT only: a draft bill from a vendor document seen in mail or files, and a new contact a draft needs, matched on exact name and domain first, with the lookalike check | A draft sales invoice from an invoice trigger on the record (A2 `ASK`, Group A, so `always` is available). A payment match is listed for the Bookkeeper, never applied. Until the write path is connected, every posting packet line | Approve, send, pay, void, reconcile, journal. Anything in payroll. Bank details |
| `records-clerk` | Copy a document into its program folder. Manifest addendum. Register row | Move or rename an original. File anything whose program is not evident | Delete. Overwrite. Edit a `MANIFEST.md` in place. Send a document out |
| `calendar-keeper` | A tentative hold on the seat holder's own calendar with no attendees | Any event with attendees. Any reply with times. Any reschedule. Accepting an internal recurring meeting with no conflict (A2 `ASK`) | Accept or decline an external invite. Touch another person's event. Touch a Ride block |
| `loop-tracker` | Add, update and close loops on evidence | Every drafted message | Sending. Closing a loop on age. Stating a price not on the record |
| `obligations-keeper` | Add and update register rows | A calendar hold through `calendar-keeper`. A change of owner | Paying, renewing, filing, cancelling |
| `ops-lead` | Start a chain. Write the digest. Transcribe answers | Rank and hold items past the cap | Recording. Computing a figure. Making the call |
| `ops-architect` | Its own findings file | A new job, a new rule, a promotion or demotion on the ladder | Changing a role. Changing a schedule |

---

## What each role is measured on

| Role | Metric | Fired when |
|---|---|---|
| `ops-intake` | Events a human later surfaced that were already on the ledger | Under 90 percent two weeks running |
| `meeting-scribe` | Meetings with an extract inside one working day. Extract items a human corrected | Under 80 percent coverage of meetings that had a note. Any invented figure |
| `crm-recorder` | Proposals accepted unchanged. Open deals with no company, no next step, close date in the past | Counts not falling in a month. A reversed write demotes that write type one level the same day; three in a month ends the role |
| `board-recorder` | Proposals accepted unchanged. Items with a past date and not done | Technical Lead says the board got noisier. A reversed write demotes that write type one level the same day; three in a month ends the role |
| `books-recorder` | Bills seen in mail or files that were a draft in Xero, or a packet line, within two days. Payments listed for the Bookkeeper within two days. Invoice triggers caught against invoices raised late. Catch-up batches entered, oldest first | A missed bill that drew a late notice. A draft entered twice |
| `records-clerk` | Signed instruments filed and registered within a day. Age of oldest item in `_REVIEW` | A signed contract found unfiled by anyone else |
| `calendar-keeper` | Scheduling threads closed with one drafted reply. Agreed meetings missing from the calendar | A double booking it caused |
| `loop-tracker` | Loops closed on evidence. Promises that passed their date unflagged | A promise missed that was on a surface it read |
| `obligations-keeper` | Obligations met before the due date. Notices that arrived for something not on the register | A penalty or lapse on a registered obligation |
| `ops-lead` | Closure rate. Minutes on the digest | Digest unanswered five working days. Closure not rising |
| `ops-architect` | Proposed jobs that were built and kept | Three proposals in a row declined |

---

## How this maps to what already exists

| Existing | Relationship |
|---|---|
| `delivery-scribe` | Keeps running. Becomes a ledger consumer after intake has ten clean days. Its `STATE.md` write is unchanged |
| Morning brief, inbox triage | Keep running. The digest is built to absorb them. Retired only on the Operations Lead's word |
| Daily canon sync, Friday roll-up, Friday sweep, Friday drain | Unchanged. `records-clerk` works the days between sweeps and never touches the inbox furniture the sweep protects |
| `commercial-hygiene`, `account-growth`, `commercial-lead`, `time-and-margin` | Analysts. The skills exist. Their schedules have been dead since September. They read records and do not record: `crm-recorder` fixes a record, `commercial-hygiene` only reports. Restarting them is a separate decision for the Commercial Lead |
| `follow-up-drafter` (Compound, designed) | Built as the drafting half of `loop-tracker`. Not built twice |
| `cash-view` (Compound, designed) | Not part of this team and not built: a named gap. It reads Xero and `OBLIGATIONS.md` and owns the partner cash brief. Until it is built, the `books-recorder` Monday packet is the source for the brief a person types. `ops-lead` writes no brief |
| `founder-scorecard` (Compound, designed) | Not part of this team. Reads artifacts only, including the weekly closure report |
| `engagement-kickoff` | A link in chain C5, started by `ops-lead`. Built, never run |
| `client-status`, `engagement-closeout` | Not built. A chain that names one says: when built; until then the step is a line in **Only you** |
| `engagement-rollup` | Engagement Lead's substrate. It reads the board `board-recorder` keeps current |
| Vault obligation tracker (designed) | Folded into `OBLIGATIONS.md`, the one register for every entity. Not built separately |
| BD program (funnel meter, message audit, its sequences) | Unchanged. Keeps its own gate and send log for contacts in its sequences. `loop-tracker` drafts for everyone else and never for a contact inside a BD sequence |
| Studio Coordinator (deferred) | `board-recorder` is its recording half, built now. Its unblocking half stays deferred |
| `sprint-planning` | Keeps writing the sprint board in the Technical Lead's planning session: new sprints, copied rows, removed duplicates. `board-recorder` records what happened between sessions and never plans. Both sign their writes, because both appear under one login |
| `decision-capture` | Unchanged. Receives candidates from `meeting-scribe` through `ops-lead` |
| `auditor` | Dead since 2026-09-14. Monday 09:10 task created 2026-12-07, paused until connectors are attached. It gains the recorders' run logs as a sampled input |
| HoldCo OS capture and `/today` | The structured form of intake and of the digest. Both pairs are held open until one proves better |

---

## Build order

One role, prove it, next role, then the manager. Tonight builds all the specs and runs every recorder once in backfill, which is the verification the doctrine requires before a role ships. Scheduling follows the order below, each started only when the one before it has a clean week. By the decision of 2026-12-07 the first three start together, in shadow, on 2026-12-08, and `auditor` goes back on its Monday schedule. The order was revised on 2026-12-07 after the eight audits reported: it now follows where the dated exposure and the largest hand work are, not where the design started.

1. `ops-intake`. Nothing downstream works without the ledger.
2. `meeting-scribe`. The largest source of unrecorded commitments.
3. `obligations-keeper`. Moved up after the audit. Dated exposure is already open: a retirement plan amendment due 2026-12-31, a domain cancelling 2026-12-17, a Microsoft 365 invoice past due, payroll funded late three times. It writes one file and touches no outside system, so it is safe to start early.
4. `loop-tracker`. First visible relief: nothing promised gets forgotten.
5. `books-recorder`. Moved up after the audit. No bill has been entered since 2026-08-03. The Operations Lead holds the Bookkeeper seat for the catch-up and the role does the data entry (decided 2026-12-07). Until Xero is connected in Zapier it produces the posting packet: bills seen, invoices owed, payments to match. Once connected it enters into Xero as DRAFT only. The August to December backlog goes in as drafts in batches of at most 25 a run, oldest first, each batch listed in the packet. The Bookkeeper approves, reconciles and closes the month.
6. `crm-recorder`. The system with the most known rot.
7. `calendar-keeper`. The largest clerical drain on the seat holder. Reactivating Calendly comes first and is a human step.
8. `records-clerk`. Signed paper stops sitting in a staging folder.
9. `board-recorder`. Needs the Technical Lead's agreement on write authority first.
10. `ops-lead`. The manager comes after the roles it manages have run, per doctrine.
11. `ops-architect`.
12. `auditor`. Monday 09:10 task created 2026-12-07, paused. Still a gate: no recorder leaves shadow and writes live until it has run.

Until `ops-lead` is scheduled, each role's own run log carries its proposals and the digest is assembled by hand on request.

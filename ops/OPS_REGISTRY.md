# OPS_REGISTRY

**Live status of the operations team: mode, seats, roles, the level of every write type, connections. `OPS_OS.md` holds the rules. This file holds what is true today. Where a role spec and this file disagree on a level or a mode, this file wins.**

As of 2026-12-20, US Central. The working copy for scheduled runs is `_PROJECTS\_SHARED\OPS\` on OneDrive. The repository copy is the design history. Changed by the person who changes a role, on the Operations Lead's word, the same day. No role writes this file. `ops-lead` prints an `always` line in the digest and a person applies it. `ops-architect` drafts any other line and the Operations Lead writes it.

## 1. Values every run reads

```
MODE: SHADOW
DEFAULT_MODE: OFF (decided 2026-12-07)
COMPROMISE_WINDOW: 2026-09-28 00:00 to 2026-11-24 23:59 US Central
KEEP_CURRENT_START: 2026-12-19
HOLIDAYS: 2026-12-24, 2026-12-25, 2026-12-31, 2027-01-01, 2027-03-26, 2027-05-31, 2027-07-05, 2027-09-06, 2027-11-25, 2027-11-26, 2027-12-23, 2027-12-24, 2027-12-30, 2027-12-31
```

- `MODE: SHADOW`. Every role in section 3 runs on its schedule. No role writes to a system of record on its own. Every write type below is A0 (proposed only) until a dated line in section 8 says otherwise.
- `DEFAULT_MODE: OFF`. Decided by the Operations Lead on 2026-12-07. Every A2 write type runs in `ASK`. `QUICK_ACCEPT.md` runs in its place.
- `COMPROMISE_WINDOW`. Start 2026-09-28. End 2026-11-24, a default. One value, held here. The Operations Lead moves either end on evidence.
- `KEEP_CURRENT_START`. The date `books-recorder` starts keeping current: the day it went live. Before it is the catch-up (`CATCHUP.md`), from it is daily entry.
- `HOLIDAYS`. The firm's paid holidays, set 2026-12-19 from the Employee Handbook. The rule and the source are in `HOLIDAYS.md`. A listed day is not a working day. Every other weekday of the break is.
- Stage (`OPS_OS.md` section 10): stage 0, backfill, was run once by hand on 2026-12-07, read-only. Stage 1, shadow on schedule, began 2026-12-08.

**`always` list.** `QUICK_ACCEPT.md` section 6. Group A write types only. Format: `key | date | digest line`.

```
(empty)
```

## 2. Seats

| Seat | Holder | Note |
|---|---|---|
| Operations Lead | Michael Hopkins, interim, from 2026-12-07 | Answers the daily digest. Every role escalates here by title |
| Bookkeeper | The Operations Lead, interim, for the catch-up. Decided 2026-12-07 | Approves each draft batch, reconciles, closes the month. `books-recorder` does the data entry, now and going forward. Until Zapier Xero is connected `ops-lead` reports the packet's line count and oldest line each Monday |
| IT provider | Vacant | Security response, credential resets, DNS, sign-in rollout. No agent does this work |
| Commercial Lead | Michael Hopkins, interim, from 2026-12-08 | Price, and anything sent to a prospect |
| Engagement Lead | Michael Hopkins, interim, from 2026-12-08 | Client commitments, sign-off on status sent to a client |
| Technical Lead | Michael Hopkins, interim, from 2026-12-08 | Design and technical sign-off, task-level board records |

Decided 2026-12-08 by the Operations Lead: he holds all three Lead seats until he names another person. An answer from him counts for each. Their items arrive in one digest.

## 3. Roles

Rows 1 to 11 had a first run by hand on 2026-12-07. Rows 1 to 12 each have a scheduled task, switched on by the Operations Lead on 2026-12-08. A run is due at each time in the Schedule column. Times are US Central.

| # | Role | Status | Schedule | Note |
|---|---|---|---|---|
| 1 | `ops-intake` | On | Weekdays 05:10, 12:10, 17:10 | |
| 2 | `meeting-scribe` | On | Weekdays 13:10, 18:10 | |
| 3 | `crm-recorder` | On | Weekdays 05:40, 18:40 | |
| 4 | `board-recorder` | On | Weekdays 05:50, 18:50. Monday 05:50 adds the pre-standup pack | Live writes also wait on the Technical Lead's yes to `TECHNICAL_LEAD_AGREEMENT.md` |
| 5 | `books-recorder` | On, LIVE for two writes | Daily 06:00 | |
| 6 | `records-clerk` | On | Weekdays 06:10. Friday sweep | |
| 7 | `calendar-keeper` | On | Weekdays 06:20, 13:20 | |
| 8 | `loop-tracker` | On | Weekdays 06:30 | Writes `OPEN_LOOPS.md` |
| 9 | `obligations-keeper` | On | Weekdays 06:35. First of the month, full review | |
| 10 | `ops-lead` | On, two tasks | Weekdays 06:50. Friday 15:50 closure report | Closure ran at 17:50 until 2026-12-17 |
| 11 | `ops-architect` | On | Friday 16:20 | |
| 12 | `auditor` | On. Run 3 filed 2026-12-14 | Monday 09:10 | Report in `_SHARED\_audit\` |
| 13 | `meeting-archive` | Live, task created 2026-12-16, not paused | Monday 05:47. One-off backfill 2026-12-16 22:20 | 2026-12-16, by hand, week of 12/14 PARTIAL |

Each spec is `roles/<role>/`, holding `SKILL.md` and `TASK.md`. `auditor` is an existing skill outside `ops/`. `ops-lead` also samples five recorder writes a week on line 10 of the Friday closure report.

## 4. Write types

Level and mode at start, from section 5 of each `SKILL.md`. In `MODE: SHADOW` every row is A0. Mode applies to A2 only and is `ASK` on every A2 row. A3 always asks. A4 is refused.

- **S5** means: to `DEFAULT` on the `OPS_OS.md` section 5 test (ten working days, 95 percent accepted unchanged, none reversed, `auditor` sampling running) and a dated line in section 8 by the Operations Lead.
- While `DEFAULT_MODE` is `OFF` no row moves to `DEFAULT`. A Group A type stops asking only on `always`.
- **Fixed** means the row does not promote.
- A reversed write demotes that write type one level the same day.

### `crm-recorder` (HubSpot)

| Write type | Level | Mode | Who answers | Promotion test |
|---|---|---|---|---|
| `crm.activity` | A1 | none | reported | Live after 10 shadow working days, every sampled proposal on the right record |
| `crm.contact.known` | A1 | none | reported | Same. The domain guard never relaxes |
| `crm.contact.new` | A3 | ask | Operations Lead | Fixed |
| `crm.company` | A1 through the guard, else A3 | none, or ask | Operations Lead | A3 branch fixed |
| `crm.deal.company` | A2 | ASK | Operations Lead | S5 |
| `crm.deal.contact` | A2 | ASK | Operations Lead | S5 |
| `crm.deal.next_step` | A2 | ASK | Operations Lead | S5 |
| `crm.deal.close_date` | A2 | ASK | Operations Lead | S5. Date from evidence or a Lead only |
| `crm.deal.amount` | A2 | ASK | Commercial Lead | S5 |
| `crm.deal.create` | A2 | ASK | Commercial Lead | S5 |
| `crm.deal.stage` | A2 | ASK | Commercial Lead | S5 |
| `crm.name` | A2 | ASK | Operations Lead | S5 |
| `crm.deal.close` (won, lost) | A3 | ask | Commercial Lead | Fixed |
| `crm.owner` | A3 | ask | Operations Lead | Fixed |
| `crm.flag` | A1 | none | reported | As `crm.activity`. Covers the note on an auto-created record |
| `crm.merge`, `crm.delete` | A4 | none | refused | None |

### `board-recorder` (monday)

Technical Lead answers task-level rows. Engagement Lead answers program-level rows. Never: create a board or workspace, delete, write more than 10 items a run.

| Write type | Level | Mode | Who answers | Promotion test |
|---|---|---|---|---|
| `board.update.post` | A0 in shadow, then A1 | none | reported | Ten working days of shadow updates, 95 percent judged correct by the owning Lead |
| `board.status.evidence` | A2 | ASK | Lead by record type | S5 |
| `board.date.evidence` | A2 | ASK | Lead by record type | S5 |
| `board.item.new` | A3 | ask | Lead by record type | Stays A3 until the Technical Lead says otherwise |
| `board.sprint.roll` | A3 | ask | Technical Lead | Fixed |
| `board.owner`, `board.timeline` | A3 | ask | Lead by record type | Fixed |
| `board.name`, `board.description` | A3 | ask | Engagement Lead | Fixed |
| `board.shared.any` | A3 | ask | Lead by record type | Fixed |

### `books-recorder` (posting packet, plus two live Xero writes from 2026-12-19)

The Bookkeeper seat (section 2) approves, reconciles and closes the month. The role does the data entry. Live: `books.bill.draft` and `books.payment.apply`, by `roles/books-recorder/RECEIPTS.md`. Every other row is a packet line.

| Write type | Level | Mode | Who answers | Promotion test |
|---|---|---|---|---|
| `books.bill.draft`. Draft bill from a vendor document or a charge notice | A1, LIVE | none | reported | Demoted on the first duplicate or other-entity draft |
| `books.invoice.draft`. Draft sales invoice from an invoice trigger on the record: signed SOW milestone, purchase order, approved time entries, a written schedule | A2 | ASK, Group A | Commercial Lead | `always` is available. No period billed twice. Approve and send never move |
| `books.contact.new`. New contact a draft needs | A1 | none | reported | Matched on exact name and domain first, with the lookalike check. Never carries bank details |
| `books.payment.apply`. A Chase deposit alert matching one open invoice to the cent | A1, LIVE | none | reported | Listed-only on the first reversal. Any other payment is listed, never applied |
| Catch-up batch, August to December backlog | As its draft type | none | Bookkeeper approves a batch in one sitting | At most 25 drafts a run, oldest first, each batch listed in the packet |
| Payroll run record, packet line only | A2 | ASK | Bookkeeper | A written account mapping first. The role enters nothing in payroll |
| Card charge record | Listed | none | Bookkeeper | Never a bill: card account (2026-12-19) |
| New tracking option | A2 | ASK | Bookkeeper | 10 accepted unchanged, none duplicate or renamed |
| Repeating invoice proposal | A3 | ask | Commercial Lead | Fixed |
| Repeating bill proposal | A2 | ASK | Bookkeeper | First three generated bills match the supplier invoice to the cent |
| Aging facts for `loop-tracker` | A1 | none | reported | None |
| Approve, send, pay, void, reconcile, journal, anything in payroll, bank details | A4 | none | refused | None. Never by any role |

### `records-clerk` (OneDrive, `CONTRACT_REGISTER.md`)

| Write type | Level | Mode | Who answers | Promotion test |
|---|---|---|---|---|
| Run log, proposed-writes file | A0 | none | none | None. Always written |
| Copy a document into its program folder, program evident | A0, then A1 | none | reported | Five shadow working days, every proposed copy in the right folder and name |
| Manifest addendum file | A0, then A1 | none | reported | As the copy it records |
| Add a register row | A0, then A1 | none | reported | Shadow rows accepted unchanged, none corrected on signature status |
| Fill a register field that reads `CBE` | A1 | none | reported | Drops to A2 on the first fill a human undoes |
| Change an established register value | A2 | ASK | Operations Lead | S5 |
| Split the register | A2 | ASK | Operations Lead | Fixed at ASK |
| Create a subfolder | A2 | ASK | Operations Lead | Fixed at ASK |
| File where the program is not evident | A2 | ASK | Operations Lead | A1 for a class once a standing destination is set in `ROUTING_RULES.md` |
| Copy a family office or personal document by class | A2 | ASK | Operations Lead | Fixed at ASK |
| Move or rename an original | A2 | ASK | Operations Lead | `DEFAULT` only on a dated line in section 8. Never for `_REVIEW\_COMMERCIAL` or inbox furniture |
| Packet for a vendor form, quote request or contractor agreement | A3 | ask | Operations Lead | Fixed. A human sends |
| Delete, overwrite, edit a `MANIFEST.md` in place, send a document | A4 | none | refused | None |

### `calendar-keeper` (Outlook calendar)

A3 rows go to the Lead by meeting type: Commercial Lead for a prospect, Engagement Lead for a client, Technical Lead for a design review, otherwise the Operations Lead.

| Write type | Level | Mode | Who answers | Promotion test |
|---|---|---|---|---|
| Tentative hold, seat holder's own calendar, no attendees | A1 | none | reported | Stays A1. Demoted on the first hold removed as wrong |
| Accept an internal recurring meeting, no conflict | A2 | ASK | Operations Lead | S5 |
| Remove a hold this role signed, obligation met | A2 | ASK | Operations Lead | S5 |
| Reply proposing times, as text in `proposed/` | A3 | ask | Lead by meeting type | Fixed |
| Event with attendees | A3 | ask | Lead by meeting type | Fixed |
| Reschedule, cancel or remove the seat holder's own event | A3 | ask | Lead by meeting type | Fixed |
| Accept or decline an external invite | A4 | none | refused | None |
| Another person's event, a Ride block, sending anything | A4 | none | refused | None |
| Calendly settings, event types, reconnecting | A4 | none | human step | None |

### `loop-tracker` (`OPEN_LOOPS.md`)

| Write type | Level | Mode | Who answers | Promotion test |
|---|---|---|---|---|
| Add a loop row | A1 | none | reported | None above A1. First row a human reverses demotes to A2 `ASK` |
| Update status, evidence, next action, rank | A1 | none | reported | Same |
| Close or release on a named evidence item | A1 | none | reported | Same |
| Drop a loop | A3 | ask | Operations Lead | Fixed. Needs an answer id |
| Drafted message, as text in `proposed/` | A3 | ask | The Lead who owns the record | Fixed. A human sends |
| Draft placed in Outlook Drafts | Not granted | none | Operations Lead | Opens on the Operations Lead's word after ten working days, 95 percent of text drafts sent unchanged. Stays A3 |
| Event for another recorder, own ledger file | A1 | none | reported | None |

### `obligations-keeper` (`OBLIGATIONS.md`)

| Write type | Level | Mode | Who answers | Promotion test |
|---|---|---|---|---|
| Run log, proposed-writes file | A0 | none | none | None. Always written |
| Add a register row from a ledger event | A0, then A1 | none | reported | Five shadow working days, rows accepted unchanged |
| Fill a field that reads `CBE` | A0, then A1 | none | reported | Same |
| Set `last confirmed done`, roll `next due` | A0, then A1 | none | reported | Same, and no rolled date later corrected |
| Status to late, at risk or failed payment | A0, then A1 | none | reported | Same |
| Open the reconnect checklist, add a line | A0, then A1 | none | reported | Same |
| Change an established amount, cadence, counterparty or pay method | A2 | ASK | Operations Lead | S5 |
| Change of owner | A2 | ASK | Operations Lead | Fixed at ASK |
| Mark a row ended | A2 | ASK | Operations Lead | Fixed at ASK |
| Request a calendar hold, through `calendar-keeper` | A2 | ASK | Operations Lead | Follows `calendar-keeper` |
| Split the register | A2 | ASK | Operations Lead | Fixed at ASK |
| Pay, renew, file, sign, cancel, log in to a portal, contact a counterparty | A4 | none | refused | None |

### Roles that record nothing

| Role | Writes | Level |
|---|---|---|
| `ops-intake` | Ledger file, watermark, run log. A routing rule is a proposal in its run log | A0 in shadow, then A1. Any system of record A4 |
| `meeting-scribe` | Own ledger file per run, run log | A0. Anything else A4 |
| `meeting-archive` | Weekly files and index under `_SHARED\MEETINGS\`, run log | A1 own files. Any system of record A4 |
| `ops-lead` | Digest, chains file, run log, closure report. Copies a reply into `## Carried` | A1. Rank, bundle and hold past the cap: A2 `ASK`. Any system of record, any message A4 |
| `ops-architect` | Findings, three asks a week, run log. A rule line is A2 `ASK`, a new kind A3 | A1. A registry line, a spec, a scheduled task A4 |

## 5. Connections

State as each 2026-12-07 hand run recorded it, except where a later date is given.

| Connection | State | What it means |
|---|---|---|
| Xero connector | Read-only | `books-recorder` reads Xero through it. It cannot write |
| Zapier Xero | Connected for `books-recorder` only, 2026-12-19. Four actions on: Create Bill and Create Sales Invoice (Draft locked), Create Payment, Find Payment | The role uses Create Bill, Create Payment and Find Payment only |
| Calendly | Account deactivated since 2026-11-23 | The deactivation notice sat unread 14 days. Reconnecting is a human step |
| DocuSign | The connected account is Vault's. The Brooks Stevens login is not connected | The firm's own envelopes are read from notice mail only |
| Zapier OneDrive | Needs re-authorising | A human step |
| Teams channels and transcripts | Refused, 403 | Chats are read. Channels and transcripts are dark |
| Granola | Notes only. No transcripts on the plan (0 of 75 readable) | `meeting-scribe` works from notes |
| Bank feed | No agent can read it | Remittance mail is the fallback. A payment seen only there is low confidence until Xero shows it |

**Owed by the seat holder.** Accepted 2026-12-07 as the Operations Lead's own.

1. Reactivate Calendly. State: deactivated.
2. A working card on the Microsoft account. State: invoice reported paid 2026-12-08.
3. Connect the firm's DocuSign login. State: not connected.
4. Connect Xero in Zapier. State: done 2026-12-08. See the table.

Outlook mail and calendar, OneDrive, HubSpot, monday and Miro were read by the hand runs. A connection that stops is a `connector.stopped` event and a line in part 1 of the digest.

## 6. Team files

| File | What it is |
|---|---|
| `README.md` | The front page for the owner |
| `OPS_OS.md`, `ROLES.md`, `JOBS.md`, `jobs/01` to `07` | Doctrine, roster, jobs to be done |
| `CHAINS.md`, `CHAINS_A.md`, `CHAINS_B.md` | The index of kinds and chains, and the chain bodies |
| `FORMATS.md` | File names, the event block, how a role raises an event |
| `QUICK_ACCEPT.md`, `urgent/URGENT_OPEN.md`, `answers/` | The interim approval process, the open urgent items, the answers |
| `ROUTING_RULES.md` | Counterparties, noise, lookalikes, private meetings |
| `HOLIDAYS.md` | The holiday rule behind the `HOLIDAYS` dates |
| `OPEN_LOOPS.md` | Every open promise, first load 2026-12-07 |
| `digest/OPS_DIGEST_2026-12-07.md` and `_held.md` | The first digest and its held list, assembled by hand |
| `roles/ops-architect/FINDINGS_2026-12-07.md` | The first architect findings. Written before the reconciliation |
| `roles/<role>/BACKFILL_2026-12-07*.md` | Each role's first hand run. Findings stand as written |
| `brief/index.html` | The owner's brief as a page |
| `REVIEW_2026-12-07.md` | What the reconciliation changed and what stays open |
| `audit/` | The audits the design rests on |

## 7. Still open

1. Fill or assign the IT provider seat: draft in `seats/IT_PROVIDER.md`. A Bookkeeper other than the Operations Lead: draft in `seats/BOOKKEEPER.md`.
2. Technical Lead answers `roles/board-recorder/TECHNICAL_LEAD_AGREEMENT.md`.
3. Confirm or move the end of `COMPROMISE_WINDOW`.
4. Name the private meetings in `ROUTING_RULES.md` section 12. Approve or strike the Luma line.

## 8. Dated lines

A stage, a level, a mode or a schedule changes only by a line here: date, what changed, on whose word.

- 2026-12-07. Stage 0, backfill, run by hand, read-only. Operations Lead.
- 2026-12-08. File created. `MODE: SHADOW`, `DEFAULT_MODE: OFF`. No promotion, no demotion, nothing scheduled.
- 2026-12-08. The Operations Lead created and switched on the scheduled tasks for rows 1 to 12. Stage 1, shadow on schedule. He holds the Commercial, Engagement and Technical Lead seats, interim.
- 2026-12-17. Four schedules set to the design by the Operations Lead: Friday closure 15:50. `records-clerk`, `books-recorder` and the digest on weekdays only.
- 2026-12-19. `HOLIDAYS` set from the Employee Handbook, with bridge days for New Year's and the Fourth of July. Operations Lead.
- 2026-12-19. Card and PayPal charges go through the card account, never bills. Operations Lead.
- 2026-12-19. `KEEP_CURRENT_START` set to 2026-12-19. Operations Lead.
- 2026-12-19. `books-recorder` LIVE for `books.bill.draft` and `books.payment.apply`, daily. Operations Lead.
- 2026-12-20. `COMPROMISE_WINDOW` start 2026-09-28, per IC3. Operations Lead.
- 2026-12-16. `meeting-archive` built on the Operations Lead's request: weekly meeting record from Granola to `_SHARED\MEETINGS\`. Monday task and a one-off backfill, both live. Operations Lead.

## 9. Decisions of 2026-12-07

The Operations Lead's seven answers are in `answers/APPLIED_2026-12-07.md`.

# OPS_REGISTRY

**Live status of the operations team: mode, seats, roles, the level of every write type, connections. `OPS_OS.md` holds the rules. This file holds what is true today. Where a role spec and this file disagree on a level or a mode, this file wins.**

As of 2026-12-07, US Central. Changed by the person who changes a role, on the Operations Lead's word, the same day. No role writes this file. `ops-architect` drafts a line and the Operations Lead writes it.

## 1. Values every run reads

```
MODE: SHADOW
DEFAULT_MODE: OFF
COMPROMISE_WINDOW: 2026-11-15 00:00 to 2026-11-24 23:59 US Central
KEEP_CURRENT_START: not set
HOLIDAYS: not set
```

- `MODE: SHADOW`. Nothing is scheduled. No role writes to a system of record. Every write type below is A0 (proposed only) until a dated line in section 8 says otherwise.
- `DEFAULT_MODE: OFF`. Every A2 write type runs in `ASK`. `DEFAULT` is turned on per write type by the Operations Lead, with a dated line in section 8, never for the whole team at once.
- `COMPROMISE_WINDOW`. Start 2026-11-15, end 2026-11-24. One value, held here. When the intrusion ended cannot be established. The end date is a default and the Operations Lead moves it on evidence.
- `KEEP_CURRENT_START`. The date `books-recorder` starts keeping current. Set on the day that role is scheduled.
- `HOLIDAYS`. The firm's closure days. Not set. No day is listed, so a scheduled role treats every weekday as a working day. The Operations Lead lists the days.
- Stage (`OPS_OS.md` section 10): stage 0, backfill, was run once by hand on 2026-12-07, read-only. Stage 1, shadow on schedule, is not entered.

## 2. Seats

| Seat | Holder | Note |
|---|---|---|
| Operations Lead | Michael Hopkins, interim, from 2026-12-07 | Answers the daily digest. Every role escalates here by title |
| Bookkeeper | Vacant | Keys the posting packet into Xero, reconciles, closes the month. Until filled the packet accumulates and `ops-lead` reports its line count and oldest line each Monday |
| IT provider | Vacant | Security response, credential resets, DNS, sign-in rollout. No agent does this work |
| Commercial Lead | Not named in `ROLES.md` | Price, and anything sent to a prospect |
| Engagement Lead | Not named in `ROLES.md` | Client commitments, sign-off on status sent to a client |
| Technical Lead | Not named in `ROLES.md` | Design and technical sign-off, task-level board records |

`ROLES.md` names no holder for the three Lead seats. The holders are in `_SHARED\AGENT_REGISTRY.md`. That file and the OneDrive canon were not read when this file was written: no outside call was allowed. The Operations Lead fills the three lines. Where two seats are one person, their items arrive in one digest.

## 3. Roles

Status of rows 1 to 11: **Specified, first run done by hand 2026-12-07, not scheduled.** Times are US Central and are the schedule each role takes when it is scheduled.

| # | Role | Status | Schedule when scheduled | Spec | Last run |
|---|---|---|---|---|---|
| 1 | `ops-intake` | Specified, first run by hand, not scheduled | Weekdays 05:10, 12:40, 17:40. Saturday 08:10 | `roles/ops-intake/` | 2026-12-07, `BACKFILL_2026-12-07_a.md`, `_b.md` |
| 2 | `meeting-scribe` | Same | Weekdays 13:10, 18:10 | `roles/meeting-scribe/` | 2026-12-07, `BACKFILL_2026-12-07_part1.md` to `_part3.md` |
| 3 | `crm-recorder` | Same | Weekdays 05:40, 18:40 | `roles/crm-recorder/` | 2026-12-07, `BACKFILL_2026-12-07.md` |
| 4 | `board-recorder` | Same. Live writes also wait on the Technical Lead's yes to `TECHNICAL_LEAD_AGREEMENT.md` | Weekdays 05:50, 18:50. Monday 05:50 adds the pre-standup pack | `roles/board-recorder/` | 2026-12-07, `BACKFILL_2026-12-07.md` |
| 5 | `books-recorder` | Same | Weekdays 06:00. Month end plus five business days | `roles/books-recorder/` | 2026-12-07, `BACKFILL_2026-12-07.md` |
| 6 | `records-clerk` | Same | Weekdays 06:10. Friday sweep | `roles/records-clerk/` | 2026-12-07, `BACKFILL_2026-12-07.md` |
| 7 | `calendar-keeper` | Same | Weekdays 06:20, 13:20 | `roles/calendar-keeper/` | 2026-12-07, `BACKFILL_2026-12-07.md` |
| 8 | `loop-tracker` | Same | Weekdays 06:30 | `roles/loop-tracker/` | 2026-12-07, `BACKFILL_2026-12-07.md`, `OPEN_LOOPS.md` |
| 9 | `obligations-keeper` | Same | Weekdays 06:35. First of the month, full review | `roles/obligations-keeper/` | 2026-12-07, `BACKFILL_2026-12-07.md` |
| 10 | `ops-lead` | Same | Weekdays 06:50. Friday 15:50 closure report | `roles/ops-lead/` | 2026-12-07, `digest/OPS_DIGEST_2026-12-07.md` and `_held.md` |
| 11 | `ops-architect` | Same | Friday 16:20 | `roles/ops-architect/` | 2026-12-07, `roles/ops-architect/FINDINGS_2026-12-07.md` |
| 12 | `auditor` | **Dead since 2026-09-14. Must be rescheduled before any recorder writes live** | Monday 09:10 once rescheduled | Existing skill, outside `ops/` | Two runs ever, none since 2026-09-14 |

Each spec folder holds `SKILL.md` and `TASK.md`. Until `auditor` runs, `ops-lead` samples five recorder writes a week and reports them on line 10 of the Friday closure report.

## 4. Write types

Level and mode at start, from section 5 of each `SKILL.md`. In `MODE: SHADOW` every row is A0. Mode applies to A2 only and is `ASK` on every A2 row. A3 always asks. A4 is refused.

- **S5** means: to `DEFAULT` on the `OPS_OS.md` section 5 test (ten working days, 95 percent accepted unchanged, none reversed, `auditor` sampling running) and a dated line in section 8 by the Operations Lead.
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
| `crm.flag` | A1 | none | reported | As `crm.activity` |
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

### `books-recorder` (posting packet. Xero is read-only)

The Bookkeeper seat decides and keys. Until it is filled, the Operations Lead. "Bookkeeper" below means that.

| Write type | Level | Mode | Who answers | Promotion test |
|---|---|---|---|---|
| Bill packet line | A2 | ASK | Bookkeeper | 10 working days, 95 percent keyed unchanged, no duplicate, no other-entity line |
| Payroll run record | A2 | ASK | Bookkeeper | A written account mapping first. Then 4 runs keyed unchanged |
| Card charge record | A2 | ASK | Bookkeeper | As the bill line, and no personal charge proposed |
| Payment-received match | A2 | ASK | Bookkeeper | 10 working days, no wrong match |
| Payment-made match | A2 | ASK | Bookkeeper | Not promoted until bank lines are readable |
| Draft invoice assembly | A2 | ASK | Commercial Lead | 10 invoices, 95 percent approved unchanged, no period billed twice. Approve and send never move |
| New Xero contact | A2 | ASK | Bookkeeper | 10 accepted unchanged, none duplicate. Never carries bank details |
| New tracking option | A2 | ASK | Bookkeeper | 10 accepted unchanged, none duplicate or renamed |
| Repeating invoice proposal | A3 | ask | Commercial Lead | Fixed |
| Repeating bill proposal | A2 | ASK | Bookkeeper | First three generated bills match the supplier invoice to the cent |
| Aging facts for `loop-tracker` | A1 | none | reported | None |
| Anything that posts or pays (Xero, bank, payroll) | A4 | none | refused | None |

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
| `ops-lead` | Digest, chains file, run log, closure report. Copies a reply into `## Carried` | A1. Rank, bundle and hold past the cap: A2 `ASK`. Any system of record, any message A4 |
| `ops-architect` | Findings, three asks a week, run log. A rule line is A2 `ASK`, a new kind A3 | A1. A registry line, a spec, a scheduled task A4 |

## 5. Connections

State as each 2026-12-07 hand run recorded it. Not checked again when this file was written.

| Connection | State | What it means |
|---|---|---|
| Xero | Read-only | `books-recorder` writes a posting packet. The Bookkeeper seat keys it |
| Calendly | Account deactivated since 2026-11-23 | The deactivation notice sat unread 14 days. Reconnecting is a human step |
| DocuSign | The connected account is Vault's. The Brooks Stevens login is not connected | The firm's own envelopes are read from notice mail only |
| Zapier OneDrive | Needs re-authorising | A human step |
| Teams channels and transcripts | Refused, 403 | Chats are read. Channels and transcripts are dark |
| Granola | Notes only. No transcripts on the plan (0 of 75 readable) | `meeting-scribe` works from notes |
| Bank feed | No agent can read it | Remittance mail is the fallback. A payment seen only there is low confidence until Xero shows it |

Outlook mail and calendar, OneDrive, HubSpot, monday and Miro were read by the hand runs. A connection that stops is a `connector.stopped` event and a line in part 1 of the digest.

## 6. Team files

| File | What it is |
|---|---|
| `README.md` | The front page for the owner |
| `OPS_OS.md`, `ROLES.md`, `JOBS.md`, `jobs/01` to `07` | Doctrine, roster, jobs to be done |
| `CHAINS.md`, `CHAINS_A.md`, `CHAINS_B.md` | The index of kinds and chains. Bodies C1 to C8 and C9 to C17 |
| `FORMATS.md` | File names, the event block, how a role raises an event |
| `ROUTING_RULES.md` | Counterparties, noise, lookalikes, private meetings |
| `OPEN_LOOPS.md` | Every open promise, first load 2026-12-07 |
| `digest/OPS_DIGEST_2026-12-07.md`, `digest/OPS_DIGEST_2026-12-07_held.md` | The first digest and its held list, assembled by hand |
| `roles/ops-architect/FINDINGS_2026-12-07.md` | The first architect findings. Written before the reconciliation |
| `roles/<role>/BACKFILL_2026-12-07*.md` | Each role's first hand run. Findings stand as written |
| `brief/index.html` | The owner's brief as a page |
| `REVIEW_2026-12-07.md` | What the reconciliation changed and what stays open |
| `audit/` | The audits the design rests on |

## 7. Open before stage 1

1. Reschedule `auditor`. No recorder writes live before it runs.
2. Name the Commercial, Engagement and Technical Lead holders in section 2.
3. Fill or assign the Bookkeeper and IT provider seats.
4. Technical Lead answers `roles/board-recorder/TECHNICAL_LEAD_AGREEMENT.md`.
5. Set `HOLIDAYS` and `KEEP_CURRENT_START`.
6. Confirm or move the end of `COMPROMISE_WINDOW`.
7. Name the private meetings in `ROUTING_RULES.md` section 12. Approve or strike the Luma line.

## 8. Dated lines

A stage, a level, a mode or a schedule changes only by a line here: date, what changed, on whose word.

- 2026-12-07. Stage 0, backfill, run by hand, read-only. Operations Lead.
- 2026-12-08. File created. `MODE: SHADOW`, `DEFAULT_MODE: OFF`. No promotion, no demotion, nothing scheduled.

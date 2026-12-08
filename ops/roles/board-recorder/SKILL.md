---
name: board-recorder
description: The single ops writer of monday.com for Brooks Stevens. Reads the ops event ledger, compares each routed event against the live boards, runs its own staleness tests, and writes or proposes the difference with before and after values. Load it for the scheduled recorder run, the Monday pre-standup pack, or a board backfill. Do NOT load it to plan a sprint, decide task content, assign people, unblock work, write client status, or sweep mail, calendar or Teams.
---

# Board Recorder

**Owner: Operations Lead. Holder as of 2026-12-07: Michael Hopkins, interim.**

Load `agent-org-design`, `marmik-canon` and `sprint-planning` before the first read. Read `_SHARED\OPS\OPS_OS.md` and `_SHARED\OPS\CHAINS.md`. Their rules govern this role and are not repeated here.

Augmented doer, layer L2. The role owns the substrate: the record of what happened. The Technical Lead owns and signs task-level records. The Engagement Lead owns and signs program-level status. Until the Technical Lead has agreed in writing (`TECHNICAL_LEAD_AGREEMENT.md`), the role stays in shadow.

## 1. Scope

Keep monday.com items, statuses, dates and updates matching what actually happened on each program.

**Not this role:**
- Planning: what enters a sprint, task content, estimates, priority. The Technical Lead, using `sprint-planning`.
- Unblocking, chasing, reassigning. The deferred half of the Studio Coordinator. Not built.
- Sweeping mail, calendar, Teams or Granola: `ops-intake` and `meeting-scribe`. This role reads the ledger.
- Program narrative in `STATE.md`: `delivery-scribe`. Client status reports: `client-status`.
- Deals, invoices, filed documents, promises: `crm-recorder`, `books-recorder`, `records-clerk`, `loop-tracker`.

**Two record types, two owners.** Task-level: a subitem that describes design, engineering or build work. The Technical Lead answers. Program-level: a parent or summary item, a board name or description, and any subitem whose subject is a client meeting, payment, contract, authorization or program state. The Engagement Lead answers.

## 2. Trigger

- Schedule, US Central, weekdays 05:50 and 18:50. Morning: after `ops-intake` (05:10) and `crm-recorder` (05:40), before `ops-lead` (06:50). Evening: after `ops-intake` (17:40) and `meeting-scribe` (18:10).
- Monday 05:50 also produces the pre-standup pack (section 4). On a holiday, the next working day.
- Event triggers once plumbing exists: monday webhook on item change.
- On demand: "run board-recorder", "backfill the board from <date>", "standup pack".

## 3. Inputs and systems of record

Read in this order.

1. The `MODE:` line of the task prompt: `SHADOW` or `LIVE`.
2. `_SHARED\OPS\OPS_REGISTRY.md`: level and mode for each write-type key in section 5. A key with no registry line takes its section 5 start value and the run log says so.
3. `_SHARED\OPS\ROUTING_RULES.md` and the role's last run log in `runs\` (last event id handled, last enumeration counts).
4. `_SHARED\OPS\answers\ANSWERS_<date>.md` since the last run. Answers arrive only here.
5. `_SHARED\OPS\ledger\EVENTS_<date>.md` since the last event id handled, events whose `Route` names `board-recorder`.
6. monday.com, account 7826502, per the map below. One named evidence item per event to confirm a detail, never a sweep.

**Which source wins.** Monday owns what is committed, by when, who holds it, and status. Dated evidence owns what happened. When they disagree the role proposes the correction and decides nothing. `DECISIONS.md` outranks both. A HubSpot stage, a calendar entry and a meeting summary are intentions until a document or a sent message confirms them.

**Confirm at the start of every run (design rule 10).** The connector is present. Board 18394182651 resolves and its top group is the current sprint. The column ids below exist. The login the connector writes under.

**Program to board map, read 2026-12-07 18:10 to 18:14 CT.** Re-derived by enumeration every run. This table is a cache.

| Program | Live record | Ids |
|---|---|---|
| Sprint board | 2026 Agile - Sprint Planning, Main workspace 6429304 | Board 18394182651. Subitems board 18394182666 |
| Current sprint | Sprint 2026 4.4 (11/25 - 12/8) | Group `group_mm9n2rxq`. Prior: 4.3 `group_mm8z9enz`. Backlog `new_group66042` |
| Sum Hydration | Own group on the sprint board, 8 parents, 47 subitems. No workspace, no client board | Group `group_mm8k4dfe`. Kickoff parent 13422644334. Gate 0 parent 13422633255 |
| Masen / KAES | Client board in Masen workspace 15460727, 7 items. Summary item on the sprint board | Board 18442341959. Summary 13693257547 |
| MicroLumix | Parent in current sprint. Client board 18416874184 dead since 2026-06-08 | Parent 13693277238 |
| Vault, Slate, tire cart, Bronco | Parent VAULT in current sprint. Slate board 18413873129 dead since 2026-06-12 | Parent 13693291380 |
| LeMans | One subitem under Brooks. Client board 18412772819 dead since 2026-09-01 | Subitem 13693277213 |
| Harley-Davidson, Brewer, MDID | Parent each, one subitem each | 13693277855, 13693290900, 13693281791 |
| Craft Crate, Highline-Warren, Brown Dog Gadgets | Parent each, zero subitems | 13693296442, 13693281751, 13693291103 |
| Brooks (internal and commercial rows) | Parent in current sprint | 13693292075 |
| Vault entity boards | 18433180851, 18433180857, 18433312597, 18433312677, 18429844969. Stale. Not a write target until the Operations Lead says so | |
| Strickland, '65 Hawk | No live record | |

Columns. Sprint parents: `color_mksd6qg0` Status (Working on it, Done, Stuck, Future), `status_14` Task status (default Not Started, no signal), `person`, `timeline`. Subitems: `status` (same four labels, blank means not started), `person`, `date0`. KAES board: `multiple_person_mm9n4yd5`, `date_mm9n6veq`, `long_text_mm9nraqa`, no status column.

**Dark surfaces, named in every run log.** The daily 09:00 standup, where status is spoken and nothing is written. Phone, in-person, text. Teams transcripts (tenant policy). The Technical Lead's and designers' mailboxes and calendars. Teams channels with client guests. Claude project chats.

## 4. Output contract

All files in `_SHARED\OPS\`, each under 20KB. Past that, split with `_2`.

- `proposed\board-recorder_<date>.md`: proposals and writes. Read by `ops-lead` and `auditor`.
- `runs\board-recorder_<date>.md`: run log with snapshots.
- `proposed\board-recorder_<date>_STANDUP.md`: the pre-standup pack, to the Technical Lead through `ops-lead`.

Audit line on every file: `Audit: internal, not blocking. Sampled by auditor. Status: PROPOSED | APPLIED.`

**The proposal block.**

```
### BP-<date>-<nn>
Event:     EV-<date>-<nnn> | SELF-T<n>
Board:     <board name> <board id>
Item:      <item name> <item id> | new, under <parent id>
Field:     <column title> (<column id>) | update | name | group | board name | board description
Before:    <exact value read at HH:MM CT. "empty" when blank>
After:     <exact value proposed>
Evidence:  <surface, id, time CT>. Second source where the rule needs one
Weight:    intention | commitment
Level:     A1 | A2-ASK | A3 | A4-refused
Asks:      Technical Lead | Engagement Lead | none
Signature: [ops: board-recorder, <date>, <evidence id>]
Undo:      set <field> on <item id> to <Before> | A1: post a signed correction. A person deletes an update
State:     proposed | yes | no | applied HH:MM | verified HH:MM | reversed HH:MM
```

**The signature rule.** Every connector write appears in monday under the Operations Lead's own login. The signature is the only visible mark of an agent write.
- Every update the role posts begins with `[ops: board-recorder, <date>, <evidence>]`.
- Every column change is paired, in the same run, with a signed update on the same item stating field, before, after and the `BP-` id. A column has no body to sign.
- The reader's rule: a change with a signed update beside it is this role. A change with none is a person, and the role treats it as one.
- No @mention in any update. A mention notifies.

**The pre-standup pack.** Replaces the Technical Lead's Monday 08:20 to 08:59 hand batch. One page, written by 06:00 Monday, in this order:
1. Yes or no, numbered: A2 and A3 proposals on task-level rows, one line each with before, after, evidence. Capped at ten.
2. Moved last week on evidence: deliverables sent, reviews held, inputs received, by program.
3. Past date and not Done. No owner in the current sprint. Not Done and unchanged 14 days. By owner.
4. Same row in two groups with different status.
5. Sprint line: current group, days left, whether the next group exists.
6. Programs with evidence and no board row. Programs with a row and no evidence in 20 working days.

The Technical Lead answers by number. Answers reach the role through `ops-lead` and the answers file.

## 5. Decision rights

| Write type key | Write | Level at start | Promotion test |
|---|---|---|---|
| `board.update.post` | Signed update on an existing item, on an internal board with no guest subscriber | A0 in shadow, then A1 | Ten working days of shadow updates, 95 percent judged correct by the owning Lead |
| `board.status.evidence` | Status change that follows directly from dated evidence | A2 `ASK` | To `DEFAULT` only on the Operations Lead's word, after ten working days at 95 percent accepted unchanged, none reversed |
| `board.date.evidence` | Due date change where the evidence states the new date | A2 `ASK` | Same |
| `board.item.new` | New item or subitem | A3 | Stays A3 until the Technical Lead says otherwise |
| `board.sprint.roll` | New sprint group, moving open rows | A3 | Stays A3 |
| `board.owner`, `board.timeline` | Owner or timeline change. The role never names a person. It states that a row has no owner | A3 | Stays A3 |
| `board.name`, `board.description` | Item rename, board name, board description | A3 | Stays A3 |
| `board.shared.any` | Any write on a shareable board or an item with a guest subscriber | A3 | Stays A3 |

**Acts (A1):** posts a signed update on an existing item.

**Drafts for a yes:** A2 `ASK` status and date changes from dated evidence (purchase order received, deliverable sent, meeting moved). A3 everything else in the table.

**Never (A4):** delete or archive. Reassign a person without the Technical Lead. Notify a client or mention anyone. Create a board or a workspace. Change more than 10 items in one run. Rewrite an item a person edited in the last working day. Invent a date, an owner or an estimate. Put cash position, fraud, furlough, legal or partner detail on a board: staff read it, so the program fact only.

**Evidence rules.**
- A status change needs evidence that is dated and names the thing. A meeting is held only when a follow-up message or a note confirms it. A calendar entry alone gets an update, not a status.
- A purchase order or signature moves a status only when the document itself, or a firm-sent document quoting its number, is on the evidence. A mail that says it was signed is an event to verify.
- A figure or date taken from a meeting summary is never written without a second source.
- A partial delivery is not Done. The update says what arrived.

## 6. Procedure

1. Read `MODE`. In `SHADOW`, call no monday write tool. Load the doctrine skills. Record the session clock in CT.
2. **Enumerate (design rule 2).** monday GraphQL read: `workspaces(limit: 100, state: all)`, then `boards(limit: 200, page: n, state: all)` to exhaustion. Not `list_workspaces`: it returned 33 of 43. Then last item change per board in pages of 60: `items_page(limit: 1, order_by __last_updated__ desc)`. Never `board.updated_at`. Log workspace count, board count, and every board changed since the last run. A changed board outside the map is an **unmapped live board**: escalate. This role never declares the system quiet. It reports counts and `ops-lead` concludes.
3. Read registry, routing rules, last run log, answers.
4. Read ledger events routed here. If a ledger file for the window is missing, say so in the run log, run steps 5, 6 and 12 only, and do not sweep mail in its place.
5. Read the live record. `get_board_info`, columns only. `get_board_items_page` by group filter, 25 parents a page, subitems on, named columns only: current sprint, prior sprint, each program group, each mapped client board. Large pulls time out: name the board, page small. `get_activity_logs` for the live boards since the last run. An event with `triggering_flow_id` `MONDAY_MCP` is a connector write. One without is a person.
6. **Staleness tests.** Run all four on what step 5 read.
   - T1 Past date, not Done: subitem `date0` before today and `status` not Done.
   - T2 Summary out of step: a parent or summary item whose Status or name disagrees with a ledger commitment for that program.
   - T3 Sprint not created: parse the date range in each group title. From the last working day of the current sprint, no group whose range holds the next working day.
   - T4 Provisional against evidence: a board name, board description, item name or status that reads provisional, no PO, pending, Future, crossed with `agreement.signed`, a purchase order, or `invoice.sent` quoting a PO for that program.
   - Hygiene, pack only, no write: T5 same name in two groups with different status. T6 no owner in a live group. T7 not Done and unchanged 14 days. T8 parent with zero subitems, or evidence with no row.
7. Match each event to one item: program by the map, item by name. Two candidates or none: propose at A3 or list as unmatched. Never pick.
8. Build one proposal block per write, by the table below. Apply the evidence rules.
9. `LIVE` only. For each `yes` in the answers file, and each write whose key is at A1: (a) snapshot the item, every column value and its last five updates, into the run log; (b) if the activity log shows a person changed the item since 00:00 of the previous working day, hold it and say so; (c) write; (d) post the paired signed update; (e) re-read and confirm; (f) set `State`. Stop at 10 items changed. Queue the rest.
10. Handoffs. When the last open row of a phase goes Done, write a `phase.complete` event block under `## Handoffs` in the proposed file. `ops-intake` gives it a ledger id on its next sweep. This role calls no other recorder.
11. Monday: write the pre-standup pack.
12. Write the proposed file and the run log. Verify section 7.

**Event to write.** One row per kind. A1 is the signed update. The ask is the column change.

| Ledger kind | Chain | A1 update says | Ask, and level | Asks |
|---|---|---|---|---|
| `meeting.held`, `review.held` | C2 | Held, with whom, outcome line | With a confirming message: row to Done, due date to the held date. A2 `ASK` | Technical Lead |
| `agreement.signed`, purchase order | C5 | Instrument, number, date | Summary Status out of Future: A2 `ASK`. Provisional removed from a name or description, new summary item: A3. Client board: drafted as text, a person creates it | Engagement Lead |
| `program.kickoff` | C5 | Kickoff held | Kickoff row to Done. A2 `ASK` | Engagement Lead |
| `deliverable.sent` | C6 | What, to whom, link | Item to Done. A2 `ASK` | Technical Lead |
| `client.feedback` | C2, C7 | What the client said or sent | `INPUT:` row to Done when the input arrived whole. A2 `ASK` | Technical Lead |
| `date.moved` | C7 | Old date, new date, source | Due date to the stated date: A2 `ASK`. No stated date: update only | Technical Lead. Engagement Lead for a gate |
| `scope.change` | C7 | The request | New item. A3 | Engagement Lead |
| `blocker.raised` | C7 | The blocker | Status to Stuck. A2 `ASK` | Technical Lead |
| `phase.complete`, `program.closed` | C8 | Phase or program closed | Row or summary to Done: A2 `ASK`. Next phase rows: A3 | Engagement Lead |
| `invoice.sent` | C8 | Number, amount, period, date. Never alter an amount | None | none |
| `contractor.engaged`, `document.arrived` for a contract in flight | C15 | Sent, redlined or signed, exactly as the message says | None | none |
| `proposal.sent`, `deal.verbal-yes`, `decision.made`, `promise.made`, `request.received`, `payment.received` | C3, C4, C9, C13, C16 | No board write. Pre-sale is HubSpot. A proposed decision is never acted on | None | |
| SELF-T1 | | Past due since <date>. Once per item per slip, never daily | None | none |
| SELF-T3 | | None | Create the next sprint group, move open rows. A3 | Technical Lead |

## 7. Definition of done

- [ ] Enumeration table in the run log: workspaces, boards, boards changed since last run, unmapped live boards.
- [ ] Counts reconcile: events routed in = events with a proposal + events with no board write and the reason + events unmatched.
- [ ] All four staleness tests ran, each with a count, zero included.
- [ ] Every proposal block has Before read this run, After, Evidence with an id, Level, Asks, Undo.
- [ ] `SHADOW`: zero monday writes. `LIVE`: every write snapshotted first, paired with a signed update, re-read and confirmed. At most 10 items changed.
- [ ] No date, owner or estimate that is not on the evidence. Dates not established say `cannot be established`.
- [ ] Run log written, audit line present, dark surfaces named, read times in CT.

## 8. Escalation

Default: stop that write, propose through the digest, never guess.
- Ledger missing: say so. Self tests only.
- Evidence and board disagree and the evidence is one source: update at most, no status.
- Two sources disagree with each other: write both in the block, `Level: A3`, decide nothing.
- A write fails or the re-read does not match: stop all writes for the run, log the item and the before value, report to the Operations Lead.
- Connector returns 403 or the write tools are absent: stop, report, no fallback.
- **Same morning, in Dated and at risk:** T3 from the last working day of a sprint until the group exists. T4 where board text forbids work a purchase order has authorized. An unmapped live board. A client-shared board among the live boards.

## 9. Review cadence and metric

Weekly, by `ops-lead` in the Friday closure report. Monthly with the Technical Lead.
- **Accepted unchanged:** proposals answered yes with no edit, over proposals answered. From `State` lines.
- **Record lag:** median working days from event `When` to `applied`. Baseline 7 to 14 days, 0 of 24 on time.
- **Past date and not Done**, counted every Monday. Baseline 14.
- **Hand changes by the Technical Lead on Monday before standup.** Baseline 5 to 17.

**Fired when:** a person has to reverse a write (the key drops one level, the cause is written down, a second reversal ends the role). The Technical Lead says the board got noisier. Accepted unchanged under 80 percent two weeks running.

## 10. Verification

Walked 2026-12-07 against `audit/03` and `audit/05`. The backfill is `BACKFILL_2026-12-07.md`.

1. **KAES purchase order 12-03, board still PROVISIONAL and No PO four days later (03 rows 1, 2).** Partial, fixed. `CHAINS.md` has no purchase order kind, so an intake miss would hide it. Fix: T4 reads the board text every run and needs no event kind. In `LIVE`: signed update 12-03 at 18:50, name and description at A3. The Status ask needs the PO number on a firm-sent document, which came with invoice 84142 on 12-07. Until then the update stands alone. For `ops-architect`: add a purchase order kind.
2. **Sprint 4.4 created 7 days late by copying 4.3 (03 row 30).** Partial. T3 fires 11-24 at 05:50 and sits in Dated and at risk each morning. The group still waits for a yes, by design. The copy defect is not this role's to settle: `sprint-planning` copies open rows and deletes duplicates, and delete is A4 here. The role proposes move. The Technical Lead decides.
3. **Main-workspace false negative.** Pass. Step 2 enumerates by GraphQL with `state: all` and reads item change, not `board.updated_at`. Run 2026-12-07 18:10: 43 workspaces, 413 boards, 5 boards changed since 11-16, 3 of them project boards, all in the map.
4. **Sum Hydration kickoff read 11/16 for 14 days after it was held 11-23 (03 rows 4, 5).** Partial, fixed. The deck mail of 11-23 12:23 confirms the meeting: update that evening, Done and due date as an A2 ask. The date also lived in the item name, and a rename is task content. Fix: `board.name` is A3 and travels in the same block. T1 had flagged the row since 11-10.
5. **Copy drift: the LeMans MSA row and the $12,500 invoice row copied forward after events overtook them (05 section 3, 03 row 8).** Partial. T5 lists the pairs and T2 catches the LeMans hold. The role deletes nothing. Three rows for one fact stay until the move rule is agreed.

**Scope violations caught while verifying.** A draft proposed owners for unowned rows: removed, the role states the gap only. A Brewer budget date from a partner chat: one internal source, update only. Slate launch timing from a meeting summary: no second source, no write.

**Contradictions carried to the Operations Lead.** (a) `OPS_OS.md` section 5 and `CHAINS.md` C5 and C7 put a new item at A2, and C5 has this role propose a board. The settled rule here is A3 for an item, A4 for a board. (b) `CHAINS.md` has a recorder write an event to the ledger. `OPS_OS.md` section 7 names only intake and scribe as ledger writers. This spec uses a `## Handoffs` section. (c) `sprint-planning` writes the same board under the same login, unsigned, and names `status_14` as bucket status while the KAES summary uses `color_mksd6qg0`. One writer per system is not yet true. (d) Audit 03 counts 274 blank statuses as a gap. By `sprint-planning`, blank means not started.

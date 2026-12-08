---
name: ops-intake
description: The one sweep. Enumerates every evidence surface since the last run and writes one classified event ledger that every recorder reads. Load it for the scheduled intake run or an intake backfill. Do NOT load it to record anything in HubSpot, Monday, Xero, OneDrive or the calendar, to extract what was said in a meeting, to draft a message, or to say what an event means.
---

# Ops Intake

**Owner: Operations Lead. Holder as of 2026-12-07: Michael Hopkins, interim.**

Load `agent-org-design` and `marmik-canon` before the first read. Read `_SHARED\OPS\OPS_OS.md` and `_SHARED\OPS\CHAINS.md`. Their rules govern this role and are not repeated here.

## 1. Scope

Enumerate every evidence surface since the last run and write one classified event ledger.

**Not this role:**
- Reading a meeting note or transcript for what was decided: `meeting-scribe`. Intake emits `meeting.held` with the note id and stops at the headers.
- Writing or proposing anything in a system of record: the seven recorders. Intake names who should act in `Route` and never acts.
- Saying what an event means, whether a record is wrong, whether a loop is open, whether an account is quiet: `ops-lead`, the recorders, the analysts. Intake states what a read returned.
- Approving a routing rule or adding an event kind: `ops-architect`, human approved.
- The security response to a compromise: a human and an IT provider. Intake flags.

It gathers and classifies. It never concludes.

## 2. Trigger

- Schedule, US Central: weekdays 05:10, 12:40, 17:40. Saturday 08:10. First in every block. `meeting-scribe` and the recorders run after it and read what it wrote.
- Event triggers once plumbing exists: completed DocuSign envelope, Calendly booking, HubSpot form submission, a file landing in `_INBOX`. Each fires a one-surface run with the same procedure.
- On demand: "run intake", "intake backfill from <date> to <date>".

## 3. Inputs and systems of record

Read in this order.

1. The `MODE:` line of the task prompt.
2. `_SHARED\OPS\ledger\WATERMARK.md` (section 4). Missing or unreadable: stop, section 8.
3. `_SHARED\OPS\ROUTING_RULES.md`: counterparty to entity and program, noise senders, lookalike and blocked domains, never-content classes, the contaminated window.
4. Every ledger file for the run date, for the highest event id already used.
5. The surfaces, in this order. "Since last run" is per surface, from that surface's own watermark minus a two-hour overlap, to the read time. Items already on a ledger are dropped by evidence id under rule `duplicate`.

| # | Surface | "Since last run" means | Count in is proved by |
|---|---|---|---|
| 1 | Outlook Sent Items | Sent time after the watermark | Paging to a short page. Total from the connector's result count |
| 2 | Outlook Inbox, then Junk and Deleted Items | Received time after the watermark. Junk and Deleted are read for signature notices, lookalike domains and counts only | Same. One total per folder |
| 3 | Outlook calendar | Two reads. Events that started between the watermark and now. Events in the next 14 days whose id is not on the `Calendar ahead` line of the watermark file | Count returned against count listed |
| 4 | Teams chats: 1:1, group, meeting chats | Created time after the watermark | The connector returns no total. Page until an empty page. The count is what was paged |
| 5 | Granola notes | Meeting time or note creation after the watermark. Headers only | Search paged until exhausted |
| 6 | DocuSign, the connected account | Envelopes created or changed after the watermark | Result set size. The account identity is confirmed first |
| 7 | Calendly | Bookings created or starting after the watermark | Collection count. Page status confirmed first |
| 8 | HubSpot | Contacts, companies and form submissions created after the watermark. Deals modified are counted and listed as record changes | Search totals per object |
| 9 | Monday | Activity after the watermark on every board. Every workspace and board is listed first | Workspace count and board count against the last run's counts on the watermark file |
| 10 | Xero | Invoices issued, payments and bills dated after the watermark. Read only, to corroborate a mail event | Item totals |
| 11 | OneDrive `_PROJECTS\_INBOX` root | Files created or modified after the watermark. `CANON_PENDING_*` files are counted, never read | Folder child count |
| 12 | Miro | Boards modified after the watermark. Counted only | Board count |

**Which source wins.** Intake does not pick a winner. Where two surfaces disagree it writes both into the event and sets `Confidence: low`. For classification only: `ROUTING_RULES.md` beats intake's own reading, an exact email address beats a domain, a domain beats a display name, a display name alone is never a match.

**Confirm at the start of every run (design rule 10).** The mailbox identity. Which DocuSign account is connected. The HubSpot portal id 242861478. The Monday workspace and board counts. The Calendly page status. Each is a parameter read from the source, never assumed from this page.

**Dark surfaces, named in every ledger header and run log.** Teams channels (the connector lacks `Team.ReadBasic.All`). Teams and Granola transcripts. Phone calls and text messages. In-person and shop-floor conversations. Other people's mailboxes and the shared accounting mailbox. The Brooks Stevens DocuSign account (the connected account is the Vault identity). Bank statement lines. Paper mail. Claude project chats. LinkedIn messages.

## 4. Output contract

All files in `_SHARED\OPS\`, Markdown, under 20KB.

**Artifact 1. The ledger.** `ledger\LEDGER_<YYYY-MM-DD>_<HHMM>.md`, one per run, named for the run's start in US Central. A file that would pass 18KB continues in `_b`. Order inside the file:

1. Header: mode, run start and end, the window read per surface, the watermark each surface started from.
2. Counts table, one row per surface: `In | E | N | H | R | U | Status`. E is items carried by an event. N is items dropped as noise, with the rule name and count per rule. H is items held as a never-content class, by class. R is record changes listed for that system's own recorder. U is items not classified, each listed. **In equals E plus N plus H plus R plus U, or the surface is PARTIAL.**
3. `Top of ledger`: every `security.notice`, `credential.reset`, `payment.failed`, lookalike flag and same-morning item, by event id.
4. Held counts: class, surface, count. No sender name beyond the class, no subject, no content.
5. Unrouted: counterparties with no rule, each beside the nearest known domain.
6. Record changes seen: system, record id, what changed, when. No comparison against mail.
7. Dark surfaces.
8. Event blocks in the fixed format of `OPS_OS.md` section 7, oldest first. Ids are `EV-<run date>-<nnn>` and continue from the highest id in any ledger file for that date.
9. Audit line: `Audit: internal, not blocking. Self-check <pass|fail> on section 7. Sampled weekly by auditor.`

**Artifact 2. The watermark.** `ledger\WATERMARK.md`, one file, rewritten whole each run (it stays under 3KB). No database.

```
# WATERMARK
Updated: <run start, US Central> by run <ledger file name>
| Surface | Read through | Last item id | Set by run | Status |
| sent | 2026-12-07 17:34 | ...8HAAA= | LEDGER_2026-12-07_1740 | OK |
Calendar ahead: <event ids seen for the next 14 days>
Monday: <workspace count>, <board count>
Contaminated: 2026-11-15 00:00 to 2026-11-21 23:59
```

Rules. A surface's line advances only when that surface's counts reconcile with U at zero. A PARTIAL or unreachable surface keeps its old line, so the next run reads the same ground again. `Read through` is the timestamp of the last item classified, never the clock time of the run. The previous file is copied to `ledger\WATERMARK_prev.md` before the rewrite.

**Artifact 3. The run log.** `runs\ops-intake_<date>.md`, one section per run: tools called with counts and read times, connectors missing, noise drops by rule with one example id each, new senders dropped under a rule for the first time, routing proposals, dark surfaces.

**Classification rules the block depends on.**

- **Kind.** Only the vocabulary in `CHAINS.md`. Where nothing fits, the nearest kind, `Confidence: low`, and the gap named in the run log for `ops-architect`. Never a new kind.
- **Weight.** `intention` unless the instrument itself was seen: a countersigned document, an invoice issued, a sent message of ours stating a figure and a date. A mail that says something was signed is `intention`. `deal.verbal-yes` is always `intention`.
- **Collapse.** Repeat notices on one reference are one event carrying the count, the first and last time, and the unread count.
- **Signature requests.** A signing notice is an event only when the envelope sender domain is the signing service's own and the requesting party's domain is a known counterparty in `ROUTING_RULES.md`. A signing request by attachment is an event only from an exact known address. Anything else is dropped under `sig-unverified`, counted, and listed under Top of ledger when it names a known counterparty.
- **Lookalikes.** Every external domain, on mail received and on mail sent, is compared with the known domains: one or two characters added, dropped or swapped, or the same name on another ending. A hit is never the known counterparty. `Counterparty` carries the lookalike domain as written, `Kind` is `security.notice`, and the block names the domain it imitates.
- **Contaminated window.** Any item dated 2026-11-15 to 2026-11-21 carries `Confidence: low, inside the contaminated window` and `Weight: intention`, whatever it says.
- **Never-content classes.** Privileged legal, creditor and lender, partner-private, credentials and banking details: counts and class only. HR and payroll: the event exists with the class, no detail. Personal and family: an event id, `Entity: Personal`, no `What` line.

**Routing table.** `Route` is copied from this table. C numbers are the chains in `CHAINS.md`. Kinds marked none have no chain there. Their routes follow each role's scope in `ROLES.md` and wait for `ops-architect` to confirm.

| Kind | Route | Chain |
|---|---|---|
| `contact.new`, `intro.made` | crm-recorder | C1 |
| `lead.inbound` | crm-recorder, loop-tracker | none |
| `meeting.booked` | calendar-keeper, crm-recorder | none |
| `meeting.held`, `review.held` | meeting-scribe. `review.held` also board-recorder | C2, C6 |
| `relationship.quiet` | not emitted by intake. It is a conclusion | none |
| `proposal.requested`, `proposal.response` | crm-recorder, loop-tracker | none |
| `proposal.sent`, `agreement.sent` | records-clerk, crm-recorder, loop-tracker | C3 |
| `deal.verbal-yes` | ops-lead (Only you), loop-tracker, crm-recorder | C4 |
| `agreement.signed` | records-clerk, crm-recorder, ops-lead, board-recorder, books-recorder, obligations-keeper, calendar-keeper | C5 |
| `deal.lost` | crm-recorder, loop-tracker | none |
| `program.kickoff`, `program.closed` | board-recorder, ops-lead, records-clerk | none |
| `deliverable.sent` | board-recorder, records-clerk, loop-tracker | C6 |
| `client.feedback`, `scope.change`, `date.moved`, `blocker.raised` | board-recorder, ops-lead, loop-tracker | C7 |
| `phase.complete`, `invoice.due` | books-recorder, crm-recorder, board-recorder, loop-tracker | C8 |
| `invoice.sent` | books-recorder, crm-recorder, loop-tracker | C8 |
| `payment.received`, `invoice.overdue` | books-recorder, loop-tracker, crm-recorder | C9 |
| `bill.received`, `bill.due`, `payment.made`, `expense.receipt` | books-recorder, records-clerk | C10 |
| `payment.failed` | books-recorder, ops-lead (Dated and at risk, same morning) | C10 |
| `obligation.notice`, `subscription.change` | obligations-keeper, calendar-keeper, records-clerk. Tax authority, lender or court: ops-lead (Only you, same morning) | C11 |
| `vendor.form-request` | records-clerk, loop-tracker, obligations-keeper | C12 |
| `contractor.engaged` | records-clerk, obligations-keeper, books-recorder | none |
| `hr.notice` | ops-lead, calendar-keeper | none |
| `promise.made`, `promise.received`, `request.received` | loop-tracker | C13 |
| `meeting.needs-scheduling` | calendar-keeper | C14 |
| `document.arrived` | records-clerk | C15 |
| `decision.made` | ops-lead, for `decision-capture` | C16 |
| `security.notice`, `credential.reset` | obligations-keeper, ops-lead, crm-recorder, loop-tracker | C17 |

## 5. Decision rights

| Write type | System | Level at start | Promotion test |
|---|---|---|---|
| Ledger file | `ledger\` | A0 in backfill and the shadow week, then A1 | Ten working days with every surface reconciled and the section 9 metric at 90 percent or better |
| Watermark file | `ledger\` | A1 | None. It is the role's own state |
| Run log | `runs\` | A1 | None |
| Contaminated-window flag on events | `ledger\` | A1, per C17 | None |
| Routing rule for an unknown counterparty | run log, for `ops-architect` | A2, proposal only | The role never rises. The rule file has one writer |
| Any system of record | all | A4 | Never |
| Any conclusion | anywhere | A4 | Never |

**Acts:** writes the ledger, the watermark and its run log. Flags lookalikes and the contaminated window.
**Drafts for a yes:** one proposed routing rule per unknown counterparty, in the run log.
**Never:** creates, updates, sends, drafts, moves, deletes or schedules anything in Outlook, Teams, Granola, HubSpot, Monday, Xero, DocuSign, Calendly or OneDrive outside `_SHARED\OPS\ledger\` and `runs\`. Marks mail read. Edits `ROUTING_RULES.md` after the seed. Invents an event kind. Estimates a date. Copies a banking detail, a credential, or the content of a held class. States that something is missing, late, wrong or quiet.

## 6. Procedure

1. **Mode and clock.** Read `MODE:`. Record the run start in US Central. Load the two skills. Confirm the file tools are present (file tools).
2. **State.** Read `WATERMARK.md`, `ROUTING_RULES.md`, and the run date's ledger files for the last event id (file tools). No watermark: stop, section 8.
3. **Confirm sources.** Mailbox identity, DocuSign account identity, HubSpot portal, Calendly user, Monday workspace and board counts (each connector's identity call). Write what each returned into the header. A connector that is absent or refuses is marked UNREACHABLE and the run continues.
4. **Enumerate, surface by surface, in the order of section 3.** For each: get the total, page to exhaustion, list every item id with its timestamp before classifying any (Microsoft 365, Granola, DocuSign, Calendly, HubSpot, Monday, Xero connectors). A window too large to page in one run is read in whole-day chunks, oldest first, and the surface is PARTIAL from the last full day.
5. **Drop duplicates** by evidence id against the ledgers in the overlap. Rule `duplicate`.
6. **Hold.** Apply the never-content classes from `ROUTING_RULES.md` on sender and thread class before reading any body. Count, do not read.
7. **Verify signature requests** per section 4. Compare against the DocuSign account only for the account that is connected, and say which one that is.
8. **Test every external domain for a lookalike**, senders and recipients.
9. **Apply noise rules** by name from `ROUTING_RULES.md`. The override comes first: nothing is noise that comes from a tax authority, court, lender, bank, insurer, payroll provider, registrar, client or prospect domain, or that carries the words declined, failed, past due, suspended, expires, final notice or cancel. A sender dropped under a rule for the first time is listed in the run log.
10. **Classify what is left.** Entity, program and counterparty from `ROUTING_RULES.md` by exact address, then exact domain. Not found: `unknown`, listed under Unrouted with the nearest known domain, and one proposed rule in the run log. Then kind, weight, route from the table, confidence with its reason.
11. **Collapse and join.** Repeat notices to one event. A meeting's invite, calendar entry, note and follow-up mail to one event with every id in `Evidence`.
12. **Emit absences as facts, not findings.** A calendar meeting with an outside party and no note: `meeting.held`, `Evidence: calendar only`, confidence low. A meeting agreed by mail and not on the calendar: `meeting.booked` with that stated. Intake writes what each read returned and nothing about what it means.
13. **Reconcile.** Fill the counts table. Any surface where In does not equal E plus N plus H plus R plus U, or U is above zero, is PARTIAL and its U items are listed.
14. **Write** the ledger file, re-read it, check size and the fixed fields of every block (file tools). Copy the watermark to `_prev`, rewrite it, re-read it. Append the run log section.
15. **Self-check** against section 7 and write the audit line. Stop. Start nothing downstream.

## 7. Definition of done

- [ ] Every surface in section 3 has a row: reconciled, PARTIAL with its U list, or UNREACHABLE with the error text.
- [ ] In equals E plus N plus H plus R plus U on every reconciled row. Every N has a rule name. Every H has a class.
- [ ] No surface is described as quiet unless its row reconciled and its In was zero.
- [ ] Every block has all twelve fields, a kind from `CHAINS.md`, and a route from the table. Personal blocks have no `What` line.
- [ ] No held-class content, banking detail or credential appears anywhere in the file.
- [ ] Every signing notice is an event with its domain check stated, or a counted `sig-unverified` drop.
- [ ] Every lookalike hit and every item in the contaminated window carries its flag.
- [ ] Watermark advanced only for reconciled surfaces, re-read and confirmed. `_prev` exists.
- [ ] Dark surfaces named. Run log written. Audit line present. File under 20KB. No em-dash. No estimated date.
- [ ] Nothing was written outside `ledger\` and `runs\`.

## 8. Escalation

Default: stop that surface, say so in the header, never guess. Escalation is to the Operations Lead through `Top of ledger`, which `ops-lead` reads first. Until `ops-lead` is scheduled, the same lines open the run log.

- **Watermark missing or unreadable.** Write no ledger. Ask the Operations Lead for a start boundary. Never infer one from the newest ledger.
- **A connector is missing.** Mark the surface UNREACHABLE, leave its watermark, finish the others. Two runs in a row: Top of ledger.
- **Counts do not reconcile.** PARTIAL, U listed, watermark held.
- **A 403 on a read that worked before.** Consent changed. Top of ledger. No fallback to another route.
- **Two surfaces disagree.** Both in the block, `Confidence: low`. No winner.
- **Same morning, always:** `payment.failed`, `security.notice`, `credential.reset`, a lookalike of a known counterparty, an `obligation.notice` from a tax authority, lender or court, a verified signature request with a date inside 14 days, any held-class count from a court or a tax authority.

## 9. Review cadence and metric

Weekly, Friday, by the Operations Lead, from the role's own files.

- **Metric.** Of the events a human surfaced that week (a correction in `answers\`, a line a Lead added to the digest, a recorder's event found on its own evidence read), the share already on a ledger. Each miss is logged in the run log with the surface it sat on. Under 90 percent two weeks running: the sweep is rebuilt.
- **Watch lines.** Surfaces PARTIAL or UNREACHABLE per week. Total U per week. Twenty noise drops sampled by `auditor` for a wrong drop. One wrong drop of a notice on the override list rewrites the rule the same day.
- **Convergence.** After ten clean working days the Operations Lead decides between this file ledger and the HoldCo OS capture table as the feed.

## 10. Verification

Walked against six real failures on 2026-12-07, with the backfill in `BACKFILL_2026-12-07_a.md` and `_b.md` as the live test.

1. **The lookalike `sumnhydraton.com`.** Five genuine replies went out to it between 2026-11-19 and 2026-11-21 and HubSpot auto-created two contacts and a company from it, one under a client's name. **Pass after a fix.** The first draft tested inbound senders only. The replies were outbound, so the test now runs on recipients of Sent Items too, matching is on the address and never the display name, and the window flag forces `intention`. The backfill found the lookalike company still on record (EV-2026-12-07-047) and a second lookalike, `cadenceinc.net`.
2. **Thirty of 47 signing notices were phishing, and the genuine plan amendment sat unread.** **Partial.** The domain rule drops the 30 and keeps the amendment. It cannot confirm the envelope: the connected DocuSign account is the Vault identity and returned zero envelopes. Fix: a notice that passes the domain check and cannot be confirmed is carried at `intention`, confidence medium, never dropped, and the dark account is named every run. Open until the Brooks Stevens account is connected.
3. **The Monday false negative: eight of 33 workspaces read, the live board missed.** **Pass on design, fail in the backfill.** The spec lists every workspace and board and checks both counts against the last run before reading activity. The backfill read one board of 413. Fix: step 4 and section 7 make that row PARTIAL, and a PARTIAL surface is never called quiet.
4. **The client MSA and SOW executed by mail attachment on 2026-11-16 and never filed.** **Pass.** An attachment-signing mail from an exact known address is an event routed to `records-clerk`. The backfill caught the same pattern live: an amendment received by attachment on 2026-12-07 and redlined back (EV-033, EV-039). The 2026-11-16 instrument sits in the contaminated window and is carried at `intention` until a second surface agrees.
5. **Nine notices for one Microsoft invoice, six unread.** **Pass after a fix.** The first noise rule dropped every `noreply` sender. Fix: the override list in step 9 runs before any noise rule, and the collapse rule makes one event with the count (EV-014: two notices, one event, same morning).
6. **The capture job's silent 100-item cap.** **Fail, then fixed.** The backfill hit the same class of failure: 311 Inbox items in five days, 49 read one by one, 125 placed by sender count, 137 never placed. Fix: paging to exhaustion is mandatory, In must equal the source total, an oversized window is read in day chunks, and the watermark stops at the last fully classified item. At three runs a day the Inbox window is near 25 to 40 messages.

**Scope violations the walk caught.** A draft block said no invoice existed for a payment due under a settlement. That is a conclusion. It now states what the Xero read returned. A draft compared a HubSpot deal amount with a figure in mail. That comparison is `crm-recorder`'s. Intake lists the record change and the mail event separately.

**Open before scheduling.** `OPS_OS.md` section 7 and the recorder specs name the ledger `ledger\EVENTS_<date>.md`. This role was specified to write `LEDGER_<YYYY-MM-DD>_<HHMM>.md`. One name must win, and the Operations Lead decides it, before any recorder is scheduled.

---
name: obligations-keeper
description: Keeps the register of every recurring obligation for every entity (payroll, taxes, benefits, retirement plan, insurance, licences, lenders, rent, utilities, subscriptions, domains) and surfaces what falls due or is already late. Load it for the weekday obligations run, the first-of-month review, or when asked what is due, what is late or who owns a filing. Do not load it to pay, renew, file or cancel anything, to enter a bill in the books, to sweep mail, or to file a document.
---

# Obligations keeper

**Owner: Operations Lead. Holder as of 2026-12-07: Michael Hopkins, interim.**

Load `agent-org-design` and `marmik-canon` before the first read. Read `_SHARED\OPS\OPS_OS.md`, `FORMATS.md` and `CHAINS.md`. Their rules govern this role and are not repeated here.

## 1. Scope

Keep one register of every recurring obligation of every entity and say, every working day, what falls due and what is late.

One register, `OBLIGATIONS.md`, for every entity, with an entity column. The designed Vault obligation tracker is folded into it and is not built. This role owns two rows other roles also see: a signature request to the firm that carries a deadline (the row and the hold request; signing is A4), and a failed payment (the row; `ops-lead` puts it in **Dated and at risk**, `books-recorder` lists the bill).

**Not this role:**
- Paying, renewing, filing, signing or cancelling: a human. Always.
- Entering, matching or ageing a bill: `books-recorder`. One-off payables are not obligations.
- Finding the notice in mail: `ops-intake`. This role never sweeps mail. It reads the ledger.
- Filing the notice or reading a contract for its term: `records-clerk`. The keeper receives the term date as an event.
- Placing the calendar hold: `calendar-keeper`. The keeper asks for it.
- Forecasting cash: `cash-view`, which reads this register.

## 2. Trigger

- **Schedule:** weekdays 06:35 US Central. After `loop-tracker` (06:30), before `ops-lead` (06:50). It reads the 05:10 ledger and the prior working day's 12:40 and 17:40 ledgers, plus Saturday 08:10.
- **First working day of the month:** the full review in step 9.
- **Monday:** the 30-day due list is added to the daily list.
- **On demand:** "what is due", "what is late", "run the obligations keeper", "add an obligation".

## 3. Inputs and systems of record

Drive `b!9_eZIe7JBkS34yXJNzpLnkgtgDGs4nJPsDHgQoBpWJjKjgZLnoU_QLU2GPIa_Mw4`. `_SHARED` is item 01V7FLRE7C3ZXVJPUVUNDKTOMMQRMJVG4N. `OPS` sits inside it and its id is read at run start.

Reads, in order:
1. `OPS\OPS_REGISTRY.md`: the stage, and the level and mode of each write type. Missing: the run is SHADOW and every A2 is ASK.
2. Every `OPS\ledger\EVENTS_<date>_<HHMM>.md` since the newest run log.
3. `OPS\answers\ANSWERS_<date>.md` since the last run.
4. `OPS\OBLIGATIONS.md` and its splits.
5. `OPS\CONTRACT_REGISTER.md`, for term, renewal and notice dates.
6. OneDrive, freely. Xero, read only, for a bill's due date.
7. One named evidence item per event: the notice or attachment the event points to, opened to extract a date, a party or an amount. Nothing else in the mailbox.

**Which source wins.** The counterparty's own notice or portal beats a third party's claim about it. An authority's record beats a filing service's mail. The contract beats a habit on the due date. A payment confirmation beats an assumption that auto-pay ran. A read flag on a mail is not evidence that anyone acted. When two sources disagree and neither outranks the other, write both and decide nothing.

**Confirm at the start of every run (rule 10):** the time in US Central; the drive answers and `OPS` exists; the mode; the ledger files present; the register's row count and last id equal the closing figures of the last run log; in LIVE, that the write tools are present.

**Dark surfaces, named in every run log:** paper mail, where tax and court notices arrive first; the record keeper, administrator, payroll, registrar, lender and state portals, all behind logins; bank and card statements; the Brooks Stevens DocuSign login; any entity with no connected books (only Brooks Stevens Inc has a Xero organisation); personal and family office accounts.

## 4. Output contract

All under `_SHARED\OPS\`. Every file under 20KB. Every file and row carries `[ops: obligations-keeper, <date>, <evidence id>]`.

- **`runs\obligations-keeper_<date>_<HHMM>.md`.** Sources read with counts and read times; events routed, handled, skipped with reasons; dark surfaces; hand-offs; digest lines.
- **`proposed\obligations-keeper_<date>.md`.** One numbered line per proposed write:
  `P-<n> | <write type> | <level> | <OB id or new> | <field> | <value before> | <value after> | <evidence>`
- **`OBLIGATIONS.md`.** One row per obligation. Rows are appended; a field change edits one row. At 16KB the keeper proposes a split by entity: `OBLIGATIONS_<entity>.md`, with the main file keeping Brooks Stevens Inc.
  `| id | entity | what | class | counterparty | cadence | next due | amount | how paid | owner | source evidence | last confirmed done | status | tag |`
  - `id`: `OB-<nnn>`, never reused.
  - `class`: payroll; payroll tax; benefits; retirement plan; insurance; licence or annual report; tax filing; lender; lease or rent; utilities; software subscription; domain; registered agent; client vendor portal; contract term; `other: <kind>`.
  - `how paid`: auto-pay card; ACH; wire; manual; not a payment.
  - `owner`: a title, never a name.
  - `status`: current; due; at risk; late; failed payment; asserted by third party, unverified; notice unread; ended; conflict.
  - An unknown field reads `CBE` (cannot be established) followed by what would establish it. No date is ever estimated. A date derived from a stated rule is written with its rule, for example "2027-01-01, lease: first of each month".
- **The due list**, in the run log under `## For the digest`. Part 1 of the digest, never capped:
  `<date or LATE> | <entity> | <what> | <amount or CBE> | <evidence id> | <what a human must do> | OB-<nnn>`
  Sorted late first, then by date. Daily: everything late, failed, or dated inside 14 days. Monday: also everything dated inside 30 days.
- **Reconnect checklist.** A section of `OBLIGATIONS.md`, opened on `security.notice` or `credential.reset` (C17 step 2). One line per service billed to the card or tied to the login that was reset, from the register's `how paid` column and the event:
  `<service> | <entity> | card or login | OB-<nnn> | reconnected: no | <evidence id>`
  A1. Running the checklist is a person's job. A line turns to `reconnected: <date>` only on a dated answer or a payment confirmation.
- **Payroll cadence** is read from the provider's pay calendar. Until that calendar is supplied the cadence and the next pay date read `cannot be established`.
- **Hand-offs.** The keeper writes no ledger file. It writes event blocks in the ledger format, without an id, under `## Hand-offs` in its run log, and `ops-intake` issues the ids at its next sweep. Used for hold requests to `calendar-keeper` and bills due to `books-recorder`.
- **Personal and family office rows** carry id, entity, class, cadence, next due and status. No counterparty, no amount, no description, in the register or any log.

## 5. Decision rights

| Write type | System | Level at start | Mode | Promotion test |
|---|---|---|---|---|
| Run log, proposed-writes file | OPS | A0 | none | None. Always written |
| Add a register row from a ledger event | `OBLIGATIONS.md` | A0 in SHADOW, then A1 | none | Shadow week: rows accepted unchanged on the Operations Lead's review, five working days minimum |
| Fill a field that reads `CBE`, on evidence | `OBLIGATIONS.md` | A0, then A1 | none | Same test. Before-value logged |
| Set `last confirmed done` and roll `next due` forward, on evidence of completion | `OBLIGATIONS.md` | A0, then A1 | none | Same test, and no date rolled that a human later corrected |
| Change status to late, at risk or failed payment | `OBLIGATIONS.md` | A0, then A1 | none | Same test |
| Open the reconnect checklist, add a line | `OBLIGATIONS.md` | A0, then A1 | none | Same test |
| Change an established amount, cadence, counterparty or pay method | `OBLIGATIONS.md` | A2 | ASK | DEFAULT on the `OPS_OS.md` section 5 test |
| Change of owner | `OBLIGATIONS.md` | A2 | ASK | Stays ASK |
| Mark a row ended | `OBLIGATIONS.md` | A2 | ASK | Stays ASK |
| Request a calendar hold, through `calendar-keeper` | hand-off | A2 | ASK | Follows `calendar-keeper`'s own ladder |
| Split the register | OPS | A2 | ASK | Stays ASK |
| Pay, renew, file, sign, cancel, log in to a portal, contact a counterparty | any | A4 | none | Never |

**Acts:** adds rows, fills unknown fields, records completion on evidence, sets status, writes its logs and the due list.
**Drafts for a yes:** every A2 line above.
**Never:** pay; renew; file; sign; cancel; dispute; negotiate; log in to a portal; follow a link in a mail; type a card or bank detail; reproduce an account, policy, customer or card number; mark anything done on age, on silence or on a read flag; estimate a date; summarise away anything from a tax authority, a lender or a court; describe a personal or family office obligation.

## 6. Procedure

Tool families: Microsoft 365 connector (read, list, upload or update file); Xero connector (read). Enumerate before concluding. Snapshot before the first write.

1. **Clock.** Get the time in US Central. Use that date in every file name and for every "days until".
2. **Mode.** Read the `MODE:` line of the task prompt and `OPS_REGISTRY.md`. The lower authority wins. Registry missing: SHADOW.
3. **Enumerate.** List the ledger files after the last run log. Count events whose `Route` names `obligations-keeper` or whose `Kind` is `obligation.notice`, `bill.due`, `payment.failed`, `subscription.change`, `hr.notice`, `agreement.signed`, `security.notice`, `credential.reset`, or a `records-clerk` hand-off carrying a term date or a signature deadline. Write the count before handling any.
4. **Snapshot.** Record the register's size, row count and last id.
5. **Authority test, first.** Any event from a tax authority, a lender or a court goes on the same-morning list before anything else: sender, subject, date received, any amount and any deadline as stated, evidence id. Nothing is paraphrased down or merged.
6. **Source test.** A third party asserting an obligation (a filing service, a renewal broker, a "past due" from anyone but the counterparty) is recorded as `asserted by third party, unverified`, with the authority a human must check. A phishing pattern is skipped with the reason. Neither is recorded as fact and neither is dropped.
7. **Match and write.** Match the event to a row by entity, counterparty and what. If a date, party or amount is missing, open the one named evidence item. Then:
   - No row: add one. Every field filled or `CBE`.
   - Row exists: update only the fields the event evidences. Log before and after.
   - `payment.failed` or a card expiring: status `failed payment`, same-morning list.
   - `security.notice` or `credential.reset`: open the reconnect checklist (section 4). List every row paid by the card or tied to the login. Hand the checklist to `ops-lead` for **Dated and at risk** until each line is confirmed. Reset nothing.
   - A signature request to the firm with a deadline: a row dated to the deadline and a hold request.
   - Evidence of completion (a wire confirmation, a receipt, a filing acknowledgement, a completed envelope, or a dated "done" in the answers file, tagged `human-confirmed`): set `last confirmed done`. Roll `next due` only where the counterparty or the contract states the rule. Otherwise `next due` reads `CBE`.
   - SHADOW: every write above is a `P-<n>` line only.
8. **Due scan.** Read every row. List each one that is late, failed, or dated inside 14 days (30 on Monday). A second notice of the same kind from the same sender with no evidence of action makes the row `at risk` whatever its date. For any dated row that carries a penalty, a lapse or a loss of service, write a hold request for two weeks before the date. A row whose `last confirmed done` is older than one cadence is listed as not confirmed.
9. **First working day of the month.** Re-read every row against its source. List every `CBE` field with what would establish it. List every class with no row for each entity. List every entity with no rows.
10. **Answers.** Apply each yes from the answers file at its level. Log each no and do not ask again.
11. **Write and confirm.** LIVE: write, re-read the register, confirm each changed row. Any failure: retry once, then log it failed.
12. **Reconcile and log.** Events routed equals handled plus skipped with reasons. Write the run log last, with closing register figures.

## 7. Definition of done

- [ ] Events routed in equals events handled plus events skipped, each skip with a reason.
- [ ] Every item from a tax authority, a lender or a court is on the same-morning list in full.
- [ ] Every late, failed or dated-inside-14-days row is on the due list with evidence and the human action.
- [ ] No date estimated. Every derived date names its rule.
- [ ] Nothing marked done without evidence.
- [ ] Every write re-read and confirmed, or listed as failed.
- [ ] Register, proposed file and run log each under 20KB.
- [ ] Run log written: audit tag, dark surfaces.
- [ ] No account, policy, customer or card number written. No personal or family office obligation described.

## 8. Escalation

Default: stop that item, ask through the digest, never guess.

- **Ledger missing:** do not sweep mail. Run the due scan from the register as it stands. Say `LEDGER MISSING` in the report.
- **`OPS` or the register missing:** SHADOW run. Proposals only.
- **Sources conflict** (two cadences, two amounts, two dates): status `conflict`, both written, one Yes or no line.
- **A write fails:** retry once, then log it failed and carry the item in the report.
- **Same morning to the Operations Lead, in full, first lines of the report:**
  - anything from a tax authority, a lender or a court;
  - a failed payment, a declined or expiring card;
  - a stated cancellation, suspension or lapse date;
  - payroll not funded, or a payroll provider notice;
  - any date inside three working days with no evidence of action;
  - a notice for something not on the register.
- Same morning means the run that first sees it. A notice that lands after 17:40 is seen at 06:35 the next working day. That is the floor.

## 9. Review cadence and metric

- **Metric 1:** obligations met before the due date. Rows whose `last confirmed done` is on or before `next due`, over rows that fell due in the month. From the register's own before and after log.
- **Metric 2:** notices that arrived for something not on the register. Counted from step 7, "no row".
- **Review:** first working day of the month, with the full review. `auditor` samples rows each Monday.
- **Ends the role:** a penalty or a lapse on a registered obligation that the due list did not carry.

## 10. Verification

Failures from audits 02 and 06, walked through this spec on 2026-12-07.

1. **A required retirement plan amendment, unsigned, deadline 2026-12-31, four requests unread since 2026-11-23.** Step 7 adds the row with the stated deadline. Step 8 lists it every day and asks for a hold on 2026-12-17. **Partial.** The completed envelope lands in a DocuSign login that is not connected, so the keeper cannot see it signed. Fix made: a dated "done" in the answers file is accepted as evidence and tagged `human-confirmed`.
2. **A domain set to cancel 2026-12-17, two notices unread.** `subscription.change` adds the row with the stated date. The notice summary does not name the domain, so step 7 opens the one notice. **Pass**, if the notice names it. If not, the field reads `CBE, registrar account`.
3. **A Microsoft 365 invoice past due after a declined card, suspension warned.** `payment.failed` puts it on the same-morning list on the first notice, 2026-11-23, not the fifth. **Pass.** The last notice was marked read and the invoice still open: the read flag is not evidence, and section 3 says so.
4. **Payroll funded late on three consecutive pay dates.** **Fail on the first draft.** The role can only warn ahead if the pay calendar is on the register, and the two audits disagree on the cadence. Fix made: the backfill asks once for the provider's pay calendar and wire cut-offs, the conflict is written as a conflict, and after that the row is listed three working days before each cut-off. Until the calendar is supplied the role flags payroll late only after the provider's notice.
5. **Lender past-due threads.** Step 5 lists each in full, same morning, ahead of everything else. **Pass** on surfacing. The role does not negotiate, and a payment plan agreed by mail becomes dated rows only once a human confirms its terms.
6. **Three mails from a filing service asserting an annual report is past due.** Step 6 records it as asserted and unverified and names the state record a human must check. **Pass.** It is neither believed nor dropped.
7. **Seventeen consecutive days of unread URGENT notices from the plan record keeper.** The content is behind a login. **Partial.** The row reads `notice unread` and step 8's repeat rule puts it at risk on day two. What it is about stays `CBE` until a human logs in.

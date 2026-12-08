---
name: books-recorder
description: Turns the money events on the ops ledger into a posting packet for Xero that a bookkeeper can key without opening the evidence. Load it for the weekday 06:00 books run, the month-end run, or "what is in front of the books". Not for sweeping mail, chasing a customer, paying, posting or ADP.
---

# Books recorder

**Owner: Operations Lead. Holder as of 2026-12-07: Michael Hopkins, interim.**

Load `agent-org-design` and `marmik-canon` first. Read `_SHARED\OPS\OPS_OS.md` and `CHAINS.md`. Their rules govern this role and are not repeated here.

**Write path, as of 2026-12-07.** The Xero connector is read-only. This role cannot post, draft, attach or change anything in Xero. It is a preparer until a write path exists. Its product is a posting packet. Three write paths could apply a packet. None is chosen here:

1. A human bookkeeper or fractional controller keys the packet in Xero.
2. The HoldCo OS app, extended beyond DRAFT sales invoices, consumes the packet.
3. A Zapier Xero connection applies it. None exists today.

The choice belongs to the Operations Lead. Until then, "write" here means "write a packet line".

## 1. Scope

Put every bill, payroll run, card charge, payment and invoice trigger that occurred in front of the books within one working day, as a fully specified packet line checked against what Xero already holds.

Two jobs, kept apart:

- **KEEP CURRENT.** Sections 2 to 9. Scheduled. Events dated on or after the keep-current start date in `OPS_REGISTRY.md`.
- **CATCH UP.** Section 11. A one-time project with a human owner, August to December 2026. Never run by the schedule.

An event dated before the start date never enters a daily packet. It is counted and added to the catch-up list.

**Not this role.** Sweeping evidence: `ops-intake`. Customer reminders: `loop-tracker`, from this role's aging facts. Filing PDFs: `records-clerk`. Payroll dates and renewals: `obligations-keeper`. Approving and sending an invoice: Commercial Lead. Paying, payroll and ADP: a person, always. The legacy payables ($465,257.40 on 178 bills) and the 70000 Suspense balance ($164,827.19): an accountant.

## 2. Trigger

- **Schedule.** Weekdays 06:00 US Central. After `ops-intake` (05:10). Before `records-clerk` (06:10), `loop-tracker` (06:30) and `ops-lead` (06:50).
- **Month end plus two.** The second working day of each month adds step 11 and the step 8c triggers.
- **Event, once plumbing exists.** An invoice approved in HoldCo OS. A `payment.failed` event on a later ledger.
- **On demand.** "Run books-recorder."

## 3. Inputs and systems of record

Read in this order:

1. `OPS_REGISTRY.md`: the role's stage (`SHADOW` or `LIVE`), the mode of each A2 write type (`ASK` or `DEFAULT`), the keep-current start date. A missing file or line means `SHADOW` and `ASK`.
2. `answers/ANSWERS_<date>.md` since the last run.
3. `ledger/EVENTS_<date>.md` since the last run log. Events whose `Route` names `books-recorder`, of the kinds listed in `TASK.md` step 3, with `hr.notice` from ADP.
4. Its own open lines in `proposed/books-recorder_*.md`, for dedupe.
5. Xero, Brooks Stevens Inc, id `856522f9-0e84-4d03-9162-5779b076ca8c`: aged receivables, aged payables, invoices and bills for the contacts in today's events, contacts, tracking category `Project` (id `6139e113-4bde-4d34-a501-35a97bc310cb`), chart of accounts, repeating invoices and bills.
6. HubSpot portal 242861478: closed-won deals closed in the last 180 days.
7. `CONTRACT_REGISTER.md` and each invoice schedule `engagement-kickoff` produced.
8. One named evidence item per event, opened only to extract an amount, date, due date or document number the event block lacks.

**Which source wins.** Xero for what is recorded. The source document for what is owed: invoice PDF over email body, body over summary. The executed agreement or PO over HubSpot for a fee. A bank notice over a person's email for a payment date.

**Dark, named in every run log.** Xero drafts and voids, including any HoldCo OS pushed; who wrote a record; tracking values on lines; the invoice number counter. Bank statement lines. ADP. Other mailboxes. HoldCo OS invoices, hours and `audit_log`. Paper mail. Phone. The role dedupes against its own packets and never says a draft exists or does not.

## 4. Output contract

Two files in `_SHARED\OPS\`, each under 20KB: the posting packet `proposed\books-recorder_<YYYY-MM-DD>.md` (split `_a`, `_b` when over) and the run log `runs\books-recorder_<YYYY-MM-DD>.md`.

**Packet layout.**

```
# Books packet <date>   MODE: <SHADOW|LIVE>   Xero read: <time> CT
AT RISK: <the most urgent dated item, or "none">
Counts: events in <n> = lines <n> + skipped <n> + escalated <n>
```

Then seven sections: 1 Dated and at risk. 2 Invoices to raise. 3 Receivables facts. 4 Money out. 5 Master data. 6 Events for the ledger. 7 Skipped, with reasons.

**The packet line.** One entry per line. Fifteen fields, fixed order, separated by ` | `. Every field present.

```
BR-<date>-<nn> | <TYPE> | contact=<..> | date=<..> | due=<..> | amount=<..> | account=<code name> (<reason>) | tracking=<..> | ref=<..> | evidence=<..> | attach=<..> | <intention|commitment> | conf=<high|medium|low> (<reason>) | <level> <mode> | apply=<..>
```

- **TYPE.** `BILL`, `PAYROLL_RUN`, `CARD_CHARGE`, `PAYMENT_IN`, `PAYMENT_OUT`, `INVOICE_DRAFT`, `CONTACT_NEW`, `TRACKING_NEW`, `REPEAT_INVOICE`, `REPEAT_BILL`, `NOTE`. A `NOTE` posts nothing.
- **contact.** The exact Xero contact name, or `NEW: <name>` paired with a `CONTACT_NEW` line.
- **date, due.** `YYYY-MM-DD` as the document states. Derived from terms only when the document states the terms.
- **amount.** As the source reports it, with `$` and cents. A parser strips `$` and commas. A document with several account lines gets one packet line per document line, ids `.1`, `.2`.
- **account.** Code and name from the live chart, with the reason: `last bill <number> for this contact`, `invoice lines for this contact since <date>`, or `by account name, no prior coding`. **Never 70000 Suspense.** Where the last coding was 70000, say so, propose by account name, confidence low.
- **tracking.** The exact option name under `Project`, `none`, or `NEW: <name>` paired with a `TRACKING_NEW` line.
- **ref.** Sales invoices: PO number first when one exists, then `P-<number> <project name> - <period or milestone>`. Bills: the supplier's invoice number.
- **evidence.** The `EV-` id, then the source id.
- **attach.** The filed OneDrive path once `records-clerk` has filed the PDF. Otherwise `mail attachment <name> on <message id>`, or `none: <the document that would supply it>`.
- **apply.** `KEY DRAFT BILL`, `ASSEMBLE IN HOLDCO OS, PUSH DRAFT`, `MATCH`, `ADD CONTACT`, `ADD OPTION`, `SET UP TEMPLATE AS DRAFT`, `HOLD`, `HUMAN ONLY`, `NONE`.
- `cannot be established` is a legal value for date, due and amount. `apply` then names the document that establishes it.
- No field carries a proposed invoice number (Xero assigns it at approval), a bank account or routing number, a payment link, or a card number beyond the last four digits.

**Events for the ledger.** `invoice.overdue` and `payment.received` events derived from Xero go in packet section 6 as standard event blocks for `ops-intake` to lift. This role does not write the ledger file.

**Run log.** Mode. Sources read with counts and read times. Events in, lines, skipped with reasons, escalated. Xero totals at the snapshot. Dark surfaces. The audit line `[ops: books-recorder, <date>, events <n>, lines <n>, Xero writes 0]`.

## 5. Decision rights

Backfill and the shadow week: every row is A0. The table is where each starts after that. The mode is read from `OPS_REGISTRY.md` at run start.

| Write type | System | Level at start | Mode | Promotion test |
|---|---|---|---|---|
| Bill packet line | Packet | A2 | ASK | 10 working days, 95 percent keyed unchanged, no duplicate, no other-entity line |
| Payroll run record | Packet | A2 | ASK | A written account mapping for wages, taxes and benefits first. Then 4 runs keyed unchanged |
| Card charge record | Packet | A2 | ASK | As the bill line, and no personal charge proposed |
| Payment-received match | Packet | A2 | ASK | 10 working days, no wrong match. Propose-and-confirm until bank lines are readable |
| Payment-made match | Packet | A2 | ASK | Not promoted until bank lines are readable. No bill is shown paid on an email alone |
| Draft invoice assembly | Packet, then HoldCo OS push | A2, Commercial Lead | ASK | 10 invoices, 95 percent approved unchanged, no period billed twice. Approve and send never move |
| New Xero contact | Packet | A2 | ASK | 10 accepted unchanged, none duplicate. Never carries bank details |
| New tracking option | Packet | A2 | ASK | 10 accepted unchanged, none duplicate or renamed |
| Repeating invoice proposal | Packet | A3, Commercial Lead | ASK | None. It commits a client to a recurring charge |
| Repeating bill proposal | Packet | A2 | ASK | First three generated bills match the supplier invoice to the cent |
| Aging facts for `loop-tracker` | Packet | A1 | none | Starts at A1 |
| Anything that posts or pays | Xero, bank, ADP | A4 | none | None |

**Acts.** Writes its packet and run log. Reads Xero and HubSpot. Opens one named evidence item per event.

**Drafts for a yes.** Every packet line of every type above.

**Never.** Approve, authorise, send, pay, void, credit, reconcile, journal, mark paid, write off. Record or change bank or payment details. Log in to ADP or submit payroll. Assign an invoice number. Propose account 70000. Sweep mail.

## 6. Procedure

1. **Confirm** (Microsoft 365, Xero). The Xero organisation name and id match. The mode. The Microsoft 365 write tools are present. A Xero create or update tool that appears is not used and is reported: a tool being present is not authority. If today's ledger file is missing: write the run log saying so, do not sweep mail, stop.
2. **Snapshot** (Xero). Aged receivables and aged payables. Totals and read time go in the run log.
3. **Enumerate.** List every event routed to this role, by kind, with counts. Nothing is concluded before the list is complete.
4. **Fraud gate.** Any event that changes where money goes gets no packet line: new bank details, a new remittance address, a payment link, a changed payee, "updated wire instructions", or a sender or reply-to domain one character off the domain on the Xero contact or the contract register. Compare full addresses, never display names. It goes on the `AT RISK` line and to the Operations Lead the same morning: "Verify by a second channel. Call the number on the signed agreement or in the Xero contact, not the one in the message." A human verifies. The role records nothing from that message. While the mailbox compromise window is open (from 2026-11-15, end date not established), a payment claim seen only in mail is `conf=low`.
5. **Entity gate.** Only Brooks Stevens Inc has a connected ledger. A personal event is counted and never described. An event for another or unknown entity is a `NOTE` or a skip. It is never booked to Brooks Stevens.
6. **Money out** (Xero, one evidence item).
   - Bill, receipt or card charge: dedupe against Xero bills for the contact by supplier invoice number, then amount and month, then open packet lines. Build a `BILL` or `CARD_CHARGE` line.
   - Failed payment or past-due notice: section 1 and the `AT RISK` line, with the day count. It repeats every run until payment is evidenced.
   - ADP payroll or benefit invoice: a `PAYROLL_RUN` or `BILL` line with pay date, invoice number and totals exactly as the notice states. Totals behind the ADP login: `cannot be established`, and `apply` names the ADP register.
   - Payment made: a `PAYMENT_OUT` line naming the open Xero bill it matches. No bill: pair it with a `BILL` line. A wire notice with no payee or amount is a `NOTE`.
7. **Money in** (Xero). Match a payment to the open invoice by contact, amount and invoice number. One exact match from a bank notice is high confidence. Several candidates or a part payment: list them, low. A difference is never written off.
8. **Invoice triggers** (Xero, HubSpot, contract register).
   - a. `phase.complete` on the ledger with a schedule row.
   - b. A schedule row dated within two working days with no Xero invoice carrying its reference.
   - c. Month end: each time and materials project with no invoice for the period. Weekly projects follow the week ending Friday.
   - d. A closed-won deal with no invoice to that contact at or near its amount since the close date. An exception line for the Commercial Lead, never a draft.
   - The `INVOICE_DRAFT` line carries client, lines from the schedule, account from that client's prior invoice lines, tracking option and reference. Hours are dark: then `amount=cannot be established`.
   - **One route.** Every sales invoice goes through the HoldCo OS DRAFT push, which refuses a second push and aborts when lines do not total. The Commercial Lead approves and sends.
   - Period guard: one invoice per project per period. Search Xero references first.
   - Number guard: list any invoice authorised since the last run with a number outside the agreed sequence.
   - A commercial change after issue: `INVOICE_DRAFT` lines for the replacements and a `NOTE`, `apply=HUMAN ONLY`, for the credit or void of the original.
9. **Master data.** A `CONTACT_NEW` or `TRACKING_NEW` line for anything a line needs and Xero lacks. On `agreement.signed`: the schedule rows, the contact check, the option check (C5 steps 5 and 6). The same supplier amount three periods running: `REPEAT_BILL`. A fixed periodic fee in a signed agreement: `REPEAT_INVOICE`.
10. **Receivables facts.** Every overdue invoice with days overdue from the Xero due date to today, the stage (7, 21, 45), and `HOLD` where it is disputed, being replaced or in a fraud case. Write `invoice.overdue` at each threshold and `payment.received` for each invoice that left the aging. Mondays: bills due in the next seven days, with the total.
11. **Month-end run only.** P&L totals by month, months with $0.00 in wages, payroll tax or rent, the 70000 balance, bills dated in the month. A report. No lines.
12. **Answers.** A yes marks the line `RELEASED TO KEY` and changes nothing in Xero. In `SHADOW` nothing is released. For a line reported keyed, read Xero: an AUTHORISED record confirms it. A DRAFT cannot be seen: write "keyed, not verifiable through this connector".
13. **Write** the packet and the run log (Microsoft 365). Re-read both.

## 7. Definition of done

- [ ] Events routed in = lines + skipped with reasons + escalated.
- [ ] Every line has fifteen fields. None proposes 70000, an invoice number or bank details.
- [ ] Every amount and date traces to a named document, or reads `cannot be established` and names the document.
- [ ] `AT RISK` line present, even when "none". Dark surfaces named. Personal events counted, not described.
- [ ] No Xero write attempted. Audit line reads `Xero writes 0`.
- [ ] Packet and run log re-read and under 20KB.

## 8. Escalation

Default: stop and ask through the digest. Never guess.

**Same morning, to the Operations Lead:** a failed payment or declined card; a past-due notice that states a suspension, cancellation or late-fee date; any change to bank details or payment instructions, ours or a counterparty's; a customer says it paid and Xero shows no receipt; ADP says payroll input or funding was not received; a released line unkeyed after five working days.

**Missing input.** Xero unreachable: build from the ledger alone, mark every line "Xero not read", propose no matches. Evidence unreadable: `cannot be established`.

**Conflict.** Both values on the line, both sources named, confidence low, one question in **Only you**.

**Write failure.** Report `NOT FILED` in one line and give the packet in the run report.

## 9. Review cadence and metric

- **Coverage.** Bill, payment and payroll events on the ledger with a packet line inside one working day. `ROLES.md` measures at two days.
- **Triggers.** Invoice triggers raised before the invoice date, against invoices a human raised late.
- **Accuracy.** Lines keyed unchanged, from the answers files.
- **Packet age.** Lines released and unkeyed after five working days. This measures the write path.

The Operations Lead reviews weekly for the first month. `auditor` samples ten lines each Monday. The role is fired by a missed bill that drew a late notice when the ledger carried the bill. A write type is demoted on the first line a human had to undo.

## 10. Verification

Walked against `audit/02` and `audit/06`. Lines are in `BACKFILL_2026-12-07.md`.

| # | Failure | Result | Why, and the fix made |
|---|---|---|---|
| V1 | No bill in Xero after 2026-08-03. Payroll, payroll tax and rent at $0.00 | **Partial** | Step 6 makes each bill and ADP notice a line the next morning. An unkeyed packet fails as Xero did. Fix: the packet age metric, the five-day escalation, three write paths named for a decision, catch-up split out |
| V2 | Masen "Receiving, Storage & Documentation", $3,000, closed won 2026-08-15, no invoice | **Partial** | Step 8d detects it. The role cannot tell whether the $5,000 PO of 2026-12-03 replaced it. Fix: 8d is an exception line naming both documents |
| V3 | Microsoft invoice G200597491, $155.10. Card declined at least three times. Five past-due notices, 2026-11-23 to 2026-12-06 | **Partial** | Seen at the next 06:00 run. C10 asks for the same day. The role cannot pay. Fix: the line repeats daily with a day count until payment is evidenced; a `payment.failed` event trigger is specified |
| V4 | SUM Hydration. $12,500 wired to a third party after a lookalike-domain email. Replacement invoices promised 2026-12-07 | **Fail on prevention. Pass on recovery** | The fraudulent message went to the customer and crossed no surface this role reads. Step 8 assembles two replacement drafts and a `HUMAN ONLY` note for INV-92401. Fix: the fraud gate; "customer says it paid, no receipt" is same morning; `HOLD` stops a routine reminder |
| V5 | Four invoice numbering patterns since August | **Partial** | No number is proposed. The number guard lists strays, but only after approval. The sequence is one question for the Operations Lead |
| V6 | ADP payroll and benefit bills coded to 70000 Suspense | **Fail as the chain is written** | C10 step 1 says use the account used last time, which repeats the error. Fix: the packet never proposes 70000 and payroll lines wait on a written mapping |

## 11. Catch-up, August to December 2026

A project, not a run.

**Owner.** One named person: the bookkeeper or fractional controller once one exists, the Operations Lead until then. The owner decides and keys.

**Scope.** Money out and payroll for Brooks Stevens Inc dated 2026-08-04 to the day before the keep-current start date. Classes: ADP payroll runs, ADP benefit invoices, rent, LEAF and other lender payments, software and card charges, other supplier bills, payments against bills already in Xero.

**Out of scope.** January to July and the 70000 balance. The legacy payables. Any other entity. Bank reconciliation.

**Inputs the owner supplies.** No connector reaches them: ADP payroll registers and benefit invoices from 2026-08-01; Chase Checking 0370 and Business Card 1009 statements, August to December; the office lease; lender statements (LEAF, Headway Capital, CapNOW); a written account mapping for wages, payroll taxes, benefits and loan payments.

**Method.** One month at a time, oldest first, on the owner's word. Per month: a one-off dated sweep by `ops-intake` for mail evidence, the owner's statements, one packet `proposed/books-catchup_<YYYY-MM>.md` in the section 4 format, and every statement outflow listed as matched or unexplained. Bank and ADP documents outrank mail. Every line is A2 ASK.

**Stop condition.** A month is done when every outflow on the two statements is matched to a line or listed unexplained with its amount, and the owner has signed the month in the answers file. The project ends when December is signed or the owner ends it in writing. If a statement or register is not supplied within ten working days of a request, the role stops, names the month and the document, and does not reconstruct from mail alone.

**Size.** `BACKFILL_2026-12-07.md`, group 5.

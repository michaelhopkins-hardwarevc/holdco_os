# Audit 02: Xero and bookkeeping, as recorded on 2026-12-07

Scope: how bookkeeping and money movement are recorded today for Brooks Stevens Inc and related entities, and what happened in the real world that Xero does not show.

Method: read-only. Nothing was created, changed, approved, voided, sent or scheduled in any system. This file is the only thing written.

Read times: all reads were made on Monday 2026-12-07 between 17:46 and 17:55 CST (US Central). Where a tool returned its own timestamp it is quoted. Other per-call times are accurate to within a few minutes.

Sources and identities used:

| Source | Identity or scope | Read time (CST, 2026-12-07) |
|---|---|---|
| Xero connector | Organisation "Brooks Stevens Inc", id 856522f9-0e84-4d03-9162-5779b076ca8c | 17:46 to 17:54. Reports (P&L, cash position, balance sheet) show last_refreshed 12:56 |
| Outlook (Microsoft 365) | Mailbox of Michael Hopkins, michael.hopkins@brooksstevens.com, messages from 2026-10-23 onward | 17:50 to 17:55 |
| DocuSign | User Michael Hopkins, login mike@vaultaftermarket.com, account 8ba0a022-b3a2-4c6d-908f-ee99ea655d20 (account created 2026-10-06) | 17:51 to 17:54 |
| HubSpot | Portal 242861478, deals closed-won with close date on or after 2026-06-10 | about 17:52 |
| HoldCo OS repository | docs/STATE-2026-10-31.md, docs/DECISIONS.md, scripts and integrations folders | earlier in the same session, 2026-12-07 |

Wording used below: "NOT MEASURED" means the source could not be read. It never means zero. "Cannot be established" means no evidence was found to fix the fact or the date.

---

## 1. What the system holds

### 1.1 Shape

- Connected Xero organisations: 1. Brooks Stevens Inc (US, USD). Connector link created 2026-09-26 (connected_at 2026-09-26T04:30:58Z).
- No Xero organisation is connected for Marmik HoldCo, Vault, Slate or Design Intelligence. Whether any of those has a Xero organisation at all: NOT MEASURED. docs/STATE-2026-10-31.md refers to a time "until Vault has a Xero organization".
- Financial year: 2026-01-01 to 2026-12-31.
- Organisation time zone in Xero: America/New_York. The firm is in Milwaukee (US Central). Day boundaries and due dates in Xero are therefore one hour ahead of local time.
- Chart of accounts: 301 active accounts. Asset 67, liability 93, equity 4, revenue 31, expense 106. Only the counts and the bank accounts were extracted. The full list was not read line by line.
- Bank-type accounts: 6. Chase Checking (0370), Chase Savings (3615), Business Card (1009, credit card), Owner-Paid Card Expenses (MH), Square Balance (SQ-000000), Square Credit Card (SQ-000013).
- Tracking categories: 1, named "Project", with 36 active options. The brief expected about 34 and docs/STATE-2026-10-31.md recorded 34 on October 31. The two added since are P-6040 SUM Hydration - Fountain Commercialization and P-6041 Brown Dog Gadgets - BristleBot Brush Head.
- Options missing for work already invoiced: P-6042 (Masen KAES, invoice 84142), and P-5986, P-5966, P-6013, P-5984 (lines on Vault invoice 84131). P-6014 has an option.
- Repeating invoices: 0. Repeating bills: 0. Purchase orders dated in 2026, all statuses: 0.
- 1099 report for tax year 2025: status "not_configured", 0 payees.

### 1.2 Receivables

The connector returns only AUTHORISED and PAID sales invoices. DRAFT, SUBMITTED and VOIDED invoices: NOT MEASURED. The one invoice HoldCo OS pushed (INV-0002, $250, LeMans, DRAFT per docs/STATE-2026-10-31.md) could not be confirmed here. Tracking values on invoice lines are not returned by the connector: NOT MEASURED.

Invoices dated 2026-08-09 to 2026-12-07 (120 days): 27 returned. 6 AUTHORISED (unpaid), 21 PAID.

Unpaid (AUTHORISED):

| Number | Contact | Invoice date | Due date | Amount | Reference |
|---|---|---|---|---|---|
| 84131 | Vault Aftermarket Inc. | 2026-10-09 | 2027-03-31 | $109,787.07 | "Vault design work to Aug 2026, at cost" |
| INV-92401 | SUM Hydration | 2026-11-11 | 2026-11-16 | $12,500.00 | none. Line: "PH 0 - Discovery - Pre-payment". Has attachment |
| 84133 | Highline Warren | 2026-11-20 | 2026-12-20 | $2,645.55 | P-6024 |
| 84140 | Brown Dog Gadgets | 2026-11-30 | 2026-11-30 | $2,500.00 | P-6041 |
| 84141 | MicroLumix | 2026-12-04 | 2026-12-18 | $3,850.00 | P-6025 Nov 30-Dec 4 |
| 84142 | Masen EOS | 2026-12-05 | 2026-12-05 | $2,500.00 | "PO MAS-PO1952 - P-6042 Masen - KAES Assembly and Test - 50% prepayment" |

Vault invoice 84131 lines: P-5986 Stark eMoto 1,280.55 hrs $47,793.41; P-5966 Bronco 1,179.60 hrs $42,358.27; P-6014 Slate Auto 386.40 hrs $16,277.15; P-6013 Vault powersports 45.00 hrs $2,001.60; P-5984 Vault design support 30.50 hrs $1,356.64.

Paid:

| Number | Contact | Invoice date | Amount | Paid on |
|---|---|---|---|---|
| 84125 | LeMans | 2026-08-10 | $10,000.00 | 2026-09-03 |
| 74125 | MicroLumix | 2026-08-14 | $3,675.00 | 2026-08-20 |
| 74126 | MicroLumix | 2026-08-21 | $3,325.00 | 2026-08-25 |
| 74128 | MicroLumix | 2026-08-28 | $4,287.50 | 2026-09-02 |
| MU-20260902 | Marquette University | 2026-09-02 | $8,375.00 | 2026-09-02 |
| 74131 | MicroLumix | 2026-09-04 | $2,975.00 | 2026-09-15 |
| 74132 | Briggs & Stratton | 2026-09-04 | $3,000.00 | 2026-09-25 (ref "P-6030 Ferris - PO 4502365716") |
| 74201 | MicroLumix | 2026-09-11 | $2,975.00 | 2026-09-10 |
| 74202 | MicroLumix | 2026-09-18 | $3,500.00 | 2026-09-23 |
| 84126 | LeMans | 2026-09-22 | $10,000.00 | 2026-10-01 |
| INV - 84127 | Marquette University | 2026-09-23 | $2,275.00 | 2026-11-04 |
| 84128 | MicroLumix | 2026-09-25 | $2,712.50 | 2026-09-29 |
| 84129 | MicroLumix | 2026-10-02 | $2,800.00 | 2026-10-09 |
| 84130 | MicroLumix | 2026-10-09 | $2,625.00 | 2026-10-15 |
| 84132 | MicroLumix | 2026-10-16 | $4,200.00 | 2026-10-22 |
| 84134 | MicroLumix | 2026-10-23 | $4,725.00 | 2026-10-28 |
| 84135 | MicroLumix | 2026-10-30 | $4,375.00 | 2026-11-05 |
| 84136 | MicroLumix | 2026-11-06 | $3,500.00 | 2026-11-12 |
| 84137 | MicroLumix | 2026-11-13 | $4,200.00 | 2026-11-18 |
| 84138 | MicroLumix | 2026-11-20 | $4,200.00 | 2026-12-01 |
| 84139 | MicroLumix | 2026-11-27 | $2,450.00 | 2026-12-04 |

Invoices dated 2026-01-01 to 2026-08-08: 39, numbered 74086 to 74124. Total AUTHORISED or PAID invoices dated in 2026: 66.

Aged receivables as of 2026-12-07 (Xero aged receivables report, read 17:46 to 17:47 CST):

- Total owed: $185,712.62 across 15 invoices and 9 customers.
- Overdue: $69,430.00 (37.4%). Current: $116,282.62. Under 1 month overdue: $17,500.00. 3 months: $7,160.00. Over 3 months: $44,770.00.
- $109,787.07 of the total (59.1%) is the single intercompany invoice to Vault Aftermarket, at cost, due 2027-03-31.

Overdue invoices. Days overdue are computed here from the Xero due date to 2026-12-07:

| Contact | Number | Amount | Due date | Days overdue |
|---|---|---|---|---|
| Craft Crate | 74090 | $24,910.00 | 2026-04-19 | 232 |
| Craft Crate | 74108 | $9,960.00 | 2026-06-28 | 162 |
| Craft Crate | 74123 | $7,160.00 | 2026-08-30 | 99 |
| SUM Hydration | INV-92401 | $12,500.00 | 2026-11-16 | 21 |
| Brown Dog Gadgets | OB-74043 | $500.00 | 2025-01-14 | 692 |
| Brown Dog Gadgets | 74057 | $1,000.00 | 2025-03-30 | 617 |
| Brown Dog Gadgets | 74062 | $2,500.00 | 2025-05-11 | 575 |
| Brown Dog Gadgets | 74104 | $900.00 | 2026-06-28 | 162 |
| Brown Dog Gadgets | 84140 | $2,500.00 | 2026-11-30 | 7 |
| Soul Mobility | 74051 | $2,500.00 | 2025-02-20 | 655 |
| Sunset Engineers | 74048 | $2,500.00 | 2025-02-09 | 666 |
| Masen EOS | 84142 | $2,500.00 | 2026-12-05 | 2 |

Subtotals: Craft Crate $42,030.00. Brown Dog Gadgets $7,400.00.

Top customers, 2026 year to date (Xero): MicroLumix $111,770.00; Vault Aftermarket $109,787.07; Craft Crate $42,306.75; Masen EOS $38,625.00; Michels $21,522.00.

Invoice numbering. The sequence is not deliberate. Four patterns appear since August 2026:

- 741xx, running to 74132 (2026-09-04).
- 74201 and 74202 (2026-09-11, 2026-09-18).
- 841xx: 84125 (2026-08-10), then 84126 to 84142 (2026-09-22 to 2026-12-05). 84131, 84133 and 84140 are out of date order.
- One-offs: "INV-92401" (2026-11-11), "MU-20260902", "INV - 84127", "OB-74043".

The planned move of the sequence to 92000 (docs/STATE-2026-10-31.md) has not happened. One invoice carries a 92xxx number. The Xero API does not expose the number counter (same document), so the next number Xero will issue: NOT MEASURED.

Sales tax: every invoice read shows amount_tax 0.0.

### 1.3 Payables

- Bills dated 2026-08-09 to 2026-12-07: 0 returned. DRAFT bills: NOT MEASURED.
- Latest bill date in Xero: 2026-08-03 (LEAF, "August 2026", $6,937.94, paid 2026-09-04).
- Bills dated in 2026: 52. 27 unpaid (AUTHORISED), 25 PAID. 1 of the 52 has an attachment (Wolf Star 1509).
- Latest bill payments recorded: ADP 5677497, $6,769.33, paid 2026-10-15. Before that ADP 5774037, $6,769.33, paid 2026-09-02.
- Data anomaly: Autodesk bill 1005602431 is dated 2026-04-06 and shows fully paid on 2025-07-31.

Aged payables as of 2026-12-07 (Xero aged payables report, read 17:46 to 17:47 CST):

- Total owed: $465,257.40 across 178 bills and 32 suppliers. 100.0% overdue.
- 3 months overdue: $8,925.00 (Concept 2 Solution, bill 2026-147, due 2026-08-09). Over 3 months: $456,332.40.
- Largest creditors: ADP $127,630.04 (14 bills, references are payroll dates from 01/31/2025 to 07/31/2026); LEAF $89,336.96 (11 bills); 5400 N 118th Court LLC $38,852.60 (2 bills, January and February 2025 rent); Wolf Star Technologies $31,311.25 (4 bills); Metro Resource Inv & Management $28,938.06 (4 bills, 2024). The other 27 creditors total $149,188.49.
- Among the other 27: Bella Shine Cleaning (30 bills of $264.00 from 2024), Brooks MKE Studio Rent $19,579.53 (March 2025), Smrecek & Co. S.C. (accounting firm, 8 bills from 2023 to 2024 totalling $15,317.00, last bill 2024-10-31), Adobe $5,879.36, Deltek AR-169419 $3,867.84, Ryan Hahn expense reimbursements ($149.00 and $359.46), De Lage Landen, Forward TS, River Run Computers, Spectrum, John Hancock 401k, Hagerman (amount not itemised).
- Oldest unpaid bill is dated 2023-01-31.

Inference, not verified: this ledger reads as open payables migrated from Deltek Ajera, many of which may have been paid in reality and never marked paid in Xero. The $465,257.40 figure should not be treated as what the firm actually owes until it is checked against supplier statements.

### 1.4 Bank and cash

- The connector returns only unreconciled accounting-side entries. Bank statement lines, feed status and the count of unreconciled statement lines: NOT MEASURED.
- Unreconciled accounting-side entries dated 2026-08-09 to 2026-12-07: 2. Chase Savings transfer of -$3,150.00 on 2026-08-12. Business Card transfer of $344.00 on 2026-10-26.
- Unreconciled accounting-side entries dated 2026-01-01 to 2026-08-08: 15, all transfers from Chase Checking to Business Card (1009), $150 to $1,000 each.
- Feed evidence from outside Xero: an email from Xero titled "Bank feed connected. Here's what's next" arrived 2026-11-30 18:43 CST. Which account it covers, and whether a feed existed before that date: cannot be established.
- Cash position per Xero (ledger, not bank): 2026-12-07 cash $332,954.62, owed to us $185,712.62, we owe $465,257.40. 2026-11-30 cash $329,235.18. 2026-09-30 cash $297,265.87. 2026-07-31 cash $254,739.59.
- Balance sheet 2026-12-07: total assets $907,919.65; total liabilities $1,378,610.15 (current $658,707.08, non-current $719,903.07); net equity -$470,690.50; working capital -$106,388.58. Individual loan balances: NOT MEASURED.

The ledger cash balance has risen by $78,215.03 since July 31 while no payroll, rent or loan payments were posted after early August (section 1.5). In the same period the mailbox shows a card declined for "Insufficient funds" on a $155.10 Microsoft invoice (2026-12-03) and a benefits wire delayed "until funding arrives" (2026-10-29). Inference: Xero's cash figure overstates money actually in the bank. The actual bank balance: NOT MEASURED.

### 1.5 Profit and loss by month, 2026 (accrual, Xero, last refreshed 12:56 CST)

| Month | Income | Cost of sales | Expenses | Net |
|---|---|---|---|---|
| Jan | $5,605.00 | $21,228.75 | $34,620.54 | -$50,244.29 |
| Feb | $300.00 | $0.00 | $26,024.42 | -$25,724.41 |
| Mar | $49,566.84 | $7,151.12 | $24,470.20 | $17,945.52 |
| Apr | $11,418.00 | $1,948.66 | $25,713.27 | -$16,243.88 |
| May | $45,136.75 | $184.50 | $25,130.41 | $19,821.87 |
| Jun | $20,200.00 | $1,057.59 | $24,172.94 | -$5,030.52 |
| Jul | $42,710.00 | $8,925.00 | $31,674.95 | $2,110.10 |
| Aug | $24,525.00 | $0.00 | $7,376.03 | $17,148.99 |
| Sep | $35,987.50 | $0.00 | $338.23 | $35,649.27 |
| Oct | $128,512.07 | $0.00 | $839.46 | $127,672.61 |
| Nov | $31,995.55 | $0.00 | $95.00 | $31,900.55 |
| Dec 1 to 7 | $6,350.00 | $0.00 | $95.00 | $6,255.00 |

Year to date, Jan 1 to Dec 7: income $402,306.71; cost of sales $40,495.62; expenses $200,550.45; net $161,260.81.

What the expense lines are after July: August is Leased Equipment $6,937.94, Internet $338.09, Bank Charges $100.00. September is Internet only. October is Bank Charges $163.00 and Internet $676.46. November and December are Bank Charges $95.00 each.

Two further facts:

- An expense account named "Suspense" holds $164,827.19 for the year. It took $22,151.54 to $24,111.70 every month from January to July and $0.00 from August onward.
- Every wage, payroll tax, benefits and rent account is $0.00 for the whole year.

October income includes the $109,787.07 Vault intercompany invoice.

Conclusion: the income side is current to last week. The expense side stops in early August 2026. No month from August onward is complete. January to July are not closed in an accounting sense either, because $164,827.19 sits uncoded in Suspense. Whether a lock date is set in Xero: NOT MEASURED. The reported year-to-date profit of $161,260.81 is not a usable number.

---

## 2. How records get written today

The Xero connector returns no created or updated timestamps and no user identity on any record. Who keyed each record, and on what day, cannot be established from Xero. What follows is from email, the repository and the pattern of the records.

### 2.1 Who or what writes

| Record type | Who or what writes it | Evidence | How often |
|---|---|---|---|
| Sales invoices | A person, in Xero, by hand. Evidence points to Michael Hopkins | Invoice emails for 84140, 84141 and 84142 were sent from Michael's own mailbox. 84141 went out as accounting@brooksstevens.com (signature "Accounting, Office Management", extension 1001) and sits in the same sent folder as Michael's own mail. Numbering is inconsistent in the way hand entry is (section 1.2) | Weekly for MicroLumix (every Friday date, 17 consecutive weeks in the window). Otherwise when a PO or milestone arrives |
| Draft invoices from HoldCo OS | The app, through its own Xero connection, DRAFT only | docs/DECISIONS.md: "integration is read-only except Xero, which writes DRAFT invoices only". docs/STATE-2026-10-31.md: 1 invoice pushed (INV-0002, $250, LeMans, DRAFT); INV-0001 "voided by hand" | Once in total, as of October 31. Count since then: NOT MEASURED |
| Project tracking options | Scripts in the HoldCo OS repository, run by an operator | scripts/xero-create-tracking-options.ts, scripts/xero-rename-tracking-options.ts, scripts/backfill-xero-crosswalk.ts. docs/DECISIONS.md, 2026-12-02: "Xero is the master list of projects" | In bursts. 34 options on October 31, 36 on December 7 |
| Customer payments applied to invoices | Cannot be established (a person, or bank feed matching) | Paid dates exist through 2026-12-04. MicroLumix invoices are marked paid 4 to 11 days after the invoice date | At least weekly |
| Bills | Nobody since early August 2026 | 0 bills dated in the last 120 days. Latest bill date 2026-08-03 | Stopped |
| Bill payments | Almost nobody since September | The latest payments seen are ADP 2026-09-02, LEAF 2026-09-04 and ADP 2026-10-15. None after 2026-10-15 | Stopped |
| Payroll | Not written to Xero in any usable form | Wage and payroll tax accounts are $0.00 all year. ADP appears only as 14 unpaid bills with payroll-date references to 07/31/2026 | Stopped at July 31 |
| Bank line coding | Minimal | Bank Charges and Internet are the only expenses posted from September to December | A few lines a month |
| Purchase orders, repeating invoices, repeating bills | Not used | 0 of each | Never |

### 2.2 Is there a bookkeeper or controller

No evidence of one was found.

- ADP addresses its payroll emails "Hi Amanda and Michael" (2026-09-30 and 2026-10-29), sent to accounting@ and to Michael. An Outlook search for "Amanda accounting bookkeeping" from 2026-08-01 returned nothing. Whether Amanda still works for the firm: cannot be established.
- The accounting firm Smrecek & Co. S.C. has 8 unpaid bills in Xero. The last is dated 2024-10-31. No correspondence with them was found in the last 45 days.
- Michael personally answers ADP, the LEAF collections manager, Headway Capital, and customers about invoices.
- Marc McAllister is the business partner and co-guarantor on the LEAF account. He is copied on debt threads. No evidence that he touches Xero.

Other mailboxes (accounting@ as a separate mailbox, Amanda, Marc): NOT MEASURED. Only Michael's mailbox was read.

### 2.3 Cadence

- Invoice dates: MicroLumix invoices are dated every Friday. Other invoices carry the date of the event: Wednesday 2026-11-11 (SUM), Monday 2026-11-30 (Brown Dog), Saturday 2026-12-05 (Masen).
- Sending: invoices are emailed in small batches after the Xero date. On Monday 2026-12-07, 84141 went at 12:27 CST and 84142 at 12:38 CST, 3 and 2 days after their Xero dates. 84140 was emailed Monday 2026-11-30 at 09:58 CST, the same day as its Xero date.
- Days on which Xero entry happens: cannot be established (no timestamps).
- Month end: there is no sign of a month-end routine. No accruals, no payroll entries, no repeating bills. Last month that looks complete on the expense side: July 2026, and only if the Suspense balance is ignored.

---

## 3. Events that happened and were not recorded

34 items were sampled. Xero status is as read on 2026-12-07 between 17:46 and 17:54 CST. "Summary only" means the email was seen in search results and not opened in full.

| # | Date | What happened | Evidence source | What Xero shows | What record is missing |
|---|---|---|---|---|---|
| 1 | 2026-09-30 | Payroll with pay date 09/30/2026 pending approval at ADP | Outlook, ADP thread "Payroll reminder - 09/30/2026", read in full | September expenses total $338.23, Internet only. Wage accounts $0.00 | Payroll entry for September (wages, taxes, net pay) |
| 2 | 2026-10-29 | Payroll wire sent to ADP. Amount not stated | Outlook, same thread. Michael on 2026-11-09: "Payroll wire was sent on 10/29" | October expenses total $839.46 (Bank Charges, Internet). No payroll | Payroll entry for October and the wire payment |
| 3 | 2026-10-29 | ADP states October benefits invoice past due, $6,769.33, wire required, payroll held until received | Outlook, same thread | Last ADP payment recorded is 2026-10-15, $6,769.33. No October-dated ADP bill | Bill for October benefits |
| 4 | 2026-11-06 | Benefits wire sent to ADP | Outlook, same thread. Michael on 2026-11-09: "Benefits wire was sent on 11/6" | No ADP payment after 2026-10-15 | Bill payment, $6,769.33 if it matches the invoice in item 3 |
| 5 | 2026-11-09 | ADP asks for payroll to be resubmitted because the 10/30 pay date had passed | Outlook, same thread | Nothing | Payroll entry for the actual pay date. Actual pay date cannot be established |
| 6 | 2026-11-02 | ADP "CSA violation" notice | Outlook, summary only | Nothing | Unknown. Content not read |
| 7 | 2026-12-03 | ADP TotalSource benefit invoice 6266278, $6,769.33, from account ending 0370 | Outlook, summary only | No ADP bill dated after 2026-08-03 | Bill $6,769.33 and, when paid, its payment |
| 8 | 2026-11-30 or 2026-12-01 | First LEAF payment-plan payment, $1,750, by wire. Two dates: Michael's 2026-12-03 email says "sent a wire on Monday" (2026-11-30). His 2026-12-07 email says it "went out by wire on December 1" | Outlook, LEAF thread "100-1433957-017 / Response Requested", read in full | Last LEAF payment recorded 2026-09-04. December expenses $95.00 | Bill payment $1,750 against LEAF |
| 9 | 2026-12-07 | Payment plan committed to LEAF in writing: $33,000 balance by 2027-06-30. Instalments 12/31/26 $1,750; 1/30/27 $3,500; 2/28/27 $3,500; 3/31/27 $5,250; 4/30/27 $5,250; 5/31/27 $6,000; 6/30/27 $6,000 | Outlook, same thread, sent 13:26 CST | LEAF payable $89,336.96 across 11 bills. The email figure is $33,000. The two disagree. They may be different contracts | No scheduled bills or reminders for 7 future payments. LEAF balance not reconciled to the lender's figure |
| 10 | 2026-12-03 | LEAF collections manager threatens litigation and a charge-off this month. Michael and Marc McAllister are guarantors | Outlook, same thread | Nothing | No Xero record is the right home. Needs a debt register |
| 11 | 2026-11-22 | Microsoft invoice G200597491, $155.10, billed and due November 22. Card declined 2026-12-03, "Insufficient funds". Suspension warned for one day after 2026-12-06 | Outlook, Microsoft email of 2026-12-06 18:09 CST, read in full | No bill. November expenses $95.00 | Bill $155.10, unpaid |
| 12 | 2026-12-06 | Miro receipt 2868-9781, $30.00, Visa ending 7827, Starter monthly, quantity 3 | Outlook, summary only | December expenses $95.00, Bank Charges only | Card expense $30.00 |
| 13 | 2026-11-09 | Xero subscription invoice for Brooks Stevens Inc. Amount not read | Outlook, summary only, 18:04 CST | November expenses $95.00, Bank Charges only | Bill or card expense for the Xero subscription |
| 14 | 2026-12-03 | GoDaddy domain renewal notice, $22.99 for 1 year, expiry 2026-12-17 | Outlook, summary only | Nothing | Nothing yet. Upcoming charge with no reminder anywhere |
| 15 | 2026-12-03 and 2026-12-05 | Vercel payment failed, $20.00, project "hardwarevc", card ending 7685 | Outlook, summary only | Nothing | No transaction occurred. Which entity owns this subscription cannot be established |
| 16 | 2026-12-04 | Cloaked payment unsuccessful, $14.99 | Outlook, summary only | Nothing | No transaction occurred. Owner entity cannot be established |
| 17 | 2026-11-11 | Hagerman & Company states $4,895.20 past due since 2024 | Outlook, summary only | Hagerman appears in aged payables. Amount not itemised in this audit | Agreement of the Xero balance to the supplier's figure |
| 18 | 2026-11-04 | Headway Capital: "Full Account Balance Now Past Due: $204,902.73", with a settlement offer. Michael replied 2026-11-19 | Outlook, summary only | Individual loan balances NOT MEASURED. Non-current liabilities total $719,903.07 | Cannot be established whether Xero carries this loan at this figure |
| 19 | 2026-12-01 | "RE: 91+ days CapNOW loan", a form to complete | Outlook, summary only | NOT MEASURED | Cannot be established |
| 20 | 2026-11-16 | SUM Hydration MSA and SOW signed by email and Word (not DocuSign). Phase 0 fee $25,000 | Outlook, SUM thread, read in full. HubSpot deal 339869839066, $25,000, closed 2026-11-17 | INV-92401, $12,500.00, dated 2026-11-11. Nothing for the other $12,500 | Invoice for the Gate 0 balance, due 2026-12-18 under the revised plan |
| 21 | 2026-12-03 to 2026-12-04 | SUM wired $12,500 to an unknown third party after a fraudulent email impersonating Michael. Brooks Stevens did not receive it | Outlook, "Wire Fraud Resolution" thread, summary only, and SUM thread read in full | INV-92401 still open at $12,500.00, 21 days overdue | No note on the invoice. Xero treats this as an ordinary late payer |
| 22 | 2026-12-07 | Michael commits to send two SUM invoices this week: $6,250 due December 11 and $12,500 due December 18 | Outlook, SUM thread, sent 13:15 CST | INV-92401 unchanged. No new SUM invoice | Two new invoices, and a credit or void of INV-92401. Not yet late: the promise is "this week" |
| 23 | 2026-12-07 | "Amendment #1 to the MSA" exchanged with SUM, with a "Deferred Amount" | Outlook, summary only | Nothing | Whatever receivable the deferred amount creates. Terms not read |
| 24 | 2026-12-03 | Masen PO MAS-PO1952, $5,000.00, received 13:39 CST through a QuickBooks notification | Outlook, read in full. HubSpot deal 342388677346, $5,000, closed 2026-12-03 | 84142, $2,500.00 (50% prepayment), dated 2026-12-05. Emailed 2026-12-07 12:38 CST | Nothing missing today. The $2,500 balance at completion has no reminder anywhere. No Project option for P-6042 |
| 25 | 2026-08-15 | Masen "Receiving, Storage & Documentation" (quote Q2026080501), $3,000, closed-won | HubSpot deal 340089136879 | Masen invoices dated in 2026: 74096 $7,500.00; 74099 $1,750.00; 74103 $1,750.00; 74105 $2,700.00; 74106 $3,750.00; 74111 $3,750.00; 74114 $2,100.00; 74117 $12,825.00 (2026-07-10); 84142 $2,500.00. None is $3,000. None is dated between 2026-07-11 and 2026-12-04 | An invoice for $3,000, or a decision that the work was not billed. Possible missed billing |
| 26 | 2026-10-16 | MicroLumix "Fractional ID Renewal - October 2026", $14,875, closed-won | HubSpot deal 342427956978 | October-dated invoices 84129, 84130, 84132, 84134, 84135 total $18,725.00 | Nothing missing. Invoiced $3,850.00 above the deal amount. HubSpot amount is the 85-hour commitment, Xero is actual hours |
| 27 | 2026-09-01 | MicroLumix "Fractional ID Support - September 2026", $14,875, closed-won | HubSpot deal 340506406625 | September-dated invoices 74131, 74201, 74202, 84128 total $12,162.50 | Nothing missing. Invoiced $2,712.50 below the deal amount |
| 28 | 2026-11 and 2026-12 | MicroLumix work continues weekly. November invoices total $14,350.00 | Xero 84136 to 84139 and 84141. Outlook invoice email of 2026-12-07 | Invoices present | Xero complete. HubSpot has no closed-won deal for November or December |
| 29 | 2026-11-20 to 2026-11-30 | Work invoiced to Highline Warren (P-6024), Brown Dog Gadgets (P-6041), and earlier Briggs & Stratton (P-6030) and Vault | Xero 84133, 84140, 74132, 84131 | Invoices present | Xero complete. HubSpot has no closed-won deal for any of these |
| 30 | 2026-10-26 | Michael chased Craft Crate on thread "New Professional Service Invoice for P-6021 Craft Crate - Faucet Design". Customer replied 2026-11-04 | Outlook, summary only | Craft Crate overdue $42,030.00 on 3 invoices, oldest 232 days | No expected payment date or chase history. Invoice notes NOT MEASURED |
| 31 | 2026-10-28 | "Foxxtecca: 25 weekdays. Last evidence is the October 28 statement of a $4,000 first step" | Outlook, automated digest "Programs silent 10+ working days, as of Dec 1", 2026-12-01 18:10 CST, summary only | No contact matching "Foxx" exists in Xero | Possibly a $4,000 invoice. Whether a sale was agreed cannot be established without opening the digest and its source |
| 32 | 2026-12-04 to 2026-12-07 | John Hancock "Message Center Summary - URGENT", daily | Outlook, summary only | John Hancock 401k has unpaid bills in aged payables | Cannot be established. Content not read |
| 33 | 2026-10-07 to 2026-10-10 | DocuSign envelope for Vault founder share issuance. Status "sent", not completed. The message asks Marc to wire $160 to Vault's Mercury account and mentions a $40 ask for MarMik | DocuSign envelope 3db7c856-631a-820a-8321-5f53bd2e4d6d, read 17:52 CST | Nothing. Vault and MarMik have no connected Xero organisation | Not a Brooks Stevens record. There is no connected ledger where the Vault and MarMik capital entries could go |
| 34 | 2026-11-12 to 2026-11-17 | Solicitations saying Marmik LLC Wisconsin annual report is past due, from a third-party filing service | Outlook, summary only | Nothing | Unverified marketing. Check the state registry before treating as real |

Matches found (the record exists and agrees):

- LeMans Phase 0, HubSpot $20,000, closed 2026-08-06. Xero 84125 plus 84126, $20,000.00, both paid.
- Marquette University reception, HubSpot $8,375, closed 2026-08-06. Xero MU-20260902, $8,375.00, paid.
- MicroLumix August 2026 ($15,000, closed 2026-08-06) and July 2026 ($15,000, closed 2026-07-15). Xero has weekly invoices. August 14, 21 and 28 total $11,287.50. Earlier weeks were not itemised in this audit.

DocuSign result: 1 envelope exists in the account from 2026-08-09 onward. Its status is "sent". 0 envelopes were completed in the last 120 days. No SOW, PO, change order or client agreement passed through this DocuSign account. Client paper is signed by email (SUM) or arrives as a customer PO (Masen, Briggs & Stratton). The DocuSign login is a Vault Aftermarket identity, not a Brooks Stevens one.

Pattern across the table:

- Money coming in is recorded, usually within 0 to 3 days.
- Money going out is not recorded at all. Items 1 to 13 are all real outflows or obligations since August with no Xero record.
- Debt is managed in email threads. Xero's payables do not agree with what creditors say (items 9, 17, 18).
- Changes to a deal after the invoice is raised do not reach Xero (items 21 to 23).

---

## 4. Jobs a human does personally here

"Who" is stated only where evidence supports it.

| Job | Evidence | Rough frequency | Who |
|---|---|---|---|
| Raise weekly time-and-materials invoice for MicroLumix in Xero | 17 consecutive Friday-dated invoices from 2026-08-14 to 2026-12-04. Email of 2026-12-07 states "22.0 hours at $175, $3,850.00. Net 14" | Weekly | Michael, on the evidence of the sent mail. Xero user cannot be established |
| Email each invoice PDF to the customer with a written cover note | Outlook sent items for 84140, 84141, 84142 | Each invoice. Often batched on a Monday | Michael, from his own mailbox, sometimes as accounting@ |
| Track retainer hours against the monthly commitment | Email of 2026-12-07: "November closed at 86.0 hours against the 85 hour commitment" | Monthly | Michael |
| Raise prepayment and milestone invoices when a PO or signed SOW arrives | Masen PO 2026-12-03 to invoice dated 2026-12-05. SUM invoice 2026-11-11 before the 2026-11-16 signature | Per engagement, about 2 to 4 a month | Michael |
| Remember milestone balances | Masen $2,500 at completion. SUM balance at Gate 0, 2026-12-18. No repeating invoices, no reminders in Xero | Per engagement | Michael, from memory or email |
| Re-cut invoices when terms change | SUM: promise on 2026-12-07 to send two replacement invoices | Occasional | Michael |
| Chase overdue customers | Craft Crate thread 2026-10-26. SUM emails 2026-12-02 and 2026-12-03 | Irregular. $69,430.00 is overdue, including 5 invoices 575 days or more overdue for which no chase was found in the mailbox searches | Michael |
| Apply customer receipts to invoices | Paid dates recorded through 2026-12-04 | Weekly at least | Cannot be established |
| Approve and fund payroll at ADP | ADP reminders 2026-09-30 and 2026-10-29. Wire 2026-10-29 | Monthly, pay date on the last business day | Michael. ADP also addresses "Amanda" |
| Pay ADP benefits invoice by wire | $6,769.33 monthly. Wire 2026-11-06. ADP states ACH is not accepted | Monthly | Michael |
| Negotiate with lenders and send plan payments by wire | LEAF plan, 8 payments through 2027-06-30. Headway reply 2026-11-19. CapNOW form 2026-12-01 | Several threads a month. LEAF payments monthly | Michael, with Marc McAllister copied |
| Deal with failed card charges and suspension notices | Microsoft $155.10 (4 notices from 2026-11-23 to 2026-12-06). Vercel $20.00 twice. Cloaked $14.99 | Several a week at present | Michael. Nobody else receives them |
| Enter supplier bills | Not being done. Last bill dated 2026-08-03 | Was roughly monthly per supplier until August | Nobody at present |
| Record payroll in the ledger | Not being done. Wage accounts $0.00 all year | Never in Xero this year | Nobody |
| Code bank lines | Only Bank Charges and Internet since September | A few lines a month | Cannot be established |
| Expense receipts | 1 of 52 bills in 2026 has an attachment. Ryan Hahn reimbursement bills of $149.00 and $359.46 sit unpaid. An account "Owner-Paid Card Expenses (MH)" exists | Cannot be established | Cannot be established |
| Sales tax | All invoices read show $0.00 tax. No filing evidence found in the mailbox searches | No evidence of a job | Not applicable on the evidence |
| 1099s | Xero 1099 report for 2025 is "not_configured", 0 payees. Xero sent a "1099 e-filing is on us" email on 2026-11-16 | Annual. Due after year end | Nobody has set it up |
| Maintain Project tracking options | Scripts in HoldCo OS. 36 options. 5 invoiced project numbers have no option | Per new project | Operator, by script |
| Month-end close | No evidence it happens | Not done | Nobody |
| Update HubSpot when work is won | 9 closed-won deals in 180 days. 5 invoiced customers or periods have no deal | Irregular | Michael |

---

## 5. Candidate jobs for an ops agent

Write types: "draft only" means the agent creates a DRAFT in Xero and a human approves. "New record" means a live record. "Field change" means editing or changing the status of an existing record. "None" means the agent reports and writes nothing to Xero.

| # | Job | Trigger event | Where the evidence appears | Target record in Xero | Write type | Risk if wrong |
|---|---|---|---|---|---|---|
| 1 | Weekly T&M invoice | Friday week end with confirmed billable time | HoldCo OS confirmed time for the project (for example P-6025) | Sales invoice, Reference carrying project and week, Project tracking set | Draft only. This path already exists in HoldCo OS | Client billed wrong hours. Same week billed twice. Guard: one invoice per project per week, checked before push |
| 2 | Prepayment invoice on PO or signed SOW | Customer PO email, signed SOW by email, or HubSpot deal moved to closed-won | Outlook inbox (Masen PO came from quickbooks@notification.intuit.com). HubSpot deals | Sales invoice with PO number in Reference | Draft only | Wrong amount or terms sent to a client. Invoice raised on a document that was not actually accepted |
| 3 | Milestone balance invoice | Milestone date or completion event | SOW or PO terms held from job 2. Project status in HoldCo OS | Sales invoice for the balance (Masen $2,500; SUM Gate 0 on 2026-12-18) | Draft only | Billing before the milestone is met damages the relationship. Missing it loses cash. Today this relies on memory |
| 4 | Invoice revision after a commercial change | Email in which Michael agrees new amounts or dates | Outlook sent items (SUM, 2026-12-07) | Existing invoice (INV-92401) plus replacement invoices | Draft only for the replacements. The credit note or void stays with a human | Voiding a real receivable. Double-counting revenue. Never let an agent change payment or bank details on an invoice: SUM has already lost $12,500 to an impersonation |
| 5 | Supplier bill capture | Supplier invoice or receipt email | Outlook inbox: ADP benefit invoice, Microsoft, Miro, Xero, GoDaddy | Bill with the PDF attached, supplier, date, amount, suggested account | Draft only | Duplicate bills. Wrong expense account. Personal or other-entity charges booked to Brooks Stevens (Vercel "hardwarevc", Cloaked) |
| 6 | Bill payment capture | Bank feed line, or an email stating a wire went out | Xero bank feed (not readable through this connector). Outlook sent items | Payment against an existing bill | Field change. Propose the match, human confirms | Marking a bill paid that was not paid. With lenders threatening litigation this is a serious error |
| 7 | Payroll entry | Each ADP pay date and each ADP benefits invoice | ADP reports and emails. ADP itself was not read in this audit | Manual journal or bill to wages, payroll taxes and benefits accounts | Draft only | Misstated wages and payroll liabilities. Wrong tax year totals. Needs an agreed account mapping first. This must stay a summary entry, not a payroll engine |
| 8 | Collections chase | Invoice passes its due date by 7, 14, 30 days | Xero aged receivables | None in Xero. Draft email in Outlook for Michael to send. A dated note on the invoice if a write path exists | None, or field change for the note | Chasing an invoice that is paid, disputed or caught in the fraud case. Tone with a key client |
| 9 | Bank line coding suggestions | New statement line from the feed | Xero bank feed | Bank transaction coding or match | Field change. Suggest only until rules are proven | Wrong coding at volume. Reconciling to the wrong invoice hides a real unpaid invoice |
| 10 | Legacy payables clean-up worklist | One-off, then monthly | Xero aged payables against supplier statements and creditor emails (LEAF $33,000, Hagerman $4,895.20, Headway $204,902.73) | 178 open bills totalling $465,257.40 | None for the agent. A human or accountant voids, credits or marks paid | Wiping out a real liability, or leaving $465,257.40 of noise that makes every payables report useless |
| 11 | Debt payment schedule | 5 business days before each agreed payment date | Outlook: LEAF plan dates 12/31/26 to 6/30/27 | Bill per instalment, or a reminder only | Draft only | A missed instalment can end the plan. Both owners are personal guarantors |
| 12 | Won-work to invoice tie-out | Weekly, and on every closed-won deal | HubSpot deals against Xero invoices | None. Exception list (for example Masen $3,000 from 2026-08-15 with no invoice; 5 invoiced items with no deal) | None | Low. A false alarm costs a minute |
| 13 | Project tracking option for each new project | New project number appears in HoldCo OS or in an invoice reference | HoldCo OS project list. Xero invoice references | Tracking option under "Project" (P-6042 is missing now) | New record. Low value, reversible by archiving | Duplicate or misnamed options split project reporting |
| 14 | Invoice number guard | Before any invoice is approved | Xero invoice list | None. Flags a number outside the agreed sequence | None | Low. Without it the four competing number patterns continue |
| 15 | Subscription and renewal watch | Renewal, failed payment or suspension email | Outlook inbox | None. Daily exception list with amounts and deadlines (Microsoft suspension, GoDaddy 2026-12-17) | None | Low. A missed item means a service switched off |
| 16 | Month-end completeness check | Fifth business day of each month | Xero P&L by month, bills count, bank feed | None. Report: months with no payroll, rent or loan entries; Suspense balance; unreconciled count | None | Low. Without it the P&L keeps showing a profit that is not real |
| 17 | 1099 vendor set-up | Once before January 2027, then when a new contractor is paid | Xero contacts and bills. W-9s in email | Contact 1099 fields | Field change, human approves | Wrong filings with the IRS |

Order that the evidence supports: jobs 12, 14, 15 and 16 write nothing and can start at once. Jobs 1 to 3 extend a draft-only path that already exists. Jobs 5, 7 and 10 address the largest hole (no outflows recorded since August) but need a human decision on account mapping and on who approves. Jobs 6 and 9 should wait until bank feed data can be read.

---

## 6. What could not be read, and why

| Item | Status | Why |
|---|---|---|
| DRAFT, SUBMITTED and VOIDED sales invoices, including INV-0002 | NOT MEASURED | The connector's invoice tool accepts only UNPAID and PAID and returns only AUTHORISED and PAID |
| DRAFT bills | NOT MEASURED | Same limit on the bills tool |
| Who created or changed any Xero record, and when | NOT MEASURED | The connector returns no user identity, no created or updated timestamps and no history |
| Tracking values on invoice and bill lines | NOT MEASURED | Not returned by the connector |
| Bank statement lines, bank feed status, count of unreconciled statement lines, actual bank balances | NOT MEASURED | The bank tool returns only unreconciled accounting-side entries |
| Reconciled bank transactions (spend and receive money) | NOT MEASURED | Same. Their absence was inferred from the P&L |
| Lock dates, period close status | NOT MEASURED | No tool |
| Invoice number counter (next number) | NOT MEASURED | Not exposed by the Xero API (docs/STATE-2026-10-31.md) |
| Individual loan and liability account balances | NOT MEASURED | Only balance sheet totals were read |
| Full chart of accounts, line by line | Partly read | Output too large. Counts and bank accounts extracted only |
| Invoices dated 2026-01-01 to 2026-08-08, by contact | Partly read | Count and number range recorded. Only Masen was itemised |
| Xero organisations for Marmik HoldCo, Vault, Slate, Design Intelligence | NOT MEASURED | Only Brooks Stevens Inc is connected. Whether the others exist cannot be established |
| ADP (payroll registers, amounts, pay dates actually run) | NOT MEASURED | No ADP connector. Only ADP emails were seen |
| Mailboxes other than Michael's | NOT MEASURED | Only one mailbox is connected |
| Most Outlook items in section 3 | Summary only | Each full email is 10,000 to 50,000 characters of HTML. 6 threads were opened in full. The rest are marked "summary only" |
| "Programs silent 10+ working days" digest (Foxxtecca, Obsidian) | Summary only | Not opened. No Xero contact check was made for Obsidian |
| DocuSign agreements (the Agreements API) | NOT MEASURED | The call was refused: the feature is not part of the account's DocuSign subscription. The envelope list was read and holds 1 envelope |
| DocuSign envelopes for any Brooks Stevens login | NOT MEASURED | The connected DocuSign user is mike@vaultaftermarket.com. Whether a separate Brooks Stevens DocuSign account exists cannot be established |
| HubSpot deals closed before 2026-06-10, and open deals | Not in scope | Only closed-won in the last 180 days was requested and read |
| Chase, Mercury, Square | NOT MEASURED | No connector |

### What the read-only Xero connector means for an agent that has to write

The Xero connector in this environment has only "get" tools. It cannot create or change anything in Xero. Four consequences:

1. Any ops agent that writes to Xero must go through a different route. The only one that exists today is the HoldCo OS app's own Xero connection, which by decision writes DRAFT sales invoices only (docs/DECISIONS.md). Bills, payments, bank coding, journals, contacts, attachments and tracking options would each need that connection's permissions widened and new code. That is a build decision for the operator, not something to assume.
2. An agent using this connector cannot see its own drafts. A draft pushed by HoldCo OS is invisible here, so the agent cannot confirm the push landed or detect a duplicate draft. Read-back has to go through the same connection that wrote.
3. An agent cannot tell who wrote a record or when. It cannot tell its own work from a human's, and it cannot measure how late an entry was made. The app has to keep its own log of every write.
4. Bank reality is out of sight. Without statement lines an agent can say "this bill has no payment in Xero" but not "this payment left the bank". Until bank data is readable, payment capture (jobs 6 and 9) has to be "propose, human confirms".

Until a write route is agreed, the useful agent jobs are the ones that write nothing to Xero: tie-outs, exception lists, drafted emails for Michael, and the completeness check.

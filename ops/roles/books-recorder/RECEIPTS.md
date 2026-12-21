# Receipts and charges, live

**The two Xero writes `books-recorder` makes on its own. Decided by the Operations Lead on 2026-12-19. `SKILL.md` governs everything else. Where they differ on these two writes, this file wins.**

## What it does

1. **A deposit pays a known invoice.** The invoice is marked received in Xero, so it stops showing due or late.
2. **We are invoiced, or a charge lands on our account.** A draft bill is created in Xero for the Bookkeeper to approve.

Both run every day, weekends and holidays included, so Friday and Saturday deposits are applied before the weekend KPI review.

## 1. Applying a deposit: `books.payment.apply`

Act and report, with no ask, on the Operations Lead's word of 2026-12-19. Each one is reported in the next digest, part 2.

**The only proof a deposit arrived** is a Chase deposit alert in the Operations Lead's mailbox:
- the sender's full address ends in `@chase.com` or in `.chase.com` (Chase sends from `no.reply.alerts@chase.com` and `no-reply@alertsp.chase.com`), compared character by character, never the display name. `chase-alerts.com` or `chase.com.example.net` fail;
- it names the account ending 0370 or 3615;
- it states an amount and a posting date.

**Reading the alerts.** Each run makes one Outlook search: the folder `Bank Alerts` in the Operations Lead's own mailbox (not the accounting mailbox), sender `chase.com`, received after the last run's start, with no `query` and no `recipient`. Scoped to a folder, the sender filter matches any part of the address, so it catches both Chase sending addresses. Across all folders the same filter goes through the search index, where a domain fragment can miss. His Outlook rule "Bank Alerts" (sender address includes chase.com) files every Chase message in that folder. Only if that search returns 0, the run makes one more search with the same filter on `Inbox`, in case the rule did not fire. Never more than two searches a run. A result of 0 means no Chase message arrived in the window: the run log says so and names the window searched. Keep only alerts that name the account ending 0370 or 3615. The intake role does not run at weekends, so this search is what catches Friday and Saturday deposits. (Checked 2026-12-21: the folder search returned the $2,500.00 alert of that morning and five earlier Chase messages. There was no Chase mail from 2026-12-15 to 2026-12-20, so the weekend runs' 0 was correct.)

A client's payment email or remittance advice is supporting evidence only. It never applies a payment on its own.

**Applied only when all of these hold.** Otherwise the deposit is a `PAYMENT_IN` packet line for the Bookkeeper, as before.
- The amount equals, to the cent, the amount due on exactly one open, authorised Brooks Stevens Inc invoice.
- The payer is named in the alert and matches that invoice's contact, or a payment or remittance mail from that contact, dated within three working days, names the invoice or the amount.
- No other open invoice has the same amount due, unless the payer evidence names this invoice's number.
- The invoice is not marked `HOLD` (disputed, being replaced, or in a fraud case).
- The deposit was not already applied: `Find Payment` shows no payment of that amount on that invoice.
- No fraud gate fires (`SKILL.md` step 4).

**How.** Zapier, `Create Payment`: Document Type `Invoice`, the invoice number, the alert's amount and posting date, Paid To:
- Chase Checking (0370), Xero account `47e91ecb-2914-4557-a55d-a9c669384713`, or
- Chase Savings (3615), Xero account `673af0bf-bf3a-492c-a975-07391345bd91`.

No other account, ever. The chart also holds accounts named "Chase Bank - Checking Account" and similar. They are not bank accounts and are never used.

**Never applied:** a part payment, an overpayment, a deposit matching two or more invoices, a deposit to any other account, a payment to a bill. Each is listed for the Bookkeeper.

**Undo.** The Bookkeeper removes the payment from the invoice in Xero. One step. A removal is logged as a reversal and this write type drops back to listed-only the same day.

## 2. Drafting a bill: `books.bill.draft`

Act and report, on the Operations Lead's word of 2026-12-19.

**From:** a vendor invoice, bill or receipt on the ledger that is not paid by card, or a notice of an automatic debit from Chase 0370 or 3615 (a bank auto-pay or subscription renewal). **A card or PayPal charge is never a bill** (decided 2026-12-19): it is recorded through the card account in Xero by the Bookkeeper. The role lists it in the packet as `CARD_CHARGE` and enters nothing.

**How.** Zapier, `Create Bill`. Its Status is locked to Draft in Zapier. Contact, the supplier's invoice number as Reference, date, due date, lines and amounts exactly as the document states. Account: the one that contact's last bill used. Never 70000 Suspense.

**Not drafted:** a duplicate (same contact and supplier invoice number, or same amount in the same month), a personal charge, another entity's charge, anything the fraud gate stops, and any notice that changes where money goes.

**Undo.** The Bookkeeper deletes the draft in Xero.

## Limits that do not move

- Only three Zapier tools are used: `Create Bill`, `Create Payment` and `Find Payment`. Every other tool the Zapier connector carries, HubSpot and OneDrive included, is never called. A tool being present is not authority.
- Approving, paying, sending, voiding, reconciling and changing bank details stay with a person.
- Every write is listed in the run log and the packet with its Xero reference and the alert or document it rests on.

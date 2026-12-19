# Seat: Bookkeeper

**Draft, 2026-12-19. Not in effect.** Held today by the Operations Lead, interim, for the catch-up (decided 2026-12-07). This page says what the seat would hand to another person. It takes effect when the Operations Lead names a holder and the registry seat line is changed on that word.

## Why the seat exists

`books-recorder` does the data entry. A person must still approve, reconcile and close the month, and own the August to December catch-up. Today that person is the Operations Lead, who also holds the four other seats. The catch-up has not started because no one has time to supply the statements and approve the batches.

## What the seat decides

- **Approves draft bills** the role enters in Xero, singly or a batch at a time, and authorises them for payment.
- **Owns the catch-up** (`roles/books-recorder/CATCHUP.md`): says go on each month, supplies the documents, signs each month done in the answers file.
- **Settles what the role only lists:** part payments, overpayments, deposits that match more than one invoice or none, bills to show as paid, anything from an account other than Chase 0370 or 3615.
- **Reconciles** the bank accounts and the card in Xero and **closes the month.**
- **Reverses** a payment the role applied wrongly. A reversal drops that write type to listed-only the same day (`RECEIPTS.md`).
- **Sets the account mapping** for wages, payroll taxes, benefits and loan payments, in writing, before payroll lines are entered.

## What reaches the seat from the team

| From | What | When |
|---|---|---|
| `books-recorder` | Posting packet `proposed/books-recorder_<date>.md`: draft bills entered, payments applied, lines listed for a person | Daily, 06:00, weekends included |
| `books-recorder` | Catch-up batches of at most 25 drafts, `BATCH <date>-<n>` | On the seat's word, one month at a time |
| `books-recorder` | Monday line: unkeyed lines and the oldest one | Weekly |
| `loop-tracker` | Overdue receivables, from the role's aging facts, with a drafted reminder as text | As they age |
| `obligations-keeper` | Payroll dates, renewals, tax and lender dates, failed payments | As they fall due |
| `ops-lead` | Bookkeeper items in the daily digest | Weekdays 06:50 |

Volume seen: 39 money events routed to the books role in the week of 2026-12-14. The catch-up floor is 29 entries before a statement is opened (`roles/books-recorder/BACKFILL_2026-12-07.md` section 5).

## What the seat supplies

No connector reaches these. The catch-up cannot start without them.

- ADP payroll registers and benefit invoices from 2026-08-01.
- Chase Checking 0370 and Business Card 1009 statements, August to December.
- The office lease.
- Lender statements: LEAF, Headway Capital, CapNOW.
- The written account mapping above.

## What the seat never hands to an agent

Approving, authorising for payment, paying, voiding, crediting, journals, reconciling, closing, anything in payroll, bank details. These are A4 in `OPS_REGISTRY.md` for every role.

## Access the holder needs

- Xero: a user who can approve bills and reconcile. Adviser or Standard. The Operations Lead adds the user in Xero.
- Chase: view-only statements for 0370, 3615 and 1009. No payment rights unless the firm decides so separately.
- ADP: reports only.
- OneDrive: read `_SHARED\OPS\proposed\` and `runs\`, write `_SHARED\OPS\answers\`.

## Who can hold it

1. **An outside bookkeeper or the firm's accountant**, monthly engagement. Best fit: the catch-up and the close are recurring, bounded work.
2. **A staff member with bookkeeping experience**, part time.
3. **The Operations Lead**, as today. Only if the catch-up is accepted as slow.

The holder must not be the person who requests payments to themselves. The role's fraud gate (`roles/books-recorder/SKILL.md` section 6, step 4) assumes a second person.

## What changes on handover

1. A dated line in `OPS_REGISTRY.md` section 8 and the seat line in section 2 change to the holder's title.
2. Bookkeeper items get their own section in the digest, or the holder reads the books packet and answers in `answers/` directly. Which one: the Operations Lead decides at handover.
3. Nothing else. Every role names the seat by title.

## First thirty days

1. Week 1: access set up. The holder reads `CATCHUP.md`, `RECEIPTS.md` and the first week of live packets.
2. Week 1: the holder supplies the August documents and the account mapping. August is entered as draft batches.
3. Weeks 2 to 4: one month a week, September to December, each signed in the answers file.
4. Each week: approve the week's draft bills, settle the listed lines, reconcile 0370, 3615 and 1009.
5. Day 30: December closed, or the open items named with the document each one waits on.

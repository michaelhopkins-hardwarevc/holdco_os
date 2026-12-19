# CHAINS B: C9 to C17

**Chain bodies, C9 to C17. The index, the event kinds, the single-step events, the hand-off matrix and the rules are in `CHAINS.md`. C1 to C8 are in `CHAINS_A.md`. Levels A0 to A4 are in `OPS_OS.md` section 5.**

Moved here from `CHAINS.md` on 2026-12-08, text preserved, with the reconciliation edits listed in `REVIEW_2026-12-07.md`.

---

## C9. Money arrives, or does not

**Trigger:** `payment.received` from a remittance mail. No agent can read the bank feed: remittance mail is the fallback, and a payment seen only there is low confidence until Xero shows it. `invoice.overdue` from Xero aging. Clock: one working day.

Received:
1. `books-recorder` matches the payment to the invoice. Where a Chase deposit alert matches one open invoice exactly, it applies the payment in Xero (live from 2026-12-19, `roles/books-recorder/RECEIPTS.md`). Any other match is listed in its posting packet for the Bookkeeper seat, which reconciles. The role never reconciles.
2. `loop-tracker` closes the payment loop. **A1.**
3. `crm-recorder` logs it on the deal. HubSpot. **A1.**

Overdue:
1. `loop-tracker` drafts the reminder at 7, 21 and 45 days past due, each firmer, naming the invoice number and amount as Xero holds them. **A3**, human sends. No draft carries bank or payment details. Payment instructions go out only from the locked template, to an address on the client record, on a human send.
2. `ops-lead` lists receivables past 45 days in **Only you** once a week.

## C10. A bill arrives

**Trigger:** `bill.received` or `expense.receipt` from mail or `_INBOX`. `bill.due` from `OBLIGATIONS.md` or Xero. `payment.made` from a confirmation. `payment.failed` from a notice. Clock: one working day. A failed payment is at the top of the ledger the sweep that sees it and in the next digest.

1. `books-recorder` extracts vendor, amount, date and due date from the attachment on the mail itself, and lists the bill in its posting packet with the account code used for that vendor last time. Where that code is Suspense it proposes none and asks. Once Zapier Xero is connected it enters the bill in Xero as DRAFT only and reports it. **A1.** A new contact the draft needs is **A1**, matched on exact name and domain first, with the lookalike check. Until Zapier Xero is connected the bill is a packet line, **A2**, keyed by the Bookkeeper seat. The Bookkeeper seat approves.
2. `records-clerk` files the bill PDF on its own run, after the books run. OneDrive. **A1.** The packet line gains the filed path the next day.
3. `books-recorder` lists bills due in the next seven days in the digest, once a week, with the total.
4. **Human:** payment is approved and made by a person. No agent pays.
5. A failed payment or expiring card is put at the top of the ledger by `ops-intake` at whichever of its three sweeps sees it. `ops-lead` puts it in **Dated and at risk** at the next digest, once, with the service it will cut off and the date. `obligations-keeper` owns the register row. `books-recorder` lists the bill. Repeat notices for the same bill update that one line. Nine unread notices for one invoice is the failure this step exists to end.
6. `payment.made`: when a payment confirmation is seen, `books-recorder` lists it in the posting packet against the bill it settles, for the Bookkeeper. The match is listed, never applied. No bill is shown paid on a mail alone.

## C11. An obligation notice arrives

**Trigger:** `obligation.notice` or `subscription.change`. A renewal, a filing reminder, an insurance request, a tax notice, a licence, a registered agent mail, a subscription or domain changing or cancelling, a signature request that carries a deadline. Clock: one working day.

1. `obligations-keeper` adds or updates the row in `OBLIGATIONS.md`, the one register for every entity: what, entity, due date, amount, owner, source. **A1.**
2. `obligations-keeper` hands `ops-lead` what falls due in the next 14 days every morning, and the next 30 days each Monday.
3. `calendar-keeper` places a hold two weeks before any date with a penalty, or on the next working day where less than two weeks remain. No attendees. **A1.**
4. `records-clerk` files the notice. OneDrive. **A1.**
5. Anything from a tax authority, a lender or a court goes to **Only you** the same morning and is never summarised away.

## C12. Someone needs a form from us

**Trigger:** `vendor.form-request`. A client's supplier onboarding, a W-9 request, a certificate of insurance request, an ACH form. Clock: two working days.

1. `records-clerk` finds the current W-9 and COI in the firm folder and lists them as the reply packet. `loop-tracker` drafts the reply. **A3**, human attaches and sends. The packet never carries the banking letter. The locked payment-instructions template is owned by the Operations Lead, and a person attaches and sends it.
2. `loop-tracker` opens a loop: we owe the form. **A1.**
3. `obligations-keeper` records any portal login or renewal the onboarding creates. **A1.**

Banking details go out only on a human send. No agent types an account number into a portal.

## C13. A promise is made or a request arrives

**Trigger:** `promise.made`, `promise.received`, `request.received`. Clock: logged same day.

1. `loop-tracker` adds the loop to `OPEN_LOOPS.md`: who owes whom, what, by when, source. **A1.** Where no date was stated it writes `no date stated` and proposes one. Where the promise is a deliverable with a date on a program, the deliverable lives on the Monday board: `loop-tracker` keeps the loop and it points at the board item `board-recorder` proposes. **A3**, to the Technical Lead.
2. On the due date, for a promise we made: the digest lists it under **Yes or no** with a drafted message or the finished thing if an agent can produce it.
3. On the check date, for a promise owed to us: `loop-tracker` drafts the nudge. **A3**, human sends. Never for a contact inside a BD sequence.
4. A loop closes on evidence: the thing was sent, the answer arrived. Never on age.

## C14. A meeting needs scheduling

**Trigger:** `meeting.needs-scheduling`. A thread where a time is being negotiated, or a next step that names a meeting with no date. Clock: the role's next run, which is at most half a working day.

1. `calendar-keeper` reads the calendar, proposes three slots that respect travel days and the ride blocks, and drafts the reply with the Calendly link for that meeting type, once Calendly is confirmed live at the start of the run. **A3**, human sends. `calendar-keeper` never accepts or declines an external invite. Accepting an internal recurring meeting with no conflict is **A2**.
2. When the time is agreed: proposes the event with the right attendees and location. **A3.** A hold on the seat holder's own calendar with no attendees is **A1.**
3. `ops-intake` picks up the booked meeting on its next sweep. The day before it, `ops-lead` adds one line to the digest where a loop or a chain step with that counterparty is open, from the ledger and `OPEN_LOOPS.md` only. It reads no calendar and no HubSpot.

## C15. A document arrives

**Trigger:** `document.arrived`. An attachment that matters, or a file in `_INBOX`. Clock: per the Friday sweep for bulk, one working day for anything signed or commercial.

1. `records-clerk` classifies it. A signature request or a "completed document" notice is checked against the sender's domain and the envelope in the signing account before it counts as a document: 30 of 47 such notices in the audit window were phishing. The firm's own signing account cannot be read (the connected login is another entity's): there the check is the completion mail against the sender domain, and a person confirms the envelope. Commercial and legal documents are filed to the program folder **and** listed in the digest, replacing the `_REVIEW` holding pattern for documents whose program is evident. **A1** for the copy, the original stays where it was. Where the program is not evident nothing moves and the filing is proposed. **A2.**
2. If it is signed: C5. If it is a bill: C10. If it is a notice: C11. If it is a proposal we sent: C3. If it is a signature request addressed to the firm: `records-clerk` verifies sender and envelope and classifies it. With a deadline, `obligations-keeper` owns the row and the hold request (C11). With none, `loop-tracker` owns a "we owe a signature" loop. **A1.** Signing is **A4**.
3. After a copy is verified in the program folder, `records-clerk` proposes moving the original out of `_REVIEW`, in batches of at most 20. **A2.** The existing Friday sweep applies approved moves. That is how `_REVIEW` shrinks.

## C16. A decision is made

**Trigger:** `decision.made`, from a meeting extract or a sent mail with decision language. Clock: same day.

1. `decision-capture` receives the candidate as `RD-PROPOSED-n` through the CANON_PENDING channel. Existing role, existing boundary. **A2.**
2. `ops-lead` checks what the decision unblocks against open loops and board items and names them in the proposal's `Unblocks` line.
3. The recorders do nothing until the decision is confirmed. A proposed decision is never acted on.

## C17. An account is compromised or a credential is reset

**Trigger:** `security.notice` or `credential.reset`. A password or card is reset, a sign-in or DNS change notice arrives, a mass-delete notice arrives, a lookalike domain is seen. Clock: same morning.

The reason: after the November mailbox compromise, cards and logins were reset and nothing listed what had to be reconnected. Calendly stayed off, the Microsoft 365 card kept declining, a DNS change notice sat unread.

1. `ops-intake` puts the notice on the ledger at top weight and marks the affected mail window as contaminated. **A1.** The window is the one registry value `COMPROMISE_WINDOW`.
2. `obligations-keeper` opens the reconnect checklist from `OBLIGATIONS.md`: every service billed to the card or tied to the login, each with a line to confirm. **A1.** A person runs the checklist.
3. `ops-lead` lists it under **Dated and at risk** every day until each line is confirmed.
4. `crm-recorder` and `loop-tracker` treat any contact, promise or payment instruction first seen inside the contaminated window as unconfirmed until a second surface agrees.
5. **Human:** the security response itself. No agent changes a password, a card, a DNS record or a mail rule. This work belongs to the IT provider seat, vacant today. `ops-intake` routes to it through `ops-lead`.

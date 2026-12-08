# CHAINS

**What each event sets off. This is the relationship map between roles: who hands what to whom, in what order.**

Written 2026-12-07. Read `OPS_OS.md` first. Levels A0 to A4 are defined there in section 5. In the steps below, **A2** marks any proposal; whether it waits for a yes or applies on a default, and who is asked, follows that section. Anything that reaches a counterparty is A3 and a human sends it.

A chain is started by `ops-lead` when the trigger event appears on the ledger. Each step names the role, the system it touches, and the write level. Steps marked **human** are where the work stays with a person on purpose. A chain is closed when every step is done or explicitly waived, and `ops-lead` reports any chain open longer than its clock.

---

## Event kinds

The fixed vocabulary `ops-intake` and `meeting-scribe` use in the `Kind` field. A new kind is added here first, by `ops-architect`, never invented in a run.

| Group | Kinds |
|---|---|
| Relationship | `contact.new`, `intro.made`, `lead.inbound`, `meeting.booked`, `meeting.held`, `relationship.quiet` |
| Sale | `proposal.requested`, `proposal.sent`, `proposal.response`, `deal.verbal-yes`, `agreement.sent`, `agreement.signed`, `po.received`, `deal.lost` |
| Delivery | `program.kickoff`, `deliverable.sent`, `client.feedback`, `review.held`, `date.moved`, `scope.change`, `blocker.raised`, `program.on-hold`, `program.resumed`, `phase.complete`, `program.closed` |
| Money in | `invoice.due`, `invoice.sent`, `payment.received`, `invoice.overdue` |
| Money out | `bill.received`, `bill.due`, `payment.made`, `expense.receipt`, `payment.failed` |
| Admin | `obligation.notice`, `vendor.form-request`, `contractor.engaged`, `subscription.change`, `hr.notice`, `security.notice`, `credential.reset` |
| Cross-cutting | `decision.made`, `figure.stated`, `promise.made`, `promise.received`, `request.received`, `meeting.needs-scheduling`, `document.arrived` |

---

## C1. A new person shows up

**Trigger:** `contact.new` or `intro.made`. A real two-way exchange with someone outside the firm who is not in HubSpot. Clock: one working day.

1. `crm-recorder` creates the contact from the signature block and the thread, matched on the full email address and never on the display name. HubSpot. **A1** only where the email domain already belongs to a company on record. A domain not on record is **A3**, shown beside the nearest known domain so a lookalike is visible. Source line names the evidence.
   The reason: on 2026-11-20 HubSpot auto-created two contacts and a company from `sumnhydraton.com`, a lookalike of a client domain, one under a real contact's name. A record the role suspects is junk is flagged, never deleted or merged.
2. `crm-recorder` logs the exchange as an activity on the contact. HubSpot. **A1.**
3. `ops-intake` adds the counterparty to `ROUTING_RULES.md` as unrouted if the entity or program is not evident. `ops-architect` proposes the rule. **A2.**
4. If the exchange is evidently about work for hire: `crm-recorder` proposes a deal at the entry stage with amount basis stated per `pipeline-precision`. HubSpot. **A2.**

Not in this chain: vendors, recruiters, sales pitches to the firm. Those route to `obligations-keeper` or are ignored by rule.

## C2. A meeting is held

**Trigger:** `meeting.held`. A calendar event whose end time has passed, or a Granola note, or a Teams transcript. Internal meetings are in scope: the standup is where most open items are carried aloud. Steps 2, 3 and 6 apply only where an outside party attended. Clock: one working day.

1. `meeting-scribe` reads the note or transcript and emits one event per decision, commitment, figure, scope change, new party and next step. Ledger. **A0.** If there is no note and no transcript, it emits a single `meeting.held` event marked `Evidence: calendar only` and asks one question in the digest: what came out of it.
2. `crm-recorder` logs the meeting on the contact, company and deal, with the scribe's extract as the note body. HubSpot. **A1.**
3. `crm-recorder` proposes the next step and its date on the deal. HubSpot. **A2.**
4. `board-recorder` posts client feedback as an update on the program item. Monday. **A1.** A date or status change that follows from dated evidence is proposed. **A2.** A change that rests on a decision waits until that decision is confirmed, per C16 step 3.
5. `loop-tracker` adds every promise made and promise received to `OPEN_LOOPS.md`. **A1.**
6. `loop-tracker` drafts the recap email to the outside party. Outlook draft. **A3**, human sends.
7. `calendar-keeper` checks the agreed next meeting is on the calendar. If not, it places a hold with no attendees, **A1**, and asks before any invite goes out. **A3.**
8. `decision-capture` receives anything that reads as a decision of record, as an `RD-PROPOSED` candidate. **A2** through the existing channel.

## C3. A proposal goes out

**Trigger:** `proposal.sent`. A sent mail with a proposal, SOW, quote or estimate attached, or a DocuSign envelope carrying one. Clock: same day.

1. `records-clerk` copies the sent document into the program's project folder under the naming rule and writes the manifest addendum. OneDrive. **A1.**
2. `crm-recorder` proposes the deal stage move to the pipeline's proposal-sent stage, the amount from the document with basis `quoted`, and the close date. HubSpot. **A2.** The stage map from event kind to the pipeline's own stage names lives in the role spec and is confirmed against HubSpot at the start of every run.
3. `crm-recorder` logs the send as an activity and attaches the filed document link. HubSpot. **A1.**
4. `loop-tracker` opens a loop: response owed by the counterparty, check date five working days out. **A1.**
5. On the check date with no response: `loop-tracker` drafts a follow-up. Outlook draft. **A3**, human sends.

## C4. They say yes without paper

**Trigger:** `deal.verbal-yes`. Agreement in a meeting or an email, with no signed document. Weight is always `intention`. Clock: same day.

1. `ops-lead` puts it in **Only you**: a commitment exists with no document. Names the figure if one was stated and where.
2. `loop-tracker` opens a loop: paper owed by us. **A1.**
3. `crm-recorder` proposes the stage move to the pipeline's verbal-commit stage with basis `verbal`. HubSpot. **A2.**
4. **Human:** Commercial Lead issues the paper. `scope-and-proposal` drafts on request.

This chain exists because of 11 August: a price set in a meeting with no artifact.

## C5. An agreement is signed

**Trigger:** `agreement.signed` or `po.received`. A completed DocuSign envelope, a countersigned PDF arriving by mail or in `_INBOX`, or a client purchase order. Weight `commitment`. Clock: one working day.

1. `records-clerk` files the executed copy in the program folder, writes the manifest addendum, and adds the row to `CONTRACT_REGISTER.md`: parties, type, executed date, term, renewal, fee, where filed. OneDrive. **A1.**
2. `crm-recorder` asks the Commercial Lead to mark the deal closed-won with amount basis `contracted`, the filed agreement as evidence. HubSpot. **A3.** Won and lost are never applied on a default.
3. `ops-lead` starts `engagement-kickoff` with the filed document as its proof of commitment. That role produces the engagement record, phase hour budgets, task plan and invoice schedule as drafts.
4. `board-recorder` proposes the summary item on the sprint board from the kickoff's task plan, and the change of any provisional wording to live. Monday. **A3**, to the Technical Lead. A new board is made by a person; the role names that it is needed.
5. `books-recorder` writes the invoice schedule into its posting packet: each milestone or month with amount and date. **A1** for the packet line. Anything that becomes a draft in Xero is **A3** and is keyed by the person who keeps the books, because the connector is read-only.
6. `books-recorder` checks the client exists as a Xero contact with billing details, and the project exists as a tracking option. Proposes what is missing. **A2.**
7. `obligations-keeper` adds any term, renewal or notice date to `OBLIGATIONS.md`. **A1.**
8. `calendar-keeper` proposes the kickoff meeting. **A3**, since it carries attendees.

For an NDA only: steps 1 and 7.

## C6. Something is delivered

**Trigger:** `deliverable.sent`. A sent mail to a client contact with a deliverable attached or linked, or a review held. Clock: one working day.

1. `board-recorder` posts an update on the matching item with what was sent, to whom, and the link. Monday. **A1.**
2. `board-recorder` proposes the status change on the item. Monday. **A2.**
3. `records-clerk` confirms the deliverable is in the program folder. If it exists only as an attachment, files it. OneDrive. **A1.**
4. `loop-tracker` opens a loop: feedback owed by the client, check date per the program's review rhythm. **A1.**
5. If the item is the last in a phase: emits `phase.complete` and starts C8.

## C7. The client asks for something new, or a date moves

**Trigger:** `scope.change`, `date.moved`, `client.feedback` that implies rework, `blocker.raised`. Clock: one working day.

1. `board-recorder` posts the request or the blocker as an update on the program item. Monday. **A1.**
2. `board-recorder` proposes the new date or the blocked status. Monday. **A2.** A new item is **A3**, to the Technical Lead.
3. `ops-lead` compares against the SOW in the contract register. If the request is outside the written scope, it goes to **Only you** as a change-order candidate, with the SOW clause beside it.
4. `loop-tracker` opens a loop for any answer we owe. **A1.**
5. `time-and-margin` is not triggered. It reads the board and the hours on its own Friday run.

## C8. A phase or milestone completes

**Trigger:** `phase.complete`, or a date on the invoice schedule arriving, or month end for time-and-materials work. Clock: two working days.

1. `books-recorder` assembles the invoice as a posting packet line: client, lines from the schedule or from approved hours in HoldCo OS, tracking option, reference with project number and name. **A1** for the packet. The draft in Xero is **A3**: a manager makes it through the HoldCo OS push, which carries the reconciliation guard, or the bookkeeper keys it. Xero drafts cannot be read back through the connector, so the packet line carries its own id and the role checks the next run for an invoice with that reference before listing it again.
2. **Human:** Commercial Lead approves and sends the invoice.
3. `crm-recorder` logs the invoice on the deal. HubSpot. **A1.**
4. `board-recorder` proposes the phase closed and the next phase opened. Monday. **A2.**
5. `loop-tracker` opens a loop: payment owed, check date at terms. **A1.**
6. If it is the final phase: `ops-lead` starts `engagement-closeout`.

## C9. Money arrives, or does not

**Trigger:** `payment.received` from a remittance mail or the bank feed. `invoice.overdue` from Xero aging. Clock: one working day.

Received:
1. `books-recorder` matches the payment to the invoice and lists the match in its posting packet for the person who reconciles. **A1** for the packet line. The role never reconciles.
2. `loop-tracker` closes the payment loop. **A1.**
3. `crm-recorder` logs it on the deal. HubSpot. **A1.**

Overdue:
1. `loop-tracker` drafts the reminder at 7, 21 and 45 days past due, each firmer, naming the invoice number and amount as Xero holds them. Outlook draft. **A3**, human sends. No draft carries bank or payment details. Payment instructions go out only from the locked template, to an address on the client record, on a human send.
2. `ops-lead` lists receivables past 45 days in **Only you** once a week.

## C10. A bill arrives

**Trigger:** `bill.received` from mail or `_INBOX`. `bill.due` from `OBLIGATIONS.md` or Xero. `payment.failed` from a notice. Clock: one working day, same day for a failed payment.

1. `books-recorder` extracts vendor, amount, date and due date from the attachment on the mail itself, and lists the bill in its posting packet with the account code used for that vendor last time. Where that code is Suspense it proposes none and asks. **A1** for the packet line. The bill in Xero is keyed by the person who keeps the books.
2. `records-clerk` files the bill PDF on its own run, after the books run. OneDrive. **A1.** The packet line gains the filed path the next day.
3. `books-recorder` lists bills due in the next seven days in the digest, once a week, with the total.
4. **Human:** payment is approved and made by a person. No agent pays.
5. A failed payment or expiring card is routed by `ops-intake` to `ops-lead` at whichever of its three sweeps sees it, and goes straight to **Dated and at risk**, once, with the service it will cut off and the date. Repeat notices for the same bill update that one line. Nine unread notices for one invoice is the failure this step exists to end.

## C11. An obligation notice arrives

**Trigger:** `obligation.notice`. A renewal, a filing reminder, an insurance request, a tax notice, a licence, a registered agent mail. Clock: one working day.

1. `obligations-keeper` adds or updates the row in `OBLIGATIONS.md`: what, entity, due date, amount, owner, source. **A1.**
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

1. `loop-tracker` adds the loop to `OPEN_LOOPS.md`: who owes whom, what, by when, source. **A1.** Where no date was stated it writes `no date stated` and proposes one.
2. On the due date, for a promise we made: the digest lists it under **Yes or no** with a drafted message or the finished thing if an agent can produce it.
3. On the check date, for a promise owed to us: `loop-tracker` drafts the nudge. Outlook draft. **A3**, human sends.
4. A loop closes on evidence: the thing was sent, the answer arrived. Never on age.

## C14. A meeting needs scheduling

**Trigger:** `meeting.needs-scheduling`. A thread where a time is being negotiated, or a next step that names a meeting with no date. Clock: the role's next run, which is at most half a working day.

1. `calendar-keeper` reads the calendar, proposes three slots that respect travel days and the ride blocks, and drafts the reply with the Calendly link for that meeting type, once Calendly is confirmed live at the start of the run. Outlook draft. **A3**, human sends.
2. When the time is agreed: proposes the event with the right attendees and location. **A3.** A hold on the seat holder's own calendar with no attendees is **A1.**
3. `ops-intake` picks up the booked meeting on its next sweep and the day before it, `ops-lead` adds a prep line to the digest from HubSpot and the last ledger events for that counterparty.

## C15. A document arrives

**Trigger:** `document.arrived`. An attachment that matters, or a file in `_INBOX`. Clock: per the Friday sweep for bulk, one working day for anything signed or commercial.

1. `records-clerk` classifies it. A signature request or a "completed document" notice is checked against the sender's domain and the envelope in the signing account before it counts as a document: 30 of 47 such notices in the audit window were phishing. Commercial and legal documents are filed to the program folder **and** listed in the digest, replacing the `_REVIEW` holding pattern for documents whose program is evident. **A1** for the copy, the original stays where it was. Where the program is not evident nothing moves and the filing is proposed. **A2.**
2. If it is signed: C5. If it is a bill: C10. If it is a notice: C11. If it is a proposal we sent: C3.

## C16. A decision is made

**Trigger:** `decision.made`, from a meeting extract or a sent mail with decision language. Clock: same day.

1. `decision-capture` receives the candidate as `RD-PROPOSED-n` through the CANON_PENDING channel. Existing role, existing boundary. **A2.**
2. `ops-lead` checks what the decision unblocks against open loops and board items and names them in the proposal's `Unblocks` line.
3. The recorders do nothing until the decision is confirmed. A proposed decision is never acted on.

## C17. An account is compromised or a credential is reset

**Trigger:** `security.notice` or `credential.reset`. A password or card is reset, a sign-in or DNS change notice arrives, a mass-delete notice arrives, a lookalike domain is seen. Clock: same morning.

The reason: after the November mailbox compromise, cards and logins were reset and nothing listed what had to be reconnected. Calendly stayed off, the Microsoft 365 card kept declining, a DNS change notice sat unread.

1. `ops-intake` puts the notice on the ledger at top weight and marks the affected mail window as contaminated. **A1.**
2. `obligations-keeper` opens the reconnect checklist from `OBLIGATIONS.md`: every service billed to the card or tied to the login, each with a line to confirm. **A1.**
3. `ops-lead` lists it under **Dated and at risk** every day until each line is confirmed.
4. `crm-recorder` and `loop-tracker` treat any contact, promise or payment instruction first seen inside the contaminated window as unconfirmed until a second surface agrees.
5. **Human:** the security response itself. No agent changes a password, a card, a DNS record or a mail rule. This work belongs with an IT provider.

---

## Who hands to whom

Read across: the row's role hands work to the column's role.

| From \ To | intake | scribe | crm | board | books | records | calendar | loops | obligations | lead |
|---|---|---|---|---|---|---|---|---|---|---|
| `ops-intake` | | meetings | events | events | events | events | events | events | events | ledger |
| `meeting-scribe` | events | | extract | extract | figures | | next meeting | promises | | decisions |
| `crm-recorder` | | | | | | | | | | run log |
| `board-recorder` | phase complete | | | | | | | | | run log |
| `books-recorder` | overdue, paid | | | | | | | | | run log |
| `records-clerk` | signed, bill, notice | | filed link | filed link | filed bill | | | | term dates | run log |
| `calendar-keeper` | | | | | | | | | | run log |
| `loop-tracker` | | | | | | | | | | due loops |
| `obligations-keeper` | due dates | | | | bills due | | holds | | | due list |
| `ops-lead` | | | answers | answers | answers | answers | answers | answers | answers | |

Two rules keep this table from becoming a tangle.

**A recorder never calls another recorder.** It writes a new event to the ledger and the next sweep routes it. Slower by one cycle, and it means every hand-off is on the record.

**Answers flow down from one place.** Michael's yes and no reach the recorders only through `ops-lead` and the answers file, never through a side conversation with one role.

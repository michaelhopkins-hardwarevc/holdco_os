# CHAINS A: C1 to C8

**Chain bodies, C1 to C8. The index, the event kinds, the single-step events, the hand-off matrix and the rules are in `CHAINS.md`. C9 to C17 are in `CHAINS_B.md`. Levels A0 to A4 are in `OPS_OS.md` section 5.**

Moved here from `CHAINS.md` on 2026-12-08, text preserved, with the reconciliation edits listed in `REVIEW_2026-12-07.md`.

---

## C1. A new person shows up

**Trigger:** `contact.new` or `intro.made`. A real two-way exchange with someone outside the firm who is not in HubSpot. Clock: one working day.

1. `crm-recorder` creates the contact from the signature block and the thread, matched on the full email address and never on the display name. HubSpot. **A1** only where the email domain already belongs to a company on record. A domain not on record is **A3**, shown beside the nearest known domain so a lookalike is visible. Source line names the evidence.
   The reason: on 2026-11-20 HubSpot auto-created two contacts and a company from `sumnhydraton.com`, a lookalike of a client domain, one under a real contact's name. A record the role suspects is junk is flagged, never deleted or merged.
2. `crm-recorder` logs the exchange as an activity on the contact. HubSpot. **A1.**
3. `ops-intake` adds the counterparty to `ROUTING_RULES.md` as unrouted if the entity or program is not evident. `ops-architect` proposes the rule. **A2.**
4. If the exchange is evidently about work for hire: `crm-recorder` proposes a deal at the entry stage with amount basis stated per `pipeline-precision`. HubSpot. **A2.**
5. HubSpot's automatic contact creation from logged mail stays on (decided 2026-12-07). Every run, `crm-recorder` lists contacts and companies created since its last run by automatic logging (source BCC logging or domain auto-create) and tests each against the domain guard. Known domain: left as is. Unknown domain: a flag note "auto-created, unverified", **A1**, and one ask in Group B to keep or archive. Lookalike of a known domain: a flag note, **A1**, and an urgent item, class 3 (`QUICK_ACCEPT.md`). No role archives or deletes.

Not in this chain: vendors, recruiters, sales pitches to the firm. Those route to `obligations-keeper` or are ignored by rule.

## C2. A meeting is held

**Trigger:** `meeting.held`. A calendar event whose end time has passed, or a Granola note. No transcript can be read today (Teams returns 403, the notetaker plan gives none): the Granola note is the fallback. Internal meetings are in scope: the standup is where most open items are carried aloud. Steps 2, 3 and 6 apply only where an outside party attended. Clock: one working day.

1. `meeting-scribe` reads the note or transcript and emits one event per decision, commitment, figure, scope change, new party and next step. Ledger. **A0.** If there is no note and no transcript, it emits a single `meeting.held` event marked `Evidence: calendar only` and asks one question in the digest: what came out of it.
2. `crm-recorder` logs the meeting on the contact, company and deal. HubSpot. **A1.** The scribe's extract is the note body only when no figure in it is unconfirmed (a figure needs a second source) and the meeting is not on the private list in `ROUTING_RULES.md`. Otherwise the note carries title, time and attendees, and the extract is proposed. **A2.**
3. `crm-recorder` proposes the next step and its date on the deal. HubSpot. **A2.**
4. `board-recorder` posts client feedback as an update on the program item. Monday. **A1.** A date or status change that follows from dated evidence is proposed. **A2.** A change that rests on a decision waits until that decision is confirmed, per C16 step 3.
5. `loop-tracker` adds every promise made and promise received to `OPEN_LOOPS.md`. **A1.** A promise that is a dated deliverable on a program follows C13 step 1.
6. `loop-tracker` drafts the recap email to the outside party. **A3**, human sends.
7. `calendar-keeper` checks the agreed next meeting is on the calendar. If not, it places a hold with no attendees, **A1**, and asks before any invite goes out. **A3.**
8. `decision-capture` receives anything that reads as a decision of record, as an `RD-PROPOSED` candidate. **A2** through the existing channel.

## C3. A proposal goes out

**Trigger:** `proposal.sent` or `agreement.sent`. A sent mail with a proposal, SOW, quote, estimate or agreement attached, or a DocuSign envelope carrying one. The firm's own signing account cannot be read: the sent mail is the fallback. Clock: same day.

1. `records-clerk` copies the sent document into the program's project folder under the naming rule and writes the manifest addendum. OneDrive. **A1.**
2. `crm-recorder` proposes the deal stage move to the pipeline's proposal-sent stage (contract-sent for `agreement.sent`), the amount from the document with basis `quoted`, and the close date. HubSpot. **A2.** The stage map from event kind to the pipeline's own stage names lives in the role spec and is confirmed against HubSpot at the start of every run.
3. `crm-recorder` logs the send as an activity and attaches the filed document link. HubSpot. **A1.**
4. `loop-tracker` opens a loop: response owed by the counterparty, check date five working days out. **A1.**
5. On the check date with no response: `loop-tracker` drafts a follow-up. **A3**, human sends. Never for a contact inside a BD sequence: the BD program keeps its own gate and send log for those.
6. On `proposal.response`: `crm-recorder` logs it, **A1**, and proposes the stage move, **A2**. `loop-tracker` closes the loop on that evidence. **A1.**

## C4. They say yes without paper

**Trigger:** `deal.verbal-yes`. Agreement in a meeting or an email, with no signed document. Weight is always `intention`. Clock: same day.

1. `ops-lead` puts it in **Only you**: a commitment exists with no document. Names the figure if one was stated and where.
2. `loop-tracker` opens a loop: paper owed by us. **A1.**
3. `crm-recorder` proposes the stage move to the pipeline's verbal-commit stage with basis `verbal`. HubSpot. **A2.**
4. **Human:** Commercial Lead issues the paper. `scope-and-proposal` drafts on request.

This chain exists because of 11 August: a price set in a meeting with no artifact.

## C5. An agreement is signed

**Trigger:** `agreement.signed` or `po.received`. A completed DocuSign envelope, a countersigned PDF arriving by mail or in `_INBOX`, or a client purchase order. Weight `commitment`. Clock: one working day. The firm's own envelopes cannot be read (the connected login is another entity's): the completion mail, checked against the sender domain, is the fallback, and the register row reads reported executed, not verified until a person confirms.

1. `records-clerk` files the executed copy in the program folder, writes the manifest addendum, and adds the row to `CONTRACT_REGISTER.md`: parties, type, executed date, term, renewal, fee, where filed. OneDrive. **A1.**
2. `crm-recorder` asks the Commercial Lead to mark the deal closed-won with amount basis `contracted`, the filed agreement as evidence. HubSpot. **A3.** Won and lost are never applied on a default.
3. `ops-lead` starts `engagement-kickoff` with the filed document as its proof of commitment. That role produces the engagement record, phase hour budgets, task plan and invoice schedule as drafts. It is built and has never run: until its first run the step is a line in **Only you**.
4. `board-recorder` proposes the summary item on the sprint board from the kickoff's task plan, and the change of any provisional wording to live. Monday. **A3**, to the Technical Lead. A new board is made by a person; the role names that it is needed. The client access checklist is proposed as a board item, to the Technical Lead. **A3.** A person grants each access. The contract state is noted on the program's summary item as an update. **A1.**
5. `books-recorder` writes the invoice schedule into its posting packet: each milestone or month with amount and date. **A2** for the packet line. Once Zapier Xero is connected, `books-recorder` enters each draft sales invoice in Xero as DRAFT only, on a yes. **A2** `ASK`, Group A. Until then the Bookkeeper seat keys it, because the connector the team uses is read-only. Approving and sending stay with a person.
6. `books-recorder` checks the client exists as a Xero contact with billing details, and the project exists as a tracking option. Proposes what is missing. **A2.** Once Zapier Xero is connected, a new contact a draft needs is **A1**, matched on exact name and domain first, with the lookalike check.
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
3. `ops-lead` puts the request in **Only you** beside the SOW clause the contract register points to. The Engagement Lead decides whether it is a change order. The lead compares nothing and judges nothing.
4. `loop-tracker` opens a loop for any answer we owe. **A1.** It drafts the change note to the client for the Engagement Lead. **A3**, human sends.
5. `time-and-margin` is not triggered. Its schedule has been dead since September. If restarted it reads the board and the hours on its own run.

## C8. A phase or milestone completes

**Trigger:** `phase.complete`, or `invoice.due` (a date on the invoice schedule arriving), or month end for time-and-materials work, or the Friday of a time-billed program. `invoice.sent` enters at step 3. Clock: two working days.

1. `books-recorder` assembles the invoice as a posting packet line: client, lines from the schedule or from approved hours in HoldCo OS, tracking option, reference with project number and name. HoldCo OS is the system of record for hours. Where hours were not captured there, the packet line says so and names the timesheet mail as the fallback evidence. **A2** for the packet line. The draft in Xero: once Zapier Xero is connected, `books-recorder` enters it as DRAFT only, on a yes. **A2** `ASK`, Group A. Until then a manager makes it through the HoldCo OS push, which carries the reconciliation guard, or the Bookkeeper seat keys it. One invoice, one route. Xero drafts cannot be read back through the connector, so the packet line carries its own id and the role checks the next run for an invoice with that reference before listing it again.
2. `loop-tracker` drafts the invoice cover note. **A3.** **Human:** Commercial Lead approves and sends the invoice. `ops-intake` records the send as `invoice.sent`.
3. `crm-recorder` logs the invoice on the deal. HubSpot. **A1.** `board-recorder` posts it on the program item. Monday. **A1.**
4. `board-recorder` proposes the phase closed and the next phase opened. Monday. **A2.**
5. `loop-tracker` opens a loop: payment owed, check date at terms. **A1.**
6. If it is the final phase: `ops-lead` starts `engagement-closeout`, when built. Until then the step is a line in **Only you**.

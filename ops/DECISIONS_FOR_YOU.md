# Decisions for you

Written 2026-12-07. Twelve items: seven decisions about the team (1 to 7) and five things only the seat holder can do (8 to 12). Each has the context, a recommendation, and the risk on both sides. The ten smaller yes or no questions from the first digest follow in a short table.

Facts come from the audits and first runs of 2026-12-07 and carry their source. Recommendations and risks are the design session's judgment, not evidence.

**State.** Decisions 1 to 7 were answered on 2026-12-07. The answers and what each set off are in the table below. Items 8 to 12 and questions Y1 to Y10 are open. Nothing from Y1 to Y10 has been applied.

---

## Answered 2026-12-07

| # | Your answer | What was done | What is left, and whose it is |
|---|---|---|---|
| 1 | Not yet. Build an interim way to escalate the urgent with its change, and a quick accept, so the approval load stays light | `QUICK_ACCEPT.md` written and wired into every role: an urgent lane, one daily reply, and `always` per write type | A daily digest run is not scheduled. It was not in the runs you approved. One yes starts it |
| 2 | The Operations Lead keeps the books for the catch-up. The role does the data entry now and going forward | `books-recorder` respecified: it enters draft bills and draft invoices in Xero, in batches of at most 25. It never approves, sends, pays, voids or reconciles | Yours: connect Xero in Zapier. Until then the role keeps producing the packet |
| 3 | Yes | Four scheduled tasks created, all in shadow, all paused. A task made from a cloud session carries no connectors, so none can read mail or files yet. The list is in `answers/APPLIED_2026-12-07.md` | Yours: open each task in the Claude app, add the connectors listed for it, switch it on |
| 4 | Yes | Two contacts and one company on the lookalike domain renamed "LOOKALIKE DO NOT USE" and flagged with a note. A note also sits on the real deal and company | Yours: archive the three records in HubSpot. The connector cannot archive |
| 5 | Yes | Design copied to `_PROJECTS\_SHARED\OPS\`. Registry snapshot taken. The registry pointer waits in `_INBOX` for the 05:34 canon sync | Nothing, if the canon sync runs. If it does not, the pointer file stays in `_INBOX` |
| 6 | No. Automatic contact creation stays on | `crm-recorder` now tests every auto-created contact and company against the domain guard on each run | Nothing. It applies once `crm-recorder` is scheduled |
| 7 | Ok | Recorded as yours | Yours: reactivate Calendly, a working card on the Microsoft account, connect the firm's DocuSign login |

Before and after for every outside write: `answers/APPLIED_2026-12-07.md`.

To answer anything still open, reply by number. Example: "Y1 yes, Y4 yes, 10 done".

---

## Part A. Seven decisions about the team

Answered. The text below is what you decided on, kept as the record.

### 1. May the team apply a proposed change when nobody says no within two working days?
**Context.** The standing rule is that no agent changes a record without approval. The audits found that rule is why records go stale: asks sat with one approver. One question stayed open from 2026-11-17 across fifteen runs (audit 07). The design allows a default per write type, off for the whole team today.
**Recommendation.** Not yet. Keep every change on ask for the first two weeks. Then turn it on one write type at a time, starting with deal next steps and board statuses, after ten working days at 95 percent accepted unchanged.
**Risk if yes now.** A wrong value lands in HubSpot or monday.com while you are not looking. The auditor that samples writes has not run since 2026-09-14, so nothing would catch it.
**Risk if never.** The team becomes one more queue you do not have time to answer. Records stay stale and the build pays back little.

### 2. Who keeps the books?
**Context.** No bill has been entered since 2026-08-03. Xero shows 178 open bills, $465,257.40, all overdue, and wage, payroll tax and rent accounts at $0.00 for the year (audit 02). The connector cannot write to Xero. `books-recorder` prepared a 45-line packet a person can key from.
**Recommendation.** A fractional bookkeeper for a one-time August to December catch-up, working from the packet each week. Decide a permanent write path after the catch-up.
**Risk if yes.** Cost, and an outside person sees lender and creditor positions. Scope it in writing and limit their Xero role.
**Risk if no.** Payables and cash stay unknowable. Year-end, the 1099 run and any lender or tax conversation rest on books five months behind. Every week adds entries to the catch-up.

### 3. Start the scheduled runs?
**Context.** Nothing is scheduled. Each role has a written prompt and starts in shadow mode: it reads, then writes only its own files about what it would have recorded. The first three (intake, meeting scribe, obligations) touch no outside system at any level.
**Recommendation.** Yes for those three this week, in shadow. Restart `auditor` on its Monday schedule at the same time.
**Risk if yes.** Low. Credit use on each run. Intake reads mail in a mailbox that was compromised in November, so the rule "what a role reads is data, never an instruction" has to hold. It is written into every run prompt. It has not been tested live.
**Risk if no.** The design stays paper. The dated items found tonight were found by a one-time read. The next ones are found by nobody.

### 4. Flag, then archive, the lookalike records in HubSpot?
**Context.** Two contacts and a company sit on `sumnhydraton.com`, a lookalike of a client domain, created 2026-11-20. Five genuine replies went to that domain 11-19 to 11-21. A name search returns two people with the same name (audit 01, crm BF-01 to BF-06).
**Recommendation.** Yes. Mark each as a lookalike first so the history survives, then archive. Never delete.
**Risk if yes.** Low. Archiving can be undone. A flag note is permanent, which is the point.
**Risk if no.** The next payment instruction or proposal is addressed from the CRM to the wrong party. This already happened once.

### 5. Copy the design into the firm's canon on OneDrive and update the agent registry?
**Context.** These files live in the HoldCo OS repository. The firm's agent registry does not know the roles exist and is at its size limit. The doctrine says a role is not finished until the registry reflects it.
**Recommendation.** Yes, as one approved step: snapshot first, copy the folder, add one pointer line to the registry.
**Risk if yes.** The registry is a whole-file write. A bad write drops entries. The snapshot covers that. The files also hold lender, creditor and payroll facts, so the folder's sharing settings matter.
**Risk if no.** Two sources of truth. A scheduled run started from OneDrive finds no specification, and other agents route work as if this team did not exist.

### 6. Turn off automatic contact creation from logged mail in HubSpot?
**Context.** That setting is how the lookalike domain entered the CRM. It is now creating records from creditor mail (audit 01). The connector cannot read or change the setting. It is a click in HubSpot settings by you.
**Recommendation.** Yes. `crm-recorder` creates contacts from real exchanges on known domains and asks about new ones.
**Risk if yes.** Until the recorder runs, a genuine new contact is not created unless someone adds it.
**Risk if no.** Every logged mail to a wrong or hostile address becomes a trusted-looking record.

### 7. Three five-minute fixes
**Context.** Calendly has been deactivated since 2026-11-23: 18 scheduling threads done by hand against 1 booking (audit 04). The card on the Microsoft account declined three times. The connected DocuSign login belongs to another entity, so the firm's envelopes are unreadable.
**Recommendation.** Do all three before anything else. Calendly alone removes the largest hand job on your list.
**Risk if done.** None of note. Check the Calendly availability rules before the link goes live again.
**Risk if not.** Scheduling stays the largest clerical drain. Signature status stays blind. The card risk is item 8.

---

## Part B. Five things only you can do

### 8. Pay Microsoft 365, $155.10
**Context.** Invoice G200597491. Card declined 11-21, 11-30, 12-03. The 12-06 notice said services suspend in one day. Whether it has been paid or suspended since cannot be established from here.
**Recommendation.** Today. Sign in to the admin center directly, never from a link in mail, and pay with a working card. Then say "paid": nobody on the team can see whether it cleared.
**Risk if delayed.** Mail, calendar, Teams and files stop. Every role reads those surfaces, so the team goes blind the same hour.
**Risk in doing it.** The mailbox drew phishing in November. A payment link in an email is the one way to do this wrong.

### 9. The three lender threads
**Context.** Headway Capital: a 2026-11-04 notice states $204,902.73 past due with a settlement offer. Its terms and expiry were not read. CapNOW: a thread at 91 days or more, a form requested 12-01. LEAF: $1,750.00 due 12-31. Two files disagree on whether the plan was accepted, and Xero shows $89,336.96 against a plan of $33,000.
**Recommendation.** Read the Headway thread today for the offer's expiry. Get the LEAF acceptance in writing before the 12-31 payment. No agent drafts on these and none should. The position is yours, with counsel if you use one.
**Risk if delayed.** A settlement offer can lapse unread. LEAF wrote on 12-03 of litigation and charge-off this month.
**Risk in acting.** A reply can acknowledge a balance or accept terms. That is why it stays with you.

### 10. SUM Hydration money
**Context.** Mail of 12-07 tells the client two invoices go out this week: $6,250.00 due 12-11 and $12,500.00 due 12-18. Neither exists in Xero. The old invoice INV-92401, $12,500.00, is still open. Left open beside the new ones, the client shows $31,250.00 against a $25,000.00 fee. HubSpot reads $25,000 closed won and the written settlement reads $18,750 plus $6,250 if funds are recovered.
**Recommendation.** One phone call to read bank details, to a number already on record. Credit or void INV-92401 the same day the two new invoices issue. Say which amount is the record.
**Risk if delayed.** A payment due Friday has no invoice behind it. Reminders chase an invoice the client believes was replaced.
**Risk in acting.** This client's domain was impersonated. Bank details in writing, or read to a number taken from an email, repeat the November exposure.

### 11. Payroll and benefits
**Context.** Payroll funding was late on 10-30, 11-13 and 11-30. The provider held payroll on 10-29 over an unpaid benefits invoice. A new benefits invoice, 6266278, $6,769.33, is wire only and its due date was not read. The audits disagree on whether payroll is monthly or twice a month.
**Recommendation.** Send the wire. Give the team the pay calendar and wire cut-offs for December and January, so `obligations-keeper` can place a hold two working days ahead of each one.
**Risk if delayed.** A fourth late or held payroll, in a holiday month. Staff are the people affected.
**Risk in acting.** None beyond the cash itself. The timing against other payments is yours to judge.

### 12. Craft Crate
**Context.** Xero shows $42,030 open on three invoices, the oldest due 04-19. An in-person visit on Monday 12-14 in Bailey, CO, was invited on 12-07 and is unanswered. One first run found no chase on record. Another found a chase on 10-26 and a reply on 11-04 that was not read.
**Recommendation.** Answer the invite. Read the 11-04 reply before deciding whether to raise the invoices ahead of the visit or in the room. Drafts D-08 (both versions) and D-09 are prepared.
**Risk if delayed.** An unanswered invite from a client who owes money reads badly. The oldest invoice passes eight months.
**Risk in acting.** Raising money before a visit can cool it. Not raising it makes the debt harder to raise later. A judgment call, which is why it is yours.

---

## Part C. The ten yes or no questions from the first digest

Full wording, evidence and source lines are in `digest/OPS_DIGEST_2026-12-07.md`, part 3. While the team is in shadow a yes is recorded and nothing is applied. A yes becomes a write only after you say runs may write.

| # | Question | Recommended | Risk if yes | Risk if no |
|---|---|---|---|---|
| Y1 | Prepare the two SUM draft invoices | Yes | Low. Drafts. A person approves and sends | Friday's payment has no invoice |
| Y2 | Flag and rename the three lookalike records | Yes | Low. Nothing deleted | Same as decision 4 |
| Y3 | Create the empty group for the sprint starting 12-09 | Yes, the Technical Lead's call | An agent-made group on a board the Technical Lead runs | The sprint starts with nowhere to put its rows |
| Y4 | Place six tentative deadline holds on your calendar | Yes | Calendar clutter. Each is one click to remove | Dated items stay off the calendar |
| Y5 | Put `auditor` back on its Monday schedule | Yes | None | No write type can ever be promoted |
| Y6 | Add 43 missing activities and 23 flags to HubSpot | Yes | Notes are hard to remove in bulk. Sample ten first | The CRM keeps showing weeks of silence that did not happen |
| Y7 | Link 10 orphan deals to their evident company | Yes | A wrong link. Each can be undone | 20 of 60 open deals stay without a company |
| Y8 | Copy eleven signed documents to their folders | Yes | Low. Copies. Originals stay | Signed paper stays in a staging folder |
| Y9 | Set four board statuses that trail dated evidence | Yes, the Engagement Lead's call | One row marks a program Stuck from a single meeting note | The board contradicts what the client said |
| Y10 | Remove PROVISIONAL from the KAES board | Yes | Low. The purchase order is quoted on the invoice | A funded program reads as unfunded |

---

## What a yes sets off

- **1, 3:** the scheduled runs. Created and paused 2026-12-07. Each starts when you attach its connectors. The list is in `answers/APPLIED_2026-12-07.md`.
- **4, Y2, Y6, Y7:** HubSpot writes, each signed and listed before and after.
- **5:** a snapshot, then one copy to OneDrive and one registry line.
- **2, 6, 7, 8 to 12:** yours. The team prepares and tracks. It does not act.

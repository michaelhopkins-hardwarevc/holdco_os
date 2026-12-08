# CHAINS

**What each event sets off. This is the index and the relationship map between roles: the event kinds, the single-step events, a pointer to every chain, who hands what to whom, and the rules.**

Written 2026-12-07. Split 2026-12-08: the chain bodies are in `CHAINS_A.md` (C1 to C8) and `CHAINS_B.md` (C9 to C17). A role spec that says "CHAINS.md C5" is still right: this index points on. Read `OPS_OS.md` first. Levels A0 to A4 are defined there in section 5. In the chain steps, **A2** marks any proposal; whether it waits for a yes or applies on a default, and who is asked, follows that section. Anything that reaches a counterparty is A3 and a human sends it. A draft is text in the drafting role's proposed file until the registry grants Outlook Drafts. A posting packet line is A2: it is written to the role's own file and released for keying on a yes.

Each step names the role, the system it touches, and the write level. Steps marked **human** are where the work stays with a person on purpose. A chain is closed when every step is done or explicitly waived, and `ops-lead` reports any chain open longer than its clock.

**Who starts a chain.** Step one starts from the event's `Route` field, which each routed recorder reads on its own next run. That is what carries a same-day or same-morning clock. `ops-lead` builds the digest once a day, at 06:50. It checks each route then, starts the later steps, and never runs in between.

---

## Event kinds

The fixed vocabulary `ops-intake` and `meeting-scribe` use in the `Kind` field. A new kind is added here first, by `ops-architect`, never invented in a run. 53 kinds: 36 are carried by a chain, 17 are single-step.

| Group | Kinds |
|---|---|
| Relationship | `contact.new`, `intro.made`, `lead.inbound`, `meeting.booked`, `meeting.held` |
| Sale | `proposal.requested`, `proposal.sent`, `proposal.response`, `deal.verbal-yes`, `agreement.sent`, `agreement.signed`, `po.received`, `deal.lost` |
| Delivery | `program.kickoff`, `sprint.start`, `deliverable.sent`, `client.feedback`, `client.input-arrived`, `review.held`, `date.moved`, `scope.change`, `blocker.raised`, `program.on-hold`, `program.resumed`, `phase.complete`, `program.closed` |
| Money in | `invoice.due`, `invoice.sent`, `invoice.revised`, `retainer.rollover`, `payment.received`, `invoice.overdue` |
| Money out | `bill.received`, `bill.due`, `payment.made`, `expense.receipt`, `payment.failed` |
| Admin | `obligation.notice`, `vendor.form-request`, `quote.requested`, `contractor.engaged`, `subscription.change`, `hr.notice`, `security.notice`, `credential.reset`, `connector.stopped` |
| Cross-cutting | `decision.made`, `figure.stated`, `promise.made`, `promise.received`, `request.received`, `meeting.needs-scheduling`, `document.arrived` |

Added 2026-12-08: `sprint.start`, `retainer.rollover`, `client.input-arrived`, `invoice.revised`, `quote.requested`, `connector.stopped`. Removed: `relationship.quiet`. A quiet relationship is a conclusion, not an event.

---

## Single-step events

A kind that starts no chain. One line each: the role, the write, the level. Closed on its route and counted by `ops-lead`.

| Kind | Role | The write | Level |
|---|---|---|---|
| `lead.inbound` | `crm-recorder`, then `loop-tracker` | Contact and company through the creation guard, the enquiry logged as an activity. A "reply owed" loop | A1 on a known domain, A3 on a new one. Loop A1 |
| `meeting.booked` | `calendar-keeper` | Check the event is on the calendar. If it is not, a hold with no attendees | A1 |
| `proposal.requested` | `crm-recorder`, then `loop-tracker` | The request logged as an activity. A "proposal owed" loop. The Commercial Lead scopes and prices | A1 |
| `deal.lost` | `crm-recorder`, then `loop-tracker` | Closed lost with the counterparty's words, asked of the Commercial Lead. Open loops on the deal closed on that evidence | A3. Loop A1 |
| `program.kickoff` | `board-recorder` | Update on the program item. Kickoff row to Done | A1. A2 |
| `program.on-hold`, `program.resumed` | `board-recorder` | Update on the summary item. Summary status, asked of the Engagement Lead. An open deal on a held program goes to **Only you** | A1. A2 |
| `program.closed` | `board-recorder` | Update on the summary item. Summary to Done. `engagement-closeout` when built; until then the step is a line in **Only you** | A1. A2 |
| `sprint.start` | `board-recorder` | Raised by its own test when the start date arrives and no sprint group exists. The new group is asked of the Technical Lead. **Dated and at risk** until it exists | A3 |
| `client.input-arrived` | `board-recorder`, then `loop-tracker` | Update on the item. The `INPUT:` row to Done when the input arrived whole. The "input owed" loop closed. `records-clerk` files the input | A1. A2. Loop A1 |
| `invoice.revised` | `books-recorder` | Packet lines for the replacement invoices and a note for the credit or void of the original, which a person does. `loop-tracker` holds any reminder on the original | A2. The void is A4 |
| `retainer.rollover` | `books-recorder` | Packet note: hours billed in the month against the commitment, or `cannot be established`. Overage goes to the Commercial Lead in **Only you** | A2 |
| `quote.requested`, `contractor.engaged` | `records-clerk`, then `loop-tracker` | The packet (scope, drawings, the agreement on file) listed as a proposal. A loop for the quote or the signed agreement owed. Vendor choice stays human | A3. Loop A1 |
| `hr.notice` | `obligations-keeper` | A dated row on the register, class only, no detail. An ADP invoice is a `books-recorder` packet line. The notice itself goes to **Only you** | A1 |
| `figure.stated` | `ops-lead` | A line in **Only you** until a document or a sent mail states the figure. No recorder writes a figure from it | A0 |
| `connector.stopped` | `ops-lead` | Raised by `ops-intake` when a connector fails two runs in a row. **Dated and at risk** every day until the Operations Lead reconnects it | A1 |

Chain triggers, not single-step: `agreement.sent` and `proposal.response` (C3), `invoice.due` and `invoice.sent` (C8), `payment.made` and `expense.receipt` (C10), `subscription.change` (C11).

---

## The chains

| Chain | Trigger kinds | Clock | Body |
|---|---|---|---|
| C1. A new person shows up | `contact.new`, `intro.made` | One working day | `CHAINS_A.md` |
| C2. A meeting is held | `meeting.held` | One working day | `CHAINS_A.md` |
| C3. A proposal goes out | `proposal.sent`, `agreement.sent`, then `proposal.response` | Same day | `CHAINS_A.md` |
| C4. They say yes without paper | `deal.verbal-yes` | Same day | `CHAINS_A.md` |
| C5. An agreement is signed | `agreement.signed`, `po.received` | One working day | `CHAINS_A.md` |
| C6. Something is delivered | `deliverable.sent`, `review.held` | One working day | `CHAINS_A.md` |
| C7. The client asks for something new, or a date moves | `scope.change`, `date.moved`, `client.feedback`, `blocker.raised` | One working day | `CHAINS_A.md` |
| C8. A phase or milestone completes | `phase.complete`, `invoice.due`, month end, the Friday of a time-billed program, then `invoice.sent` | Two working days | `CHAINS_A.md` |
| C9. Money arrives, or does not | `payment.received`, `invoice.overdue` | One working day | `CHAINS_B.md` |
| C10. A bill arrives | `bill.received`, `bill.due`, `expense.receipt`, `payment.made`, `payment.failed` | One working day. A failed payment: the next digest | `CHAINS_B.md` |
| C11. An obligation notice arrives | `obligation.notice`, `subscription.change` | One working day | `CHAINS_B.md` |
| C12. Someone needs a form from us | `vendor.form-request` | Two working days | `CHAINS_B.md` |
| C13. A promise is made or a request arrives | `promise.made`, `promise.received`, `request.received` | Logged same day | `CHAINS_B.md` |
| C14. A meeting needs scheduling | `meeting.needs-scheduling` | The role's next run | `CHAINS_B.md` |
| C15. A document arrives | `document.arrived` | One working day for anything signed or commercial | `CHAINS_B.md` |
| C16. A decision is made | `decision.made` | Same day | `CHAINS_B.md` |
| C17. An account is compromised or a credential is reset | `security.notice`, `credential.reset` | Same morning | `CHAINS_B.md` |

---

## Who hands to whom

Read across: the row's role hands work to the column's role.

| From \ To | intake | scribe | crm | board | books | records | calendar | loops | obligations | lead |
|---|---|---|---|---|---|---|---|---|---|---|
| `ops-intake` | | meetings | events | events | events | events | events | events | events | ledger |
| `meeting-scribe` | events | | extract | extract | figures | | next meeting | promises | | decisions |
| `crm-recorder` | stale deals | | | | | | | | | run log |
| `board-recorder` | phase complete, past date, sprint start | | | | | | | | | run log |
| `books-recorder` | overdue, paid | | | | | | | | | run log |
| `records-clerk` | signed, bill, notice | | filed link | filed link | filed bill | | | signature owed | term dates, signature deadline | run log |
| `calendar-keeper` | moved, missing | | | | | | | reminders | hold with no due date | run log |
| `loop-tracker` | hand-offs | | | | | | | | | due loops |
| `obligations-keeper` | due dates | | | | bills due | | holds | | | due list |
| `ops-lead` | | | answers | answers | answers | answers | answers | answers | answers | |

---

## Rules

**A recorder never calls another recorder.** It raises a new event and the next sweep routes it: either its own ledger file for the run, or a block with no id under `## Hand-offs` in its run log or proposed file, which `ops-intake` lifts and numbers. Every cell in the table above travels that way. Slower by one cycle, and it means every hand-off is on the record.

**Answers flow down from one place.** The yes and no of each Lead reach the recorders only through `ops-lead` and the answers file, never through a side conversation with one role.

**A recorder must raise an event when its own staleness test fires.** `crm-recorder`: an open deal past its close date is `date.moved` with no new date stated, and an open deal with no next step is `promise.made`, next step owed, marked `nearest kind`. `board-recorder`: an item past its date and not done is `date.moved`, and a sprint not created by its start date is `sprint.start`. Each is raised once per slip, never daily. Being measured on a count is not enough: the count has to become an event another role can act on.

**One home per fact.** A promise lives in `OPEN_LOOPS.md`. A deliverable with a date on a program lives on the Monday board. Where a promise is such a deliverable, the loop stays and points at the board item. Obligations of every entity live in one register, `OBLIGATIONS.md`, with an entity column. The designed Vault obligation tracker is folded into it and is not built separately.

**One fixer per record.** `crm-recorder` fixes HubSpot records. `commercial-hygiene`, if restarted, only reports. A prospect inside a BD sequence is followed up by the BD program under its own gate and send log. `loop-tracker` drafts for everyone else.

**A surface no agent can read has a named fallback.** The list is in `OPS_OS.md` section 3. Remittance mail stands in for the bank feed. The Granola note stands in for a transcript. The completion mail, checked against the sender domain, stands in for an envelope in the firm's own signing account. A fact that rests on a fallback is marked so and is confirmed by a person or a second surface before it becomes a commitment.

**`ops-lead` reads the team's files and nothing else.** It computes nothing, compares nothing and nudges nobody. Where a chain step names it, the step is a line in the digest. The partner cash brief is `cash-view`, unbuilt and a named gap. Until it is built, the `books-recorder` Monday packet is the source for the brief a person types.

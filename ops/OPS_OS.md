# OPS OS

**The operating model for the operations team. Rules and mechanism only. Status lives in `OPS_REGISTRY.md`.**

Written 2026-12-07. Companion files in this folder: `JOBS.md` (every job to be done), `ROLES.md` (the roster), `CHAINS.md` (what each event sets off), `OPS_REGISTRY.md` (what is built, running, paused), `audit/` (the evidence this was built on), `roles/` (one buildable spec per role).

This file extends `agent-org-design`. Its fourteen design rules apply here without being repeated. Where this file and that doctrine disagree, the doctrine wins and this file is wrong.

---

## 1. The job

Every business event reaches the system that owns it within one working day, without the person who did the work having to log it. Every record that should start a next step starts it.

The human does the work where the work is done: in mail, in a meeting, on a call, in a drawing, in a signature. The operations team sees that it happened, writes it where it belongs, and starts what follows.

**The test of the whole team is one number: closure.** Of the events that happened this week, the share that reached the right record, and the share whose next step started. Everything else is a means to that.

---

## 2. Event, record, chain

Three words carry the design.

**Event.** Something that happened in the world, seen on an evidence surface. A proposal went out. A client said yes on a call. A bill arrived. A signature completed. A date slipped.

**Record.** The entry in the one system that owns that kind of fact. Not a summary of it in a brief. The deal stage, the invoice, the board item, the filed contract.

**Chain.** The next steps a record sets off. A signed SOW is not finished when it is filed. It opens a program, a budget, an invoice schedule and a kickoff.

Every role in the team answers one of three questions about an event:

1. Did it happen? (Intake. Evidence, dated, tagged intention or commitment.)
2. Is it recorded? (Recorders. One per system.)
3. Did the chain start? (Operations Lead. Closure.)

---

## 3. Evidence surfaces and systems of record

An evidence surface is where work shows up. A system of record is where a fact lives. They are different lists and confusing them is how records go stale: people treat the inbox as the record.

**Evidence surfaces.** Outlook mail, Outlook calendar, Teams chats and transcripts, Granola notes, DocuSign notices, HubSpot form submissions, Calendly bookings, the bank feed, files arriving in `_INBOX`, Miro boards, Monday activity. Dark surfaces the team cannot see: phone calls, in-person conversations, text messages, Claude project chats. Dark surfaces are named in every run so a quiet ledger is never read as a quiet week.

**Systems of record.** Each kind of fact has exactly one owner. When two systems disagree, the owner wins and the other is corrected or flagged.

| Fact | Owning system | Recorder |
|---|---|---|
| Who we know: people, companies, how we met | HubSpot | `crm-recorder` |
| What we are selling, to whom, at what stage, next step, amount with its basis | HubSpot | `crm-recorder` |
| What we committed to deliver, by when, who holds it, status | Monday | `board-recorder` |
| Money owed to us, money we owe, what was paid | Xero | `books-recorder` |
| Hours worked and on what | HoldCo OS | the app, not an agent |
| Executed agreements | DocuSign for execution, OneDrive project folder for the filed copy, `CONTRACT_REGISTER.md` for the index | `records-clerk` |
| Documents and where they live | OneDrive project tree and each `MANIFEST.md` | `records-clerk` |
| Decisions | `DECISIONS.md` | `decision-capture`, human confirmed |
| Program narrative: what changed and why | each `STATE.md` | `delivery-scribe`, canon tasks |
| Time commitments | Outlook calendar | `calendar-keeper` |
| Promises made and promises owed to us | `OPEN_LOOPS.md` | `loop-tracker` |
| Recurring obligations: renewals, filings, payroll dates, insurance | `OBLIGATIONS.md` | `obligations-keeper` |
| Payroll, benefits, HR | ADP | human only, no connector |

**One writer per system.** Exactly one role writes each system of record. Two roles writing HubSpot would eventually disagree, and the disagreement would look like a data problem when it is a duplication problem. Any other role that learns something HubSpot should know hands it to the `crm-recorder` through the event ledger.

---

## 4. One sweep, many consumers

Four things already sweep Outlook, HubSpot and Monday today, each for a single reader: `delivery-scribe`, the daily canon sync, the morning brief with inbox triage, and the HoldCo OS capture job. Four enumerations of the same surfaces cost four times and will disagree.

The operations team has one sweep.

```
            EVIDENCE SURFACES
   mail  calendar  Teams  Granola  DocuSign  bank  _INBOX  forms
                        |
                 L0  ops-intake            one sweep, one event ledger
                        |
                 L1  meeting-scribe        turns a meeting into events
                        |
        +-------+-------+-------+--------+---------+----------+
        |       |       |       |        |         |          |
   L2  crm-   board-  books-  records- calendar-  loop-   obligations-
      recorder recorder recorder clerk   keeper   tracker   keeper
        |       |       |       |        |         |          |
     HubSpot  Monday   Xero   OneDrive  Outlook  OPEN_LOOPS OBLIGATIONS
                        |
                 L3  ops-lead              closure, chains, the one approval queue
                        |
                     auditor               samples writes, grades figures
                        |
                   ops-architect           finds manual work, proposes the next job
```

**Layer 0, intake.** `ops-intake` enumerates every evidence surface since its last run and writes one event ledger. It classifies each event by entity, program and counterparty and names which recorders should act. It records nothing in any system of record and concludes nothing.

**Layer 1, interpretation.** `meeting-scribe` reads a meeting note or transcript and emits the decisions, commitments, figures, scope changes, new parties and next steps as events onto the same ledger. Meetings are where most commitments are created and they are the event least likely to be recorded.

**Layer 2, recording.** Seven recorders, one per system of record. Each reads the ledger, takes the events routed to it, compares against its system, and writes or proposes the difference. A recorder never sweeps an evidence surface on its own. It may read its own system and one named evidence item to confirm a detail.

**Layer 3, control.** `ops-lead` reads the ledger and every recorder's run log. It checks closure, starts chains, and assembles the single daily approval queue. It does not record and does not compute. The existing `auditor` samples what the recorders wrote. `ops-architect` runs weekly, reads what could not be routed and what a human did by hand more than three times, and proposes the next job or rule.

Gathering and concluding stay separate (design rule 1): intake gathers, recorders record, the lead concludes.

---

## 5. Write authority

The goal is records that are current without anyone remembering. Two risks pull against each other and both are real.

The first is an agent confidently writing the wrong thing into a system people act from.

The second is the one this firm has already lived. The audit of the existing team on 2026-12-07 found observers that flag and one approver who cannot answer them all: 182 proposed decisions against 157 decided, a `_REVIEW` folder at 460 entries with nothing moved out in three sweeps, the same advice from the funnel meter three weeks running. **An operations team that asks permission for everything is one more thing flagging at the same person.** It would be correct and useless.

So authority is set per write type, by one question: **can this be put back from the log alone?**

| Level | Name | Test | Examples |
|---|---|---|---|
| A0 | Observe | Read. Write only the role's own log and the ledger | Every role during backfill |
| A1 | Act and report | Adds something and changes no existing value | A note or logged activity on a HubSpot record. An update on a Monday item. A copy of a signed PDF in the project folder with a manifest addendum. A row in a register. A missing contact or company created from a real exchange. A tentative hold on the holder's own calendar |
| A2 | Act unless stopped | Changes an existing value inside the firm, and the log holds the value before, so one line puts it back | Deal next step, close date, amount with its basis stated. Associating an orphan deal to its evident company. Board status and date. A new board item. A new deal at the entry stage |
| A3 | Ask | Cannot be put back, or leaves the firm, or commits money | Any message to a counterparty. A draft invoice or bill becoming real. Marking a deal won or lost. Changing an owner. Creating a board or workspace. Anything a client can see |
| A4 | Never | Not available to any agent at any stage | Sending. Signing. Paying. Approving payroll. Deleting or merging records. Voiding. Setting a price. Confirming a decision in the ledger. Typing banking details into anything |

**How each level reaches a human.**

- A1 is written, then listed in the digest under **Recorded for you**. No answer needed.
- A2 runs in one of two modes, set per write type in `OPS_REGISTRY.md`:
  - `ASK`: proposed, applied only on a yes. The cautious setting and the one the existing doctrine implies.
  - `DEFAULT`: proposed with a stated default, applied after two working days unless someone says no. Nothing waits on a person forever.
- A3 is always `ASK`, and the ask goes to **whoever owns the record**, not to one person: board changes to the Technical Lead, anything a prospect sees to the Commercial Lead, client status to the Engagement Lead, everything else to the Operations Lead.
- A4 is refused and, where it matters, named in the digest as a thing only a person can do.

**A2 starts in `ASK` for every write type.** Moving a write type to `DEFAULT` is a decision of record, because the standing rule today is that no agent fixes a record without approval. The recommendation in this design is to move A2 to `DEFAULT` once a write type has ten working days at 95 percent accepted unchanged. That recommendation is not in force until the Operations Lead says so, and the registry carries which mode each write type is in.

**Rules of the ladder.**

- Backfill and the first scheduled week are A0 for everything. The role writes what it would have done and touches nothing.
- A write type moves up one level when, over ten working days, at least 95 percent of its proposals were accepted unchanged and none was reversed. The move is a line in `OPS_REGISTRY.md` with the measurement beside it.
- A write type moves down on the first write a human has to undo, and the cause is written down.
- Every write at any level lands in the role's run log with the record id, the field, the value before, the value after, and the evidence. A write that cannot be reversed from the log alone is A3 by definition.
- Every agent write carries a visible signature in the record itself: `[ops: role, date, evidence]`. Anyone reading HubSpot or Monday can tell a human entry from an agent entry, and can find the log line that undoes it.
- Outbound exposure follows design rule 14. A drafted message is outbound the moment a human sends it, so every drafting role carries `Status: DRAFT | AUDITED | ISSUED` and names the human who signs.
- Evidence of a signature is checked at the source. On 2026-12-07, 30 of 47 signature-notice emails in the mailbox were phishing or solicitation. A mail that says something was signed is an event to verify, never a commitment.

---

## 6. The digest

Approvals scattered across agents' chat summaries do not get answered. The team has one digest, one moment, and a hard cap.

`ops-lead` assembles `OPS_DIGEST_<date>.md` once each working morning, in four parts, in this order:

1. **Dated and at risk.** Anything with a deadline inside 14 days, a penalty, a lapse, or money that failed to move. First because it is the only part where silence costs something. Never capped, never summarised away.
2. **Recorded for you.** What the team wrote yesterday, one line each, grouped by system, each with its undo reference. No action. Under a minute.
3. **Yes or no.** Proposals awaiting an answer, each one line with the evidence, the record, the change and the default. Answered by number: `yes 1-9, no 4, 7: amount is 42k not 48k`. In `DEFAULT` mode each line carries the date its default applies. Capped at ten; the lead ranks and holds the rest.
4. **Only you.** What no agent can settle: a price with no document, two sources that disagree, a counterparty named two ways, a commitment with no owner. Capped at five.

Each named Lead receives only their own section 3 and 4 items. Where one person holds several Leads, they get one digest.

Target: five minutes a day for the Operations Lead. Two measures decide whether the design is working:

- **Minutes on the digest.** Over five for a week means the team is asking too much, and the ladder moves or a role is narrowed.
- **Items aged past five working days.** More than ten means the team has become another unread report. The lead then stops adding to section 3, says so on line one, and the Operations Lead decides between `DEFAULT` mode and a narrower team.

The digest is the interim form of the HoldCo OS morning read. When `/today` ships, the queue moves into it and the file stops.

---

## 7. Files

Everything the team writes about its own work lives in `_PROJECTS\_SHARED\OPS\`. Every file stays under 20KB (design rule 9), so each is dated and small, never one growing log.

| File | Writer | Contents |
|---|---|---|
| `ledger/EVENTS_<date>.md` | `ops-intake`, `meeting-scribe` | One block per event. See the format below |
| `proposed/<role>_<date>.md` | each recorder | What it would write or did write, with before, after, evidence, level. A role that runs twice a day adds `_pm` to the second file |
| `runs/<role>_<date>.md` | each role | The run log: sources read with counts and read times, what was skipped and why, dark surfaces named |
| `OPS_DIGEST_<date>.md` | `ops-lead` | The approval queue |
| `answers/ANSWERS_<date>.md` | Michael, or `ops-lead` transcribing his reply | The yes and no |
| `OPEN_LOOPS.md` | `loop-tracker` | Promises made, promises owed, each with a date and a state |
| `OBLIGATIONS.md` | `obligations-keeper` | Recurring obligations with next due date and owner |
| `CONTRACT_REGISTER.md` | `records-clerk` | One row per agreement: parties, type, executed date, where filed, term, renewal |
| `ROUTING_RULES.md` | `ops-architect`, human approved | Counterparty to entity and program. Learned rules. What to ignore |
| `OPS_REGISTRY.md` | whoever changes a role | Live status and the authority level of every write type |

**The event block.** Fixed fields, so every recorder reads it the same way.

```
### EV-<date>-<nnn>
When:        <timestamp US Central, or "cannot be established">
Surface:     <mail | calendar | teams | granola | docusign | bank | inbox | form | monday | hubspot>
Evidence:    <message id, event id, note id, envelope id, or file item id>
Entity:      <Brooks Stevens | Marmik | Vault | Slate | Design Intelligence | Family Office | Personal | unknown>
Program:     <program or "none">
Counterparty: <person, company>
What:        <one line, plain>
Kind:        <one of the event kinds in CHAINS.md>
Weight:      <intention | commitment>
Route:       <recorders that should act>
Confidence:  <high | medium | low>, with the reason when not high
```

Personal and family events are counted and never described. They get an event id, `Entity: Personal`, and no `What` line.

---

## 8. Triggers

A role without a trigger never runs. Three kinds are used, in this order of preference.

**Event.** Something external fires the role: a completed DocuSign envelope, a Calendly booking, a HubSpot stage change. Fastest and cheapest, and only possible where the source can call out. Used where plumbing exists.

**Schedule.** The role runs at a set time and catches up on everything since its last run. Reliable, late by up to a day. The default for everything until an event trigger is proven.

**Chain.** One role's output is the next role's trigger. The Operations Lead starts chains from the ledger; a recorder never calls another recorder.

Every scheduled role states its place in the day's sequence and what it reads from the role before it. If an upstream file is missing, it says so in its own run log and does not improvise the input.

---

## 9. What this does to the existing team

Nothing is retired tonight. Design rule 11 holds: a running task keeps running until its replacement carries every part of its scope.

- `delivery-scribe` keeps its nightly sweep and its `STATE.md` write. When `ops-intake` has ten clean working days, the scribe is re-pointed to read the ledger for its nine programs and stops sweeping. One sweep, two write targets, as already decided.
- The morning brief and inbox triage keep running. The Ops Digest is designed to absorb both. They are retired only when Michael says the digest replaced them.
- `commercial-hygiene`, `account-growth`, `commercial-lead` and `time-and-margin` are analysts, not recorders. They read records. They get better when the records are current and they stay out of the recording path. `account-growth` stops having to find conversations that reached no system, because fewer will exist.
- `follow-up-drafter` from the Compound design is `loop-tracker`'s drafting half and is built there, not twice.
- `engagement-kickoff` is a link in the signed-agreement chain. `records-clerk` files the document and the Operations Lead starts the kickoff.
- The Studio Coordinator, deferred to 2027, is `board-recorder`. The board-status half of its scope is built here under a narrower name. Its unblocking half stays deferred.
- `auditor` gains the recorders' logs as a sampled input.
- The HoldCo OS capture job is the same enumeration as `ops-intake` in structured form. The ledger file is the interim. The capture table becomes the feed when the app can serve it. Both are held open on purpose until one proves better.

---

## 10. Rollout

| Stage | When | What runs | What it writes |
|---|---|---|---|
| 0. Backfill | Tonight | Every recorder once, over the last 14 to 30 days | Proposed writes only. The gap list |
| 1. Shadow | Week 1 | Intake, scribe, recorders, lead on schedule | Ledger, proposals, digest. No system of record touched |
| 2. Act and report | Weeks 2 and 3 | Same | A1 writes go live for write types that measured clean in shadow |
| 3. Apply on yes | Week 4 on | Same | A2 proposals applied the run after a yes |
| 4. Act unless stopped | Per write type, on the Operations Lead's word | Same | A2 moves from `ASK` to `DEFAULT` on its measured record |

A stage is entered by a dated line in `OPS_REGISTRY.md`, not by the calendar.

---

## 11. How a role gets fired

Each role carries one metric it can be measured on and one failure that ends it.

- Intake: share of real events a human later found that were on the ledger. Below 90 percent for two weeks, rebuild the sweep.
- Recorders: share of proposals accepted unchanged, and writes reversed. One reversed write at any level demotes that write type one level the same day. Three reversed writes in a month ends the role until it is rebuilt.
- Operations Lead: closure rate, and minutes Michael spends on the digest. A digest nobody answers for five working days means the team pauses itself and says so.
- The team: the count of things Michael recorded by hand in a week. It should fall toward zero. If it does not fall in a month, the design is wrong, not the effort.

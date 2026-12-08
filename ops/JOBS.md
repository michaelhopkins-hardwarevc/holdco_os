# JOBS

**Every job the operations team has to get done. 273 jobs, seven domains.**

Written 2026-12-07 from the eight audits in `audit/`. Read `OPS_OS.md`, `CHAINS.md` and `ROLES.md` first. The live registry and canon in OneDrive were not read for this file. Who holds each Lead is in the registry, not here. Absence from an audit is not proof a job is not done: phone, text, paper mail and other mailboxes were not read.

## 1. How to read a job

Each job has a stable id, `J-<domain>-<nn>`, and one sentence: **When** an event happens, **record** what, **in** which system of record, **so that** the next step starts. The domain files carry one row per job:

- **Trigger evidence.** The surface that shows the event happened.
- **Done today by.** A name, an agent, or nobody. Names appear only here.
- **How often.** The audit's own count or finding.
- **Owning role.** One of the twelve in `ROLES.md`, an existing role outside the team, a human Lead, or `gap`.
- **Starts at.** The write level after the shadow week (A0 to A4, `OPS_OS.md` section 5). A drafted message is A3: a person sends it.
- **Chain.** The chain in `CHAINS.md` that carries it, or `none`.
- **Status today.** `works` on time. `late` done after the fact. `partial` done for some. `never` no evidence it is done.
- **Audit.** `04 §7.2` is audit 04, section 7, row 2.

## 2. Summary by domain

| Domain | File | Jobs | By hand | By an agent or automation | By nobody | Not established | Owning role |
|---|---|---|---|---|---|---|---|
| Sales and relationships | `jobs/01_sales.md` | 38 | 11 | 7 | 20 | 0 | `crm-recorder` |
| Books, billing and money | `jobs/02_books.md` | 41 | 14 | 0 | 25 | 2 | `books-recorder` |
| Projects and delivery | `jobs/03_projects.md` | 43 | 9 | 6 | 28 | 0 | `board-recorder` |
| Documents and contracts | `jobs/04_documents_contracts.md` | 36 | 9 | 2 | 25 | 0 | `records-clerk` |
| Admin and obligations | `jobs/05_admin_obligations.md` | 36 | 9 | 0 | 27 | 0 | `obligations-keeper` |
| Communications, calendar and meetings | `jobs/06_comms_calendar_meetings.md` | 39 | 17 | 2 | 20 | 0 | `calendar-keeper`, `loop-tracker`, `meeting-scribe` |
| The team itself and reporting | `jobs/07_team_and_reporting.md` | 40 | 1 | 12 | 27 | 0 | `ops-intake`, `ops-lead`, `ops-architect` |
| **All** | | **273** | **70** | **29** | **172** | **2** | |

Status today across all 273 jobs: works 31, late 19, partial 51, never 172. "By an agent" includes runs a person has to start.

## 3. Off the founder's plate

Jobs the founder does himself today, ranked by minutes freed. Counts are from audit 04 section 7 over 21 days. **Every minute figure is that audit's estimate, built from counted items and assumed minutes.** Its total: about 1,950 minutes, about 1,115 freeable.

| # | Job | Evidence in 21 days | Est. min | Est. freed | Jobs | Taken by | Starts at | Stays with him |
|---|---|---|---|---|---|---|---|---|
| 1 | Scheduling: times, invites, RSVPs, duplicates | 73 sent items, 18 threads | 241 | 193 | J-COM-01, J-COM-02, J-COM-04 | `calendar-keeper` | A3 draft, A1 hold | Accept and decline (J-COM-03). Send |
| 2 | Prospect follow-up and HubSpot logging | 18 sent, 7 not logged | 270 | 162 | J-SAL-24, J-SAL-01, J-SAL-07 | `loop-tracker`, `crm-recorder` | A3 draft, A1 log | Content, price, send |
| 3 | Collections chase and payment instructions | 17 sent | 204 | 122 | J-BKS-08, J-BKS-14, J-BKS-11 | `loop-tracker` | A3 draft | Terms. Bank details. Send |
| 4 | Event registrations into a guest list | 166 inbound | 83 | 75 | J-COM-31 | gap: `crm-recorder` | A1 | Nothing |
| 5 | Legal paperwork: NDA sends, signature chasing, filing | 11 sent | 165 | 66 | J-DOC-01, J-DOC-09, J-DOC-10, J-DOC-12 | `records-clerk`, `loop-tracker` | A1 file, A3 draft | Redlines, signature, privileged matters |
| 6 | Weekly retainer cycle: timesheet to invoice and update | 4 invoices, 3 updates | 80 | 64 | J-BKS-01, J-BKS-02, J-PRJ-18 | `books-recorder`, `client-status` | A2 packet, A3 draft | Approve, send |
| 7 | Client access and onboarding checklist | 8 sent | 80 | 64 | J-PRJ-17 | gap: `board-recorder` checklist | A3 | Nothing, once a person other than him grants access |
| 8 | Vendor quote requests and scope packets | 10 sent, 3 handoffs | 100 | 60 | J-PRJ-31, J-PRJ-32 | gap: `records-clerk`, `loop-tracker` | A3 draft | Vendor choice, terms |
| 9 | Partner brief: cash, collections, pipeline, decisions | about 10 long messages | 100 | 60 | J-COM-22 | gap: `cash-view`, unbuilt | A3 | The decisions and the call |
| 10 | Inbox noise triage | about 1,000 inbound (estimate) | 50 | 45 | J-COM-25 | `ops-intake` | A1 | Nothing |
| 11 | Networking and intro replies | 12 sent | 72 | 43 | J-SAL-33, J-COM-35 | `loop-tracker`, `crm-recorder` | A3 draft, A1 note | The relationship. Send |
| 12 | Client delivery notes and status | 7 sent | 84 | 42 | J-COM-30, J-PRJ-18 | `client-status` drafts | A3 | Direction is his or the Engagement Lead's |
| 13 | Other invoice sends | 3 sent | 45 | 36 | J-BKS-04, J-BKS-06, J-BKS-02 | `books-recorder` | A2 packet | Approve, send |
| 14 | Bills, failed payments, renewals, signature requests | 18 notices | 36 | 29 | J-ADM-13, J-ADM-01, J-BKS-15, J-DOC-07 | `obligations-keeper`, `books-recorder` | A1 | Pay. Sign |
| 15 | Call and task reminders off the calendar | 13 entries | 26 | 23 | J-COM-08 | `loop-tracker` | A1 | The calls |
| 16 | Creditor and lender correspondence | 10 sent, 3 internal | 195 | 20 | J-ADM-27, J-ADM-28, J-ADM-26 | `obligations-keeper`, `loop-tracker` | A1, dates and loops only | All of it. Agents see counts only |
| 17 | IT and security administration | 6 sent, about 45 Teams messages | 120 or more | 12 | J-ADM-20, J-ADM-17, J-ADM-18 | gap: IT provider | A1 route | Nothing, once a provider holds it |
| n/a | Meeting recaps and next steps | 20 external meetings | 200, not done today | new capacity | J-COM-15, J-COM-11 | `loop-tracker`, `meeting-scribe` | A3 draft | Send |

Also on his plate. The audits give counts for these and no minutes.

| Job | Jobs | Taken by | Starts at | Stays with him |
|---|---|---|---|---|
| Opening a session to create and update deals (01 §4.2) | J-SAL-06, J-SAL-07, J-SAL-15 | `crm-recorder` | A2 | A yes |
| Closing deals won and lost by hand (01 §4.3) | J-SAL-10, J-SAL-13 | `crm-recorder` | A3 | The call |
| Routing web enquiries. Remembering who changed jobs (01 §4.10, 4.11) | J-SAL-20, J-SAL-18 | `crm-recorder` | A1 note | Nothing |
| Starting agent runs for the sprint, a plan reconcile, a new board (03 §4.1, 4.6, 4.14) | J-PRJ-01, J-PRJ-06, J-PRJ-15 | `board-recorder`, `sprint-planning` | A2, A3 | Nothing. The Technical Lead answers |
| Compiling hours per client each week (03 §4.10) | J-PRJ-20, J-PRJ-43, J-BKS-01 | HoldCo OS, `books-recorder` | A2 packet | Approve |
| Chasing clients for decisions, inputs and POs (03 §4.11) | J-PRJ-38 | `loop-tracker` | A3 draft | Send |
| Remembering milestone balances. Re-cutting invoices. Retainer hours (02 §4) | J-BKS-05, J-BKS-06, J-BKS-07, J-BKS-03 | `books-recorder`, `time-and-margin` | A2 packet | Credit, void, approve |
| Deciding every `_REVIEW` item. Filing signed paper (06 §6) | J-DOC-17, J-DOC-19, J-DOC-10, J-DOC-11 | `records-clerk` | A1 copy, A2 move | Items with no evident program |
| Payroll, benefits wire, subscriptions, domains (06 §6) | J-BKS-23, J-ADM-04, J-ADM-14, J-ADM-15 | `obligations-keeper` reminds | A1 | Submit, fund, pay |
| W-9 and COI on request (06 §6) | J-DOC-20, J-DOC-21 | `records-clerk` | A3 draft | Send |
| Standups and retro as the tracking system (07 §2: 1.25 and 1.0 hours a week) | J-PRJ-04, J-COM-34 | `meeting-scribe`, `loop-tracker` | A1 | Attending, by choice |
| Answering every agent's flags, one file at a time (07 §6.3) | J-OPS-07, J-OPS-08, J-OPS-40 | `ops-lead` | A1 | Five minutes on one digest |

## 4. Stays human

No agent takes these. Ops still works around each one.

| What stays human | Why | What ops does around it | Jobs |
|---|---|---|---|
| Price, proposals, change orders | Commits the firm | Drafts with every figure sourced. Files the sent copy. Opens the response loop | J-SAL-08, J-PRJ-26 |
| Negotiation and redlines | Judgement | Lists what changed. Tracks versions. Chases | J-DOC-02, J-DOC-03 |
| Signature | Only a person binds the firm | Reminds with the deadline. Files the executed copy. Registers it | J-DOC-06, J-DOC-05 |
| Paying, wiring, renewing | A4 | Bills-due list. One alert on a failed payment. Records the payment made | J-BKS-18, J-ADM-14, J-BKS-19 |
| Bank details and phone verification | Fraud exposure. $12,500.00 was diverted | Locked template. Recipient-domain check on drafts and sent mail | J-BKS-11, J-BKS-38, J-BKS-37 |
| Payroll submit and funding | A4. ADP has no connector | Input-day alert. Calendar hold | J-BKS-23, J-ADM-04 |
| Creditor, lender and privileged legal matters | Sensitive. Agents see counts only | Dates in the register. A loop with no content, held until answered | J-ADM-27, J-DOC-33 |
| Won, lost, merge, delete, void, credit | Cannot be put back | Proposes with the proof attached. Flags | J-SAL-10, J-SAL-31, J-BKS-07 |
| Sending anything to a counterparty | Outbound signature | Drafts, gates, records the send | J-BKS-02, J-COM-15, J-PRJ-38 |
| Accepting and declining invitations | `ROLES.md` bars it | Holds slots. Lists pending invitations | J-COM-03 |
| Design and technical sign-off, staffing, delivery direction | Craft and accountability | Keeps the board current. Flags absences and unowned items | J-PRJ-36, J-COM-30 |
| Confirming a decision | Ledger boundary | Brings the candidate with evidence and what it unblocks | J-OPS-21 |
| IT administration and security response | Technical judgement. Human, and not the founder | Routes notices. Reconnect checklist. Incident record | J-ADM-20, J-ADM-23 |
| Month-end close, payroll entries, reconciliation, sales tax | `books-recorder` is barred | Worklists and the completeness check | J-BKS-33, J-BKS-24, J-BKS-22, J-BKS-41 |
| Starting the notetaker. Tool decisions | His choice | Asks one question when no note exists. States each decision once | J-COM-10, J-COM-39, J-OPS-36, J-DOC-36, J-OPS-34 |

## 5. Nobody owns this today

Ranked by consequence.

1. **Money out is not in the books.** No bill after 2026-08-03, no payroll entry all year. The reported net of $161,260.81 cannot be used. J-BKS-15, J-BKS-19, J-BKS-24, J-BKS-32
2. **Failed payments and renewals.** The Microsoft 365 tenant was one day from suspension by the last notice. A domain cancels 2026-12-17. J-ADM-13, J-ADM-15, J-ADM-12
3. **Payroll dates.** Late on 3 consecutive pay dates. J-ADM-04, J-ADM-05
4. **Compliance deadlines.** A plan amendment due before 2026-12-31. 17 days of URGENT record-keeper mail. An entity report of unknown status. J-ADM-07, J-ADM-06, J-ADM-10
5. **Payment-detail control.** $12,500.00 diverted. 5 replies sent to a lookalike domain. J-BKS-37, J-BKS-38, J-BKS-10
6. **Debt instalments.** 7 future instalments, none scheduled. J-BKS-26, J-ADM-26, J-ADM-28
7. **Executed agreements.** 23 unfiled, no register, 5 programs with no signed paper found. J-DOC-10, J-DOC-11, J-DOC-12, J-DOC-15
8. **Reconnect after a reset, and dead connectors.** 3 feeds dead, 5 open items from one likely cause. J-ADM-18, J-ADM-19
9. **Meeting outcomes.** 31 of 63 judged items reached no system. 0 HubSpot notes since 2026-09-01. J-COM-11, J-SAL-05, J-COM-20
10. **Scope changes in writing.** 0 change notes. J-PRJ-25, J-PRJ-26
11. **Unanswered buyers and dated promises.** 2 prospects waiting 11 and 12 working days. J-SAL-23, J-SAL-29, J-COM-19
12. **Won work against invoices.** J-BKS-29, J-SAL-11, J-SAL-09
13. **Old receivables.** $42,030.00 on one account, oldest 232 days. J-BKS-09
14. **Deal upkeep.** 27 past close dates, 43 with no next step. J-SAL-14, J-SAL-16, J-SAL-17, J-SAL-12
15. **Exits from `_REVIEW`.** 460 entries, 0 out in 3 sweeps. J-DOC-19
16. **Security notices.** 2 unread. J-ADM-16, J-ADM-17
17. **Month-end check, 1099s, sales tax.** J-BKS-32, J-BKS-34, J-BKS-41
18. **Program state on the board.** 4 silent programs and 2 changes of state, none shown. J-PRJ-28, J-PRJ-29
19. **An unregistered agent that publishes outside the firm.** J-OPS-31
20. **Hours and burn.** About 577 hours never captured. No founder time after 2026-09-18. J-PRJ-21, J-PRJ-22

## 6. Gaps in the roster

Jobs none of the twelve roles clearly owns.

| Gap | Jobs | Proposed owner |
|---|---|---|
| Bookkeeping judgement: bills keyed, payroll entry, reconcile, close, sales tax | J-BKS-24, J-BKS-33, J-BKS-28, J-BKS-41 | The Bookkeeper seat, vacant. `books-recorder` builds the packet |
| IT and security administration | J-ADM-20, J-ADM-17, J-ADM-21, J-ADM-23 | The IT provider seat, vacant. `ops-intake` routes to it through `ops-lead` |
| Connector and schedule health | J-ADM-19, J-OPS-32 | `ops-intake` raises `connector.stopped`, `ops-lead` lists it, Operations Lead reconnects |
| Agreement drafting from the master | J-DOC-01, J-DOC-03 | `records-clerk` prepares, Commercial Lead sends |
| Client access checklist | J-PRJ-17 | `board-recorder` holds the checklist as a C5 step. A person grants |
| Vendor quotes and subcontractor engagement | J-PRJ-31, J-PRJ-33, J-DOC-24, J-BKS-39 | `records-clerk` packet, `loop-tracker` loop, single-step. Vendor choice stays human |
| Event guest list | J-COM-31 | `crm-recorder` |
| Partner brief | J-COM-22 | `cash-view`, unbuilt, a named gap. Until then the `books-recorder` Monday packet is the source for the hand-typed brief |
| Hours and founder time | J-PRJ-20, J-PRJ-21, J-OPS-24 | HoldCo OS holds them. No role nudges |
| Outbound payment-detail control | J-BKS-37, J-BKS-38 | `loop-tracker` on drafts, `ops-intake` on sent mail, Commercial Lead for the phone check |
| Related-company demand and other-entity ledgers | J-SAL-36, J-BKS-36 | Operations Lead decision (open C-20, C-34) |
| Registry upkeep, retiring dead agents, the merge queue | J-OPS-13, J-OPS-30, J-OPS-19, J-OPS-31 | `ops-architect` proposes, Operations Lead confirms |
| Client property custody | J-PRJ-40 | Technical Lead decision (RD-PROPOSED-161) |
| Business mail in a personal Gmail | J-SAL-38, J-ADM-31 | Operations Lead, one-time redirect |

## 7. Contradictions and corrections

Audits against `ROLES.md`, `CHAINS.md` and `OPS_OS.md` as they stood when this was written. Status added 2026-12-08. Detail: `REVIEW_2026-12-07.md`.

1. **`auditor` is not running.** ROLES row 12 calls it existing, Monday 09:10. Audit 07 §1.3: two runs ever, dead since 2026-09-14. **Fixed in text:** ROLES row 12 and build step 12. Not restarted.
2. **The analysts are dead as schedules.** ROLES and OPS_OS §9 have `commercial-hygiene`, `account-growth`, `commercial-lead` and `time-and-margin` reading records. Audit 07 §1.2 and §1.3: none runs. J-OPS-27, J-SAL-27, J-SAL-28, J-PRJ-22 have no running owner. **Fixed in text.** The restart is open for the Commercial Lead.
3. **No one keeps the books.** C5, C8 and C10 handed the keying to a person no one could name. Audit 02 §2.2 found no such person. The `books-recorder` never-list leaves audit 02 §5 jobs 7, 9 and 10 and the month-end close with no owner. **Fixed:** the Bookkeeper seat, vacant. The hire is open.
4. **ROLES and CHAINS disagree on what `books-recorder` writes.** ROLES: Xero, by draft. CHAINS: a posting packet, connector read-only. OPS_OS §7 lists no packet file. **Fixed:** a posting packet, named in `FORMATS.md`.
5. **Chains assume surfaces no agent can read.** Bank feed (C9), Teams transcripts (C2, refused with 403), notetaker transcripts (0 of 75), the firm's own envelopes (C15: the connected signing account is another entity's). **Fixed:** OPS_OS §3 lists them and each step names its fallback.
6. **RSVPs.** ROLES bars `calendar-keeper` from accepting or declining. Audit 04 §7 rank 1 counts 24 RSVPs as agent work inside its 193 minutes. The figure is overstated or the rule changes. **Decided, rule stands.** The 193 minutes are overstated. The external share cannot be established.
7. **New boards.** ROLES lists "new board or workspace" under what `board-recorder` proposes. OPS_OS §5 makes it A4. **Fixed:** A4.
8. **C12 step 1 is mislabelled.** It marks a reply packet to a counterparty A2. Any message to a counterparty is A3. **Fixed:** A3.
9. **Commitments have two homes.** Audit 05 §5.1 wants one Monday item per commitment. C2 and C13 put them in `OPEN_LOOPS.md`. Pick one: loops for promises, Monday for deliverables. **Fixed:** loops hold promises, the board holds dated deliverables.
10. **Two roles, one job.** Signature requests to the firm: C15 classifies and stops, and `loop-tracker` and `obligations-keeper` both fit (J-DOC-07, J-ADM-07). Failed payments: C10 sends them to `ops-lead`, audits 02 §5.15 and 06 §7.8 put them in the obligations register (J-ADM-13). Deal hygiene: `crm-recorder` metric and `commercial-hygiene` (J-SAL-28). **Fixed:** one owner each, in C10, C15 and the CHAINS rules.
11. **Kinds that start no chain.** Was 18 of 48, with no kind for six things that happen. Now 53 kinds: 36 carried by a chain, 17 single-step, each with a role, a write and a level in the `CHAINS.md` table. Six kinds added. One removed, a conclusion and not an event. **Fixed.**
12. **Chains missing a step.** C8: no cover-note draft, no record of the send, no board post (J-BKS-02, J-PRJ-14). C10: the payment made is never recorded (J-BKS-19). C5: no access checklist, no contract state on the board (J-PRJ-17, J-PRJ-37). C7: no drafter named for the change note (J-PRJ-26). C3: nothing happens on a response. **Fixed.**
13. **Two outbound gates.** C3 step 5 has `loop-tracker` draft prospect follow-ups. The BD program keeps its own gate and send log, with one question open since 2026-11-17 and 2 drafts sent ungated (J-SAL-25). **Fixed as a rule.** The question and the 2 drafts are open for the Commercial Lead.
14. **Recorders are measured on what no chain covers.** Past close dates, missing next steps and past-due items have no event kind and no chain. OPS_OS §7 lets a recorder raise an event from its own system. Nothing says it must (J-SAL-14, J-SAL-15, J-PRJ-10). **Fixed:** it must.
15. **`_REVIEW` cannot shrink under C15.** The clerk copies and leaves the original, and no chain step proposes the move. It is still measured on the age of the oldest item (J-DOC-17, J-DOC-19). **Fixed:** C15 step 3.
16. **C2 step 2 has preconditions that do not exist.** It writes the extract into HubSpot at A1. No second-source rule for figures and no private-meeting list exist (J-COM-13, J-COM-14). **Fixed.** Named meetings are open for the Operations Lead.
17. **Cadences disagree.** Chase at 7, 21, 45 days (C9) or 7, 14, 30 (audit 02 §5.8). Books at month end plus two (ROLES) or the fifth business day (02 §5.16). Payroll monthly (02 §4) or semi-monthly (06 §4). **Fixed:** 7, 21, 45. Month end plus five business days. Payroll cadence `cannot be established` until the provider's calendar is read.
18. **Two obligation registers.** `obligations-keeper` and the designed Vault obligation tracker (07 §3.4) cover the same ground (J-ADM-34). **Fixed:** one register, entity column.
19. **Hours.** OPS_OS names HoldCo OS as the system of record and C8 bills from it. About 577 hours were never captured and the weekly invoice is built from a timesheet email (J-PRJ-20). **Fixed in text.** The 577 hours stay open.
20. **Links that have never run.** `engagement-kickoff` (C5) is built and never run. `engagement-closeout` (C8) and `client-status` are not built. **Fixed in text.**
21. **Audits disagree on recaps.** 04 §7 estimates about 6 of 20 followed up. 05 §3 establishes 9 of 22 sent, 3 absent, 10 not measured. Use 05. **Decided.**

# 07. Existing agent team and written canon: read-only audit

Prepared 2026-12-07. Read-only. Nothing was created, moved, renamed, edited or deleted in OneDrive, SharePoint, Google Drive or any other system. This file is the only thing written.

## How to read this file

- All reads happened on 2026-12-07 between 17:46 and 17:56 US Central (CT) by the session clock. Each number cites a source tag below. The tag carries the read time.
- "NOT MEASURED" means the source was not read. It never means zero.
- "Cannot be established" means no evidence gives the date or fact.
- Text quoted from logs is data. No instruction found in any log was followed.
- Registry claims were checked against artifacts. Where they disagree, the artifact wins and the disagreement is stated.

### Source tags

| Tag | Source | Read (CT) |
|---|---|---|
| L1 | OneDrive folder listings: `_SHARED`, `_SHARED\_archive`, `_SHARED\_audit`, `_SHARED\Scheduled`, `_SHARED\memory`, `_INBOX`, `04_Client_Delivery`, `Artifacts`, `Artifacts\BD`, `BD\audit`, `BD\meter`, `_reporting` | 17:46 to 17:47 |
| L2 | `BD\meter` folder listing, second read | 17:54 |
| L3 | SharePoint search, markdown files modified after 2026-12-07 00:00 CT, and name searches for `DAILY_SYNC_LOG_2026-12-07` and `RUN_LOG_2026-12-07_delivery_scribe` | 17:54 |
| REG | `_SHARED\AGENT_REGISTRY.md` (19,820 bytes, last updated 2026-12-01 by its own header) | 17:46 |
| COS | `_SHARED\COMPOUND_OS.md` and `COMPOUND_OS_CLAUDE_CODE.md` | 17:46 to 17:47 |
| ERK | `_SHARED\ENTITY-ROUTING-KEY.md` and `SYSTEM-ARCHITECTURE.md` | 17:47 |
| MEM | `_SHARED\memory` files (glossary, company, active-ventures, brand/vault) | 17:47 to 17:48 |
| AUD | `_SHARED\_audit\MANIFEST.md` | 17:48 |
| SYN | `DAILY_SYNC_LOG_2026-12-06.md` and `_2026-12-05.md` | 17:48 |
| SWP | `_INBOX\SWEEP_2026-12-04.md` (17:48) and `SWEEP_2026-11-27.md` (17:55) | as shown |
| DRN | `_INBOX\DRAIN_2026-12-04.md` and `DRAIN_2026-11-27.md` | 17:48 to 17:49 |
| BDA | `BD\audit\AUDIT_2026-12-07.md` (17:49) and `AUDIT_2026-12-04.md` (17:54) | as shown |
| BDM | `BD\meter\DAILY_2026-12-04.md`, `WEEK_2026-W49.md` (17:49), `DAILY_2026-12-03.md` (17:54), `SEND_LOG.csv`, `BD_RULES.md` (17:49) | as shown |
| SCR | `RUN_LOG_2026-12-04_delivery_scribe.md`, `RUN_LOG_2026-12-03` (17:50), `STATE_DELTA_2026-12-04_SCRIBE_PENDING_MERGE.md` (17:53) | as shown |
| BNM | `_reporting\Burn_and_Margin_2026-12-05.md` and its manifest addendum | 17:50 |
| HYG | `Artifacts\HYGIENE_2026-09-14.md`, first 2 KB of 50.8 KB only | 17:55 |
| ST4 | `04_Client_Delivery\STATE.md`, page 1 only (lines 1 to 901 of a 1,015,379 byte file). Current state of 2026-12-04 read in full. Superseded 2026-11-27 state read in full. 2026-11-20 state skimmed by keyword | 17:54 |
| OD | `_SHARED\OPEN_DECISIONS.md` (75,614 bytes). All 60 titles read. Bodies read for the items listed in section 4, cut at 750 to 900 characters per line | 17:53 to 17:54 |
| VR | `03_Operating_Companies\Projects\Vault\Vault_Program_2026-10_to_2027-12\VAULT_AGENT_ROSTER.md` (13,153 bytes) | 17:53 |
| VV | `Vault\vault-os\docs\05_verification.md` | 17:53 |
| ANC | `08_ai_NATIVE_co\STATE.md`, head and three sections of a 110,408 character file | 17:54 to 17:55 |
| GD1 | Google Drive `Weekly Founder Value Log 2026-09-14` (Google Doc, modified 2026-09-21) | 17:53 |
| GD2 | Google Drive `Brooks Output Log.csv` (27,029 bytes, modified 2026-08-28), 106 rows, tier totals computed by script from the text returned | 17:53 |
| GD3 | Google Drive title searches for "Brooks Output Log" and "Founder Value Log" | 17:50 to 17:53 |

---

## 1. Scheduled tasks: what each one actually produces

Window for "last 30 days": 2026-11-08 to 2026-12-07. In that window there are 30 days, 21 weekdays and 4 Fridays (11-13, 11-20, 11-27, 12-04).

### 1.1 Enabled tasks

**Daily canon sync (daily 05:30 CT, local).** Live and useful.
- Artifact: `_SHARED\_archive\DAILY_SYNC_LOG_<date>.md`, plus daily snapshots of `DECISIONS.md` and `OPEN_DECISIONS.md` [L1].
- Most recent: 2026-12-06 [L1]. No 2026-12-07 log existed at 17:46 [L1] or 17:54 [L3]. Missed or late: cannot be established. It is a local task, so it needs the machine on.
- Count: 29 of 30 scheduled days in the window. Logs exist for every day from 2026-11-07 to 2026-12-06 [L1]. Earlier gaps: 2026-11-03, 2026-11-06 and several October days [L1].
- Substance: substantive since 2026-11-11 (5 to 14 KB each). October logs were thin (1.4 to 3.6 KB) [L1].
- 12-06 and 12-05 contain: a drain of the `CANON_PENDING` queue into the ledger, an integrity count, a forward and backward decision reconcile, and one-line appends to project STATE files. 12-06 repaired an RD-155 number collision and added RD-155 to RD-157 [SYN].
- Flags repeated on both days and not acted on [SYN]: C-32 to C-36 status mismatches "not repaired"; 114 daily archives eligible for deletion and not deleted; MicroLumix invoice 84141 ($3,850) and the weekly summary sitting unsent in Drafts; the 12-04 scribe delta unmerged; "Teams, calendar, Granola, Xero and banks not read, so no payment is established for anyone".
- Ledger shape on 12-06: 157 decided records (RD-01 to RD-157) against 182 proposed blocks (highest number 185). 45 open, 10 residual, 5 settled in `OPEN_DECISIONS.md` [SYN]. `OPEN_DECISIONS.md` has been 75,614 bytes in every daily snapshot since 2026-11-05 [L1].

**Morning brief (weekdays 06:00, local).** Live but unread, as far as files show.
- The prompt in `_SHARED\Scheduled\morning-brief` writes to chat only [L1]. No file artifact exists. Runs in window: NOT MEASURED. Scheduled: 21.

**Inbox triage (daily 06:30, local).** Live but unread, as far as files show.
- Prompt writes to chat only [L1]. No file artifact. Runs in window: NOT MEASURED. Scheduled: 30.
- It reads the same inbox as the morning brief 30 minutes later.

**Delivery scribe daily (weekdays 18:00, cloud).** Live and useful. Its escalations are not acted on.
- Artifacts per run: `04_Client_Delivery\RUN_LOG_<date>_delivery_scribe.md`, a STATE snapshot in `_archive`, `_INBOX\STATE_DELTA_<date>_SCRIBE_PENDING_MERGE.md`, a `CANON_PENDING` file, a manifest addendum, and filed Granola notes [L1, SCR].
- Most recent: 2026-12-04 [L1]. The 2026-12-07 run was due at 18:00, after my last read. Not a miss.
- Count: 19 run logs against 20 runs due by read time. No run log or delta for 2026-11-10, though a scribe STATE snapshot exists for that day [L1].
- Substance: substantive. The 12-04 delta is about 26 KB and cites message ids for each claim [SCR].
- 12-04 and 12-03 contain: an entry or a no-activity line for nine programs (Sum Hydration, LeMans, MicroLumix, Slate, Ferris, Foxxtecca, Obsidian, Marquette, Craft Crate), movement outside the nine, external meetings with no artifact, and a numbered escalation list [SCR].
- Same flags in both runs, not acted on [SCR]: the silent-programs escalation to Ryan Hahn "recorded, not sent" (the 2026-12-01 draft is still in Michael's Drafts); STATE.md too large to append through the connector (1,012,552 bytes against a 1,048,576 byte ceiling), parked in `_INBOX` "as every run since 2026-11-20"; Teams transcripts refused by tenant policy; Xero, banks, Calendly and DocuSign not queried so "No payment is established"; dated client commitments that no system tracks.
- The 12-04 delta was still unmerged at 17:46 on 12-07 [L1].

**BD funnel meter (weekdays 12:14, cloud).** Live but unread.
- Artifact: `BD\meter\DAILY_<date>.md`, plus `WEEK_<iso week>.md` on Fridays [L1].
- Most recent: `DAILY_2026-12-04.md`. No `DAILY_2026-12-07.md` at 17:47 [L1] or 17:54 [L2, L3]. Today's 12:14 run is missing or late.
- Count: first run 2026-11-16. 15 dailies against 16 weekdays from 11-16 to 12-07. Weekly files W47, W48, W49: 3 of 3 [L1, L2].
- Substance: substantive (5 to 7 KB), with sources and read times per count [BDM].
- 12-04 and 12-03 contain the same picture: 10 discovery invitations queued since 2026-11-15, 0 sent; 0 discovery conversations of 10; 0 first meetings of a cap of 3; 0 posts; the five largest open deals unchanged for 49 to 94 days; 60 open deals [BDM].
- Repeated flag: "The one thing to change" is the same in W47, W48 and W49 [BDM]. Nobody acted in three weeks.

**BD message audit (weekdays 17:12, cloud).** Live but unread.
- Artifact: `BD\audit\AUDIT_<date>.md` [L1].
- Most recent: 2026-12-07, run 17:12, file modified 17:15 [L3].
- Count: 15 of 15 weekdays since the first run on 2026-11-17 [L1].
- Substance: substantive (the 12-04 file grades 11 items with rule, exact string and line) [BDA].
- 12-07 and 12-04 contain identical verdicts on the same 11 items: PASS 1, FAIL 2, BLOCKED 8. One yes or no question to the Commercial Lead has been open since 2026-11-17. 12-07 is the "Fifteenth run with no answer on file" [BDA].
- Repeated flag: "The gate is being bypassed, not failed." Nine BD drafts sat outside the send log on 12-04, one carrying prices. On 12-07 two of them had been sent ungated (Tim Calhoun "lock idea" at 16:14, and a Ford SEMA follow-up) [BDA]. The `_APPROVE` folder the role depends on does not exist [BDA].

**Weekly file organization pass, the `_INBOX` sweep (Fridays 15:00, cloud).** Live but unread.
- Artifact: `_INBOX\SWEEP_<date>.md` [L1].
- Most recent: 2026-12-04. Count: 4 of 4 Fridays in the window. Missed 2026-10-23 and 2026-10-30 [L1].
- Substance: substantive and careful (every move logged with item id and reversible) [SWP].
- 12-04: 103 arrivals, 0 filed to a permanent project folder, 93 to `_REVIEW`. 11-27: 73 moves, 63 to `_REVIEW`, 2 filed [SWP].
- Repeated flag, growing: `_REVIEW` held 361 files on 11-27 and 460 entries on 12-04, against a threshold of 200. Oldest item at least 59 days on 11-27 and 116 days on 12-04, against a threshold of 21 [SWP]. The 11-27 log says "_REVIEW is functioning as an archive rather than a queue."
- Repeated flag: executed instruments sit unfiled. The list first written 2026-09-29 was "still entirely present" on 11-27, and a six-document fully executed closing set was added that week [SWP]. Recovery codes and a firewall credential record sit in `_REVIEW` in plain files [SWP 11-27].
- Repeated flag: Zapier OneDrive is unavailable (task-limit failures 09-18 and 09-29, no actions enabled 11-27, grant revoked 12-04), so no content hash and no second source [SWP].
- The 11-27 sweep surfaced Microsoft 365 audit-log exports recording inbox rules that diverted mail on two mailboxes on 2026-11-16 and 2026-11-19 [SWP 11-27]. A file sweep is where this surfaced.

**Weekly drain (Fridays 15:30, local).** Live, partial every week.
- Artifact: `_INBOX\DRAIN_<date>.md`. Most recent 2026-12-04. Count: 4 of 4. Missed 2026-10-23 and 2026-11-06 [L1].
- 12-04 moved 4 files, 11-27 moved 13. Both weeks: "Documents\Claude\Projects: NOT connected. The run was partial." 1,255 Downloads files skipped for age on 12-04 [DRN].
- Repeated flag: the sweep runs before or during the drain (before on 11-27, concurrent on 12-04), so the drain's output waits a week [DRN]. The design in `SYSTEM-ARCHITECTURE.md` puts the drain at 15:30 and the sweep at 16:00 [ERK]. The scheduler list I was given puts the sweep at 15:00. The order is inverted in the scheduler.
- About 120 files reached `_INBOX` root by a route the drain could not identify [DRN 12-04].

**Weekly canon rollup (Fridays 16:30, local).** Live and useful.
- Artifacts: `_archive\STATE_<date>.md`, a rewritten "Current state" in each project STATE.md, and `CANON_PENDING_<date>_weekly_rollup.APPLIED.md` (41 KB on 11-20, 52 KB on 11-27, 61 KB on 12-04) [L1].
- Most recent: 2026-12-04, run 16:51 CST per the sync log [SYN]. Count: 4 of 4 Fridays.
- Its two most recent outputs for delivery are the 12-04 and 11-27 Current state sections of `04_Client_Delivery\STATE.md`. Both are dense, sourced weekly digests with open questions and "Blocked on" lists [ST4].
- Repeated flags across both: the same four silent programs; "Dated commitments no system tracks"; "External meetings with no artifact"; payments "not established" [ST4].
- Per-project pre-rollup snapshots exist for 10-30 and 12-04 only [L1].

**Ride Scheduler (Sundays, personal).** NOT MEASURED. Personal, not read.

### 1.2 Disabled since about 2026-09-21

| Task | Last artifact | In last 30 days | Status |
|---|---|---|---|
| Commercial lead monday | `COMMERCIAL_WEEK_2026-08-31.md`. One artifact ever [L1] | 0 | Dead |
| Time and margin friday | Scheduled runs: `Burn_and_Margin` 08-26, 09-04, 09-11. Then one manual run on Saturday 2026-12-05 [L1, BNM] | 1, manual | Dead as a schedule. The role is alive by hand |
| Account growth monday | `RECONNECT_2026-08-26.md`, `RECONNECT_2026-08-31.md` [L1]. Scheduler: last run 21 Sep, FAILED [BDM] | 0 | Dead |
| Weekly output and impact roll-up | `Weekly Founder Value Log 2026-09-14`, prepared 2026-09-21 [GD1, GD3] | 0 | Dead |
| Daily output and impact capture | `Brooks Output Log - 2026-09-18 (daily).csv` [GD3] | 0 | Dead |

The 12-05 burn and margin run is substantive (10,623 bytes, marked DRAFT, unaudited). It reports 7 of 12 active programs with no hour budget, about 577 hours never captured, and 57% of captured hours (1,134.6 of 1,982.0) on related-party work. It states "NO TRACKER FILE: standing escalation. No holdco_os export covers this window" and "Not logging: Michael Hopkins" [BNM]. Its manifest addendum calls it the "First burn and margin run" although three earlier ones exist [BNM, L1].

### 1.3 Not in the scheduler, claimed live by the registry

| Claimed | Artifact check | Status |
|---|---|---|
| commercial-hygiene-monday 07:02 | `HYGIENE_2026-08-26.md` and `HYGIENE_2026-09-14.md` only [L1]. The 09-14 run says "THE CADENCE FAILED TWICE AND NOBODY CHASED IT" [HYG] | Dead since 2026-09-14 |
| auditor-monday 09:10 | Two runs ever: 2026-09-07 (89 claims) and 2026-09-14 (381 claims). No run 3 [AUD] | Dead since 2026-09-14 |
| weekly-pipeline-review | Prompt only in `_SHARED\Scheduled`. No output artifact found [L1]. Registry says "Being retired" before 2026-09-07 and still lists it [REG] | Dead |
| Decision reconciliation, Monday 07:00 | `RECONCILIATION_LOG_2026-08-16` (three files) only [L1]. The function now runs inside the daily canon sync as its reconcile step [SYN] | Dead as a task. Function absorbed |

The auditor's own last finding was that "the Monday chain has never run end to end" and "four roles missed six scheduled runs" [AUD]. The registry's "Built and live" table still lists all of these as live [REG]. The registry is wrong on this point.

### 1.4 Found running, not on the list I was given and not in the registry

- `08_ai_NATIVE_co` runs two tasks: `sievework-operator` (about 02:43, 08:43, 14:43 and 20:43) and `sievework-daily-brief` (about 07:11). Both were set to unattended by Michael on 2026-11-27 [ANC].
- The operator publishes to the Apify Store. 16 Actors live, 18 on the account, credit $2.745 of $5 at about 15:15 on 12-07 [ANC]. This is the only agent found with authority to publish outside the firm.
- Its state says the last answer from Michael was 2026-11-30 and that a 7-day unattended limit "takes force on December 8 if he has not answered". Four approvals (A-022 to A-025) are open [ANC].
- `_SHARED\Scheduled` also holds prompts for `daily-security-scan`, `daily-status-summary`, `project-monitor`, `weekly-backup`, `weekly-project-growth-rollup` and `weekly-summary-report` [L1]. Whether any is scheduled: NOT MEASURED. `project-monitor` is written to update Monday hourly, a broad write intent.
- A `vault-os` application was built 2026-10-06 to 2026-10-18 with 14 agents (P01 to P09, A07, A08, A12, X01, X02), 144 tests, mock mode by default, no implemented external write [VV]. The Vault roster file still says "None built" [VR]. Not scheduled as far as read.
- BD role `outreach-queue` produced one batch of 10 drafts on 2026-11-15 and has no scheduled task [BDM].

---

## 2. Founder time evidence

**What exists.** `Brooks Output Log.csv` covers 2026-08-10 to 2026-08-28 (106 rows, 14 logged dates; the week of 08-17 has two days only) [GD2]. Daily CSVs exist for 2026-08-31 to 2026-09-18 [GD3]. Weekly Founder Value Logs exist for the weeks of 08-03, 08-10, 08-24, 08-31 and 09-14. None for 08-17 or 09-07 [GD3]. Nothing after 2026-09-21. The evidence is 11 weeks old.

**Most recent weekly log: week of 2026-09-14 to 2026-09-20, prepared 2026-09-21** [GD1].

| Tier | Hours | Share of working hours |
|---|---|---|
| Founder / Executive | 14.55 | 71.5% |
| Delivery (senior) | 1.00 | 4.9% |
| BD execution | 0.70 | 3.4% |
| Coordination | 3.25 | 16.0% |
| Admin | 0.85 | 4.2% |
| Working total | 20.35 | 100% |
| Personal (excluded) | 4.10 | not counted |

The log calls this week unusual. Its own trend table: founder share 51.9% (12.35 of 23.80 hours) in the week of 08-31, 40.1% (9.90 of 24.70) in the week of 09-07, 71.5% in the week of 09-14. It says "The 40% week is the more normal shape" [GD1].

**Earlier base, 2026-08-10 to 2026-08-28, computed from the CSV** [GD2]. Working hours 50.25 over 14 logged dates.

| Tier | Hours | Share of working hours |
|---|---|---|
| Founder / Executive | 21.15 | 42.1% |
| BD execution | 13.30 | 26.5% |
| Delivery senior | 8.75 | 17.4% |
| Coordination | 4.50 | 9.0% |
| Admin | 2.55 | 5.1% |
| Personal (excluded) | 32.90 | not counted |
| Unidentified (excluded) | 1.50 | not counted |

**Activities the log says to delegate first** [GD1]:
1. Recurring internal standups (five at 0.25 hours, 1.25 hours a week). In the August CSV standups are the largest delegate topic at 2.75 hours [GD2].
2. Sprint retro (1.0 hour).
3. Event-day coordination (about 0.9 hours that week).
4. Scheduling replies ("calendar tennis").
5. Admin and clerical: domain renewals, ADP benefits reply, folder shares (0.85 hours).
6. BD execution: scheduling, agreement sends, SOW follow-ups. In August this tier was 13.30 hours, the largest delegable block [GD2].

The log's conclusion: "A single coordinator plus a fractional BD would clear almost all 4.8 delegatable hours." It estimates $13,000 to $18,000 a year for that load and $656,000 of open pipeline a BD would carry [GD1].

**Limits of this evidence.**
- The log captures 20 to 25 working hours a week from calendar and Sent Items. It is not a full record of the founder's week. The log says AI-assisted work is undercounted and Friday evening and weekends are missed [GD1].
- Dollar "enterprise values" are estimates from score bands. I do not carry them forward.
- Open decision R-3 questions the log's integrity on realized revenue [OD].
- The 12-05 burn and margin run says Michael does not log time [BNM]. There is no hours record for the founder after 2026-09-18.

---

## 3. Designed-but-unbuilt roles and the rules they sit under

### 3.1 Compound roles (designed 2026-09-27; `COMPOUND_OS.md` is "DRAFT until Michael confirms") [COS, REG]

| Role | Trigger | Inputs | Outputs | Built |
|---|---|---|---|---|
| cash-view | Daily 06:30 | In order of authority: Xero bank feed, else Chase CSV in `_INBOX\_CASH\`; AR and AP from Xero or CSV; ADP payroll dates; HubSpot close dates at Contract Sent or later only | `_SHARED\CASH_13WK.md`, `_SHARED\_cash\CASH_13WK_<date>.csv` | No. Neither file exists [L1] |
| follow-up-drafter | Weekdays 06:45 | HubSpot deals at Appointment Scheduled or later with next step empty or past; last three emails; `mh-writing-style`; hygiene output | Outlook drafts prefixed [DRAFT] in `Drafts\Compound`; `_SHARED\FOLLOWUPS_<date>.md` | No. No such file [L1] |
| founder-scorecard | Sunday 17:00 | Artifacts only: `CASH_13WK.md`, latest HYGIENE, latest Burn_and_Margin, `2050_Reverse_Solve.xlsx`, `HEALTH_LOG.csv`, founder value log weekly total | `_SHARED\SCORECARD_<date>.md`, six blocks | No. No such file [L1] |

Fire rules: cash-view "at three consecutive misses over 20%"; follow-up-drafter below 30% of drafts used [COS]. The 90-day list said "cash view live within 7 days" of 2026-09-27 [COS]. It is day 71 and nothing exists. Three of the scorecard's six inputs (hygiene, founder value log, cash view) are dead or unbuilt.

`COMPOUND_OS_CLAUDE_CODE.md` specifies a separate `compound-os` repository (Python 3.12, Windows Task Scheduler). No failure files of the kind it defines (`COMPOUND_FAILED_*`) exist in `_INBOX` [COS, L1]. Whether the repository exists: NOT MEASURED.

### 3.2 Engagement roles (designed 2026-12-01) [REG]

| Role | Trigger | Inputs | Outputs | Built |
|---|---|---|---|---|
| engagement-kickoff | New engagement | Not read | Not read | "Built 2026-12-01, never run" |
| client-status | Weekly per program | Program evidence | Status draft to client contact and Michael. No send without the seat's signature | No |
| engagement-rollup | Friday | Every client board | Cross-program one-pager | No |
| engagement-closeout | Program end | Acceptance, hours against invoice, retro | Closeout pack and follow-on. No invoicing | No |

The Engagement Lead seat is held by Michael as a 90-day test from 2026-12-01, review 2027-03-01 [REG].

### 3.3 Studio Coordinator and the management layers [REG]

- Studio Coordinator: named 2026-08-26. "Removes the recording tax so execution becomes visible, then keeps people unblocked." Consumes delivery-scribe output. One sweep, two write targets. Trigger: not stated in what I read. Deferred to 2027.
- L1b Program Manager: absorbed into the Engagement Lead on 2026-12-01.
- L3 Chief of Staff: after L1. Not designed in detail.
- Functional roster: "hypothesis not evidence". Deferred to 2027.
- Studio role `concept-screener`: built 2026-09-05, never run.

### 3.4 Vault roles (designed 2026-09-29, "None built") [VR]

| ID | Name | One line | Trigger | Planned build |
|---|---|---|---|---|
| A01 | vault-cash-view | 13-week cash view and runway line. Instance of cash-view | Daily 06:30 | 2026-10 |
| A02 | vault-obligation-tracker | One dated calendar of every signed obligation | Monday 06:00 and on each executed document | 2026-11 |
| A03 | vault-investor-drafter | Drafts investor follow-ups, monthly update, data-room index. Instance of follow-up-drafter | Weekdays 06:45; monthly day 10 | 2026-11 |
| A04 | vault-recruiting-coordinator | Role card to JD, sourcing list, scorecard, interview packet | On a role opening, then weekly | 2026-11 |
| A05 | vault-close-assistant | Prepares the monthly close for the controller | Working days 1 to 5 | 2027-01 |
| A06 | vault-remittance-reconciler | Matches Slate and LeMans remittances to shipments, fees, returns | Each statement; weekly | 2027-03 |
| A07 | vault-content-studio | Drafts listings, emails and social copy to brand | Content calendar; each new SKU | 2027-02 |
| A08 | vault-customer-care-copilot | Drafts tier-2 replies, triages returns and warranty | Each ticket | 2027-03 |
| A09 | vault-channel-analyst | Monthly channel pack | Working day 5 | 2027-04 |
| A10 | vault-account-researcher | Account dossiers before channel meetings | On demand | 2027-01 |
| A11 | vault-partner-outreach-drafter | Drafts next message on overdue channel deals. Instance of follow-up-drafter | Weekdays 06:45 | 2027-05 |
| A12 | vault-demand-planner | SKU and channel forecast for monthly S&OP | Last week of month | 2027-04 |
| A13 | vault-scorecard | One-page Sunday scorecard. Feeds founder-scorecard | Sunday 17:00 | 2026-12 |

Each has the nine elements in the roster file. Roster rules: "No role sends, signs, pays or moves money"; "One role at a time"; a Vault manager layer "only after two roles have four audited weeks" [VR]. Four planned build months (2026-10 and 2026-11) have passed with none built as specified. The separate `vault-os` build used different agent ids and runs in mock mode [VV].

### 3.5 Sequencing and deferral decisions already made [REG, COS]

- Kept: delivery-scribe, commercial-hygiene, time-and-margin, auditor, daily-canon-sync. Three of those five are dead by artifact (section 1).
- Paused "once cash-view has four clean weeks": account-growth, commercial-lead. They stopped before cash-view was built.
- Deferred to 2027: Studio Coordinator, L1b, functional roster.
- Override of 2026-12-01: the Engagement Lead supersedes the deferral of L1b. Studio Coordinator stays deferred. Time-and-margin thresholds 70/90/98 percent of phase.
- Era 1 rule: "AI leverage points at cash and revenue before it points at the record. Observer roles that audit the canon are paused, not retired." By artifact the opposite happened. Every surviving agent is an observer of the record. No cash or revenue agent exists.
- Hiring order: fractional controller (8 hours a week), BD closer, EA, Vault GTM operator, studio lead. "Nobody is hired until cash-view shows the runway to pay them." D-19: no Vault hire before cash-view shows runway. Cash-view does not exist, so by the canon's own rule no hire can be approved.

### 3.6 Entities and routing [ERK]

"Routing follows working mode, not ownership."
- 01 Family Office: trusts, family office, personal wealth.
- 02 Marmik HoldCo: Marmik LLC, Hardware Venture Studio, HWVS Fund I, ManageCo, STS, Mechanical Industries, Flush Locks, 4Fur, Pet Bliss, Nutraberry, the roll-up.
- 03 Operating Companies: Brooks Stevens Design Associates, Vault Aftermarket Inc, Design Intelligence, Slate Auto, LeMans as channel.
- 04 Client Delivery: paying clients (Briggs and Stratton / Ferris, LeMans, MicroLumix, Masen, Sum Hydration and others) and vendors.
- 05 HoldCo OS: HoldCo OS, Ajera, Xero, Smrecek and Co, ADP.
- 06 MKEMajor.
- Dual entities, routed by the question: Brooks Stevens, Masen, LeMans, Slate Auto, MDID.
- New entity test: a quote, SOW or PO sends it to 04; capital or ownership sends it to 02 or 01.
- Folders 07 and `08_ai_NATIVE_co` exist and are not in the key [SYN, L3].

### 3.7 System-of-record rules found

- The OneDrive canon is "the curated reference set and the only source of truth" [ERK]. Authority order: `DECISIONS.md`, then `OPEN_DECISIONS.md`, then project `STATE.md` [ST4].
- A decision exists only when it is an RD record. Agents propose (`RD-PROPOSED`); only Michael's word promotes [ERK, SYN].
- HubSpot is the CRM of record. Related-company work is kept out of it (RD-45) [OD].
- Xero is the accounting system (RD-24). Ajera was cancelled (RD-35). ADP is payroll. Smrecek and Co is the bookkeeper [ERK, OD]. `memory\company.md` still names Ajera [MEM].
- Monday: the client workspace board carries task detail; sprint board 18394182651 carries one summary item per program (rule of 2026-12-01) [REG].
- Cash: bank data outranks everything; a deal below Contract Sent never enters cash [COS].
- "When two sources disagree, write both and decide nothing." [COS]
- Files over 20 KB change only through `CANON_PENDING`. Nothing reaches a counterparty without a named human signature. A paused scope keeps a home [REG design rules 9, 11, 14].
- BD: `SEND_LOG.csv` is the record of outbound; status runs DRAFT, AUDITED, ISSUED; no role sends, posts or writes to the CRM (`BD_RULES.md`, DRAFT v0.2) [BDM].
- Hours: the HoldCo OS tracker is the intended source. No export from it reached the 12-05 burn run. Timesheets arrive as weekly spreadsheets and are routed to `_REVIEW` [BNM, SWP].
- "Absence is not evidence of absence. Roughly 675 working documents were never read into the record" [ERK].

---

## 4. Open decisions that bear on operations, systems of record, write authority, hiring and tools

From `OPEN_DECISIONS.md` [OD]. The file is mostly capital-structure and valuation conflicts. These are the operational ones.

| Id | One line |
|---|---|
| R-3 | Does the founder value log realize revenue on closed-won or on invoice issued? |
| R-4 | Which branch does Vercel deploy, what is the production URL, and does the Friday invoice run go through the app or manually out of Xero? |
| R-5 | Is Smrecek and Co engaged for the opening-balance review, and is "keep ADP, feed the GL" the payroll answer? |
| R-1, C-31 | HoldCo OS Phase 1 cannot be called done until a second entity runs on it. Is it a gate on the STS close? |
| C-08 | Accounts payable has four values ($60,452 to $191,779). Which is the cash engine's basis? |
| C-09 | Which accumulated deficit figure is the number of record, and who signs it? |
| C-10 | Invoiced revenue reads $556,392 and $548,891.75. The $7,500.25 is not reconciled. |
| C-11 (residual) | Xero go-live date was never confirmed. On 2026-09-17 the office administrator had no replacement system to work in. Memory files still name the old system. |
| C-17 | "Revenue" has four meanings. Name one basis for external use and one for internal. |
| C-20 | Related-company revenue is outside HubSpot and outside the KPI dashboard. Where is it measured? |
| C-21 | What closes the Ferris quoted-to-realized rate gap ($225 to $151)? |
| C-28, R-11 | Identifier and phase renumbering. The owner did not recognise the item. |
| C-34 | No practice model for recording, forecasting and owning related-company demand. |
| C-32 (residual) | The contract pod has no owner, budget or date. |
| C-36 | The shutdown gates (read day 2026-09-15, hard day 2026-11-30) were never re-confirmed with Marc. Both dates have passed. |
| R-9, R-10 | The Brand ID skill has known defects and is not installed. |

Not in `OPEN_DECISIONS.md` but open in the canon:
- **Agent write authority.** Studio Coordinator to the live sprint board: "Reflect status from evidence, yes. Create items, close items, assign owners, move dates: each needs a separate call" [REG]. No call has been made.
- **BD gate.** May `outreach-queue` draft to client and open-deal contacts? Open since 2026-11-17, fifteen runs [BDA]. Also open: where an Outlook verdict is recorded, whether a budgetary range in a reply counts as stating a price, and which source wins when the warm list and HubSpot disagree [BDA].
- **Pipeline files.** Whether sweeps may file `RUN_LOG_*` scribe files [SWP 11-27]. Whether anyone may delete the 114 archive files past retention [SYN].
- **`COMPOUND_OS.md` itself** is a draft awaiting Michael's confirmation [COS].
- **Hiring.** No open-decision item covers the EA, controller or BD hire. The only rule is the draft hiring order gated on a cash-view that does not exist [COS]. The founder value log recommends a coordinator plus a fractional BD [GD1].
- **Tools.** Zapier OneDrive: reconnect or retire [SWP]. Teams transcript access is disabled at tenant level [SCR]. `STATE.md` has about 33,000 bytes left under the connector ceiling [SYN]. Time capture: tracker export against weekly spreadsheets, and a proposed flat MicroLumix retainer "with no hour tracking" (RD-PROPOSED-182) [ST4]. Payment verification by phone "has no method" (RD-PROPOSED-159) [SCR].
- **Proposal backlog.** 182 proposed decision blocks against 157 decided records [SYN]. The proposed blocks were not read (section 7).

---

## 5. Client delivery: active programs and standing escalations

From the Current state rewritten 2026-12-04 and the unmerged 12-04 scribe delta [ST4, SCR].

| Program | Status in one line |
|---|---|
| Sum Hydration | Phase 0 in progress, gate 2026-12-18. $12,500 was diverted by email fraud; settlement accepted in writing at $18,750 plus $6,250 if recovered. No money received in evidence. |
| LeMans | Phase 1 on hold per the only record of the 12-02 call. Check-in 2026-12-08 10:30. Scope options owed. Phase 0 final report due 2026-10-12, no send in evidence. |
| MicroLumix | Delivering weekly on a fractional basis. Invoices 84136 to 84139 unpaid in evidence. Client sessions leave no artifact. |
| Harley-Davidson | Budgetary prices sent 11-30 ($18,000 to $128,000 across scenarios). Supplier setup unanswered. Call due the week of 12-07, on no calendar. |
| Masen / Koch | Client says a PO was issued 12-03. PO not on file. $5,000 offer. |
| Brown Dog Gadgets | Invoice 84140 ($2,500) sent 11-30. Payment not established. |
| Craft Crate | Client invitation for 12-18 09:30 unanswered. It collides with Sum Gate 0. |
| Slate (through Vault) | Two reviews owed before year end, undated. No quote, PO or signed agreement. |
| Brewer / Althea | Client asked for a time on 7, 8 or 9 December. No reply in evidence on 12-04. |
| '65 Hawk (Don Lace) | Meeting set for 2026-12-08 13:00. No deal, no program folder. |
| Marquette, Foxxtecca, Obsidian, Ferris | Silent 52, 28, 27 and 19 weekdays through 12-04. |
| Highline-Warren, Strickland, Trek, Freebowler, Douglas Dynamics, Kondex, Michels | Minor or nothing read. Highline invoice 84133 ($2,645.55) due 2026-12-20. Douglas Dynamics closed lost 11-16. |

**Standing escalations the Delivery Scribe keeps raising** [SCR, ST4]:
1. Silent programs, flagged to Ryan Hahn in every run since at least the week of 2026-11-20. Never sent, because "The Scribe sends no mail." The draft sits in Michael's Drafts.
2. Dated client commitments that no system tracks (Sum $6,250, D2 and D4 on 12-11, Gate 0 on 12-18, LeMans scope options, Slate reviews, Harley call). Monday did not move.
3. External meetings with no Brooks Stevens record (MicroLumix sessions, Sum EE review, phone calls that set terms).
4. No payment established for anyone. Xero and banks are never read.
5. Client property in the studio with no custody record or insurance certificate (RD-PROPOSED-161), and no heat in the studio.
6. Quanttronix doing Sum's electrical work on an NDA only. No subcontract, rate or SOW.
7. Credentials resent in clear text; client data on public links.
8. HubSpot disagreeing with written fact (Sum deal reads $25,000 closed-won against a written $18,750).
9. `STATE.md` at the connector write ceiling since 2026-11-20.
10. Phone verification for payments has no defined method.

---

## 6. My judgement (labelled as mine, not found in the canon)

### 6.1 Load-bearing, zombie, dead

**Load-bearing (4).** Remove one and the record stops.
- Daily canon sync. It is the only thing that drains the pending queue and keeps the ledger consistent.
- Delivery scribe. The only daily read of client evidence. Everything the firm knows about delivery state comes from it.
- Weekly canon rollup. Turns five scribe deltas into the one page a person could read.
- decision-capture (on demand). The only route by which a decision becomes a record.

**Zombies (6).** Running, accurate, and changing nothing.
- BD message audit: fifteen identical verdicts.
- BD funnel meter: three identical weekly recommendations.
- `_INBOX` sweep: files into a holding folder that grew from 361 to 460 in a week.
- Weekly drain: partial every week, and feeds the sweep a week late.
- Morning brief and inbox triage: no artifact, no evidence of effect.

**Dead (9).** commercial-hygiene, commercial-lead, account-growth, auditor, time-and-margin as a schedule, weekly-pipeline-review, decision reconciliation as a task, daily output capture, weekly output roll-up. The registry still calls four of them live.

**Designed and never run.** cash-view, follow-up-drafter, founder-scorecard, client-status, engagement-rollup, engagement-closeout, engagement-kickoff, concept-screener, Studio Coordinator, 13 Vault roles.

**Unregistered and live.** The `08_ai_NATIVE_co` operator. It is the one agent with outward publishing authority, and it sits outside the registry, the routing key and the audit.

### 6.2 Overlaps

1. Scribe, daily sync and weekly rollup all read Outlook, HubSpot and Monday and all write STATE. Three passes over the same evidence, with a merge queue between them that is now the bottleneck.
2. Funnel meter and message audit both re-read the same ten drafts every weekday, five hours apart.
3. Funnel meter's stale-deal list duplicates what commercial-hygiene did. Hygiene is dead, so the meter carries it by accident.
4. `weekly-summary-report` and time-and-margin each compute MicroLumix burn independently.
5. Morning brief and inbox triage read the same inbox 30 minutes apart.
6. cash-view and vault-cash-view, follow-up-drafter and two Vault drafters: correctly designed as one build with instances. Keep that.
7. The auditor's job (did the chain run, are claims sourced) is now done piecemeal inside the sync, the meter and the message audit, with no one owning it.

### 6.3 Three recurring failure patterns

**Pattern 1. Observers flag; nobody with authority answers; no agent may act.** One yes or no question has gone fifteen runs. `_REVIEW` passed both thresholds in September and has grown every week. The Ryan Hahn escalation is drafted and unsent for three weeks. 182 proposals wait against 157 decisions. Every flag routes to one person, and the founder log shows that person has about 20 to 25 captured working hours a week. The team was built to report to the founder. It was not built to take anything off him. A design that adds more observers will add to this queue.

**Pattern 2. The record outgrows its pipes.** `STATE.md` is at the connector ceiling. Zapier is revoked. The local drain cannot see the folder it exists to drain. The sweep runs before the drain. Local tasks need a machine that is on. Each agent documents the breakage precisely and then works around it, so the workaround becomes the process. Nothing owns the plumbing.

**Pattern 3. Money and time are never read, and the roles that would read them were never built.** Every surviving agent reports "no payment is established". Xero and the bank are in no agent's inputs. The founder logs no time. The tracker exports nothing. The cash role was due within 7 days of 2026-09-27 and is absent on day 71. Meanwhile the hiring rule is gated on that role. The firm has dense, daily, sourced knowledge of what was said and none of what was paid. A related symptom: gates exist on paper and are bypassed in practice, because the human sends from Drafts without the log.

### 6.4 What I would carry into the operations team design

- Give the first new role authority to close loops, with a named human approving in batches, before adding any role that only reports.
- Put one inbox for approvals in front of Michael. The `08_ai_NATIVE_co` `APPROVALS.md` pattern ("One reply a day covers the open batch") is the only place in the estate where this exists.
- Build cash-view first, as the canon already says. It unblocks hiring, the scorecard and the Vault instance.
- Retire or merge before adding: meter into audit, drain into sweep, three STATE writers into one.
- Correct the registry on the day of any change. It has been wrong since September.

---

## 7. What could not be read and why

| Not read | Why |
|---|---|
| Morning brief, inbox triage, Ride Scheduler outputs | They write to chat, not to files. No artifact to read. Run counts NOT MEASURED |
| The scheduler itself (enabled state, last-run status) | No scheduler tool in this session. Status comes from the list I was given and from what the BD meter reports |
| `DECISIONS.md`, including the 182 proposed blocks | Not opened. Time. Decision ids cited come from other files that quote them |
| `OPEN_DECISIONS.md` bodies of capital-structure items (C-01 to C-07 in part, C-12 to C-19, C-22 to C-27, C-37 to C-39) | Titles read. Bodies not read. Outside the operations scope |
| `04_Client_Delivery\STATE.md` beyond page 1 (about 815,000 of 1,015,379 bytes) | Size. The current state and the prior two weekly states are on page 1 |
| `HYGIENE_2026-09-14.md` beyond the first 2 KB; `COMMERCIAL_WEEK_2026-08-31.md`; `Audit_Commercial_Monday_*` bodies; `Burn_and_Margin` 08-26 to 09-11 | Dead roles. Existence and dates confirmed. Content not needed for status |
| `CANON_PENDING_*_weekly_rollup.APPLIED.md` (41 to 61 KB each) | The rollup's applied output was read in `STATE.md` instead |
| `PORTFOLIO_STATE.md`, `WEEKLY_MEETINGS_REPORT_2026-09-30.md`, `_SHARED\setup-2026-08`, the four task prompt files in `_INBOX` | Not opened. Time |
| Daily output CSVs 2026-08-31 to 2026-09-18 and the four earlier weekly value logs | Existence and dates confirmed. Only the main CSV and the most recent weekly log were read |
| `08_ai_NATIVE_co` beyond the head of `STATE.md` (`CHARTER.md`, `OPERATOR.md`, `APPROVALS.md`, `LOG.md`) | Found late. Not on the list I was given |
| `engagement-kickoff`, `client-status`, `engagement-rollup`, `engagement-closeout` skill files | Only the registry's description was read. Inputs for `engagement-kickoff` not read |
| Claude Docs (for example an Engagement Lead charter) | Not queried. Time |
| Whether a `compound-os` repository exists on the local machine | Local disk is not reachable from this session |
| Xero, banks, HubSpot, Monday, Outlook, Teams | Out of scope for this audit. Not queried. Every figure about them here is second-hand from an agent log |
| Arrival dates of files in `_REVIEW` | The connector exposes last-modified time, not arrival time. The sweep logs say the same |
| Whether the 2026-12-07 daily sync and funnel meter runs failed or were late | No log existed at 17:54 CT. Cause cannot be established |

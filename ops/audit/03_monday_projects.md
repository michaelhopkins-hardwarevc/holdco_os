# Audit 03: monday.com and how project management work is recorded

Scope: Brooks Stevens Inc monday.com account (tier "pro", account id 7826502), checked against Michael Hopkins' Outlook mailbox, calendar and Teams chats.
Audit method: read-only. Nothing was created, changed, commented on or sent in any system.
Read window: Monday 2026-12-07, 17:46 to 18:05 US Central (CST, UTC-6). Individual read times are given with each number. monday timestamps are stored in UTC and are converted to Central here.
Convention used in this file: board names that contain a long dash in monday are written here with a plain hyphen.

Definitions used for classification, measured against 2026-12-07:
- LIVE: newest item change on the board is less than 30 days old (on or after 2026-11-08).
- stale: newest item change is 30 to 89 days old.
- dead: newest item change is 90 or more days old (before 2026-09-09).
- empty: the board exists and holds zero items.
- "Last item change" is the largest `updated_at` of any item on the board. It is not `board.updated_at`. `board.updated_at` is unreliable as an activity signal: 2026-05-15 appears on most boards in the Brooks Stevens workspace (a bulk touch), and adding a board view also moves it.

---

## 1. What the system holds

### 1.1 Totals (so the enumeration can be checked)

Source: monday GraphQL `workspaces(state: all)` and `boards(limit: 200, state: all)` paged to exhaustion, read 2026-12-07 17:47 CST. Last item change per board from `items_page` ordered by `__last_updated__`, read 17:51 CST.

| Measure | Count |
|---|---|
| Workspaces returned by GraphQL `workspaces(state: all)` | 43 (41 active, 2 deleted) |
| Workspaces returned by the `list_workspaces` tool | 33 |
| Workspaces the tool did not list | 10: Allenton Knife 7122854, S&S 2168526, MicroLumix 2009162, Grote 1691619, ModTruss 1601152, GE CT Installation Cart 1327416, FNA 1176514, Tucker Powersports 858481, and the 2 deleted (Menet Aero 2383477, FNA - SFP Design Discovery Project 399364) |
| Workspaces holding at least one board object | 39 |
| Workspaces with zero boards | 4: Flush Locks 15577018 (created 2026-05-20), Tucker Powersports 604256, Savage Arms 449198 (these three confirmed with `workspace_info`), Menet Aero 2383477 (deleted workspace, no boards returned) |
| Board objects, all states | 413 |
| By state | 335 active, 31 archived, 47 deleted |
| By type | 250 boards, 139 subitem boards, 23 docs, 1 app object |
| By visibility | 360 public, 35 shareable, 18 private |
| LIVE | 5 |
| stale | 6 |
| dead | 281 (256 active, 25 archived) |
| empty | 54 |
| deleted (activity cannot be established) | 47 |
| docs not classified (item activity does not apply) | 20 |
| Check | 5 + 6 + 281 + 54 + 47 + 20 = 413 |

The 5 LIVE boards:

| Board | Id | Workspace | Items | Last item change (CT) | Why it is live |
|---|---|---|---|---|---|
| 2026 Agile - Sprint Planning | 18394182651 | Main workspace | 269 | 2026-12-07 09:30 | Sprint board. Parent items are program names. |
| Subitems of 2026 Agile - Sprint Planning | 18394182666 | Main workspace | 838 | 2026-12-07 10:01 | The real task records. |
| PROVISIONAL: KAES Assembly and Test | 18442341959 | Masen | 7 | 2026-12-02 00:01 | Created by an agent on 12-02. Not touched since. |
| Contacts | 18379886390 | CRM | 20 | 2026-11-19 09:02 | Website contact form intake. Not project management. |
| Accounts | 18379886387 | CRM | 3 | 2026-11-19 09:02 | Auto-created from the same form submission. Not project management. |

The 6 stale boards: Main workspace Contacts 2209329630 (30 items, 2026-10-24); Vault Program: 15-Month Delivery 18433180851 (219 items, 2026-10-09); Vault Aftermarket - Capital Plan 18429844969 (39 items, private, 2026-10-03); Vault Program: RAID Log 18433180857 (57 items, 2026-09-29); Vault Org Build: Hiring Pipeline 18433312597 (18 items, 2026-09-29); Vault AI Operating Layer 18433312677 (13 items, 2026-09-29).

Client program boards that exist and are dead: LeMans - Phase 0: PLAN 18412772819 (36 items, last item change 2026-09-01); Slate Auto - Accessories Project Plan 18413873129 (142 items, 2026-06-12); Craft Crate Project 18413685288 (26 items, 2026-07-02); MicroLumix June 2026 Workflow 18416874184 (9 items, 2026-06-08); Livewire Scoot SUV Concept Mockup 18422245965 (30 items, 2026-07-15); Masen CAD Drafting Support 18413735998 (42 items, 2026-06-18); Masen Build Sprint 18414372092 (27 items, 2026-06-15); Masen Machine Uptime Research 18412922456 (28 items, 2026-05-28). The scorecard board 26-Week Growth Plan - H2 2026 18415922319 holds 50 items, last item change 2026-06-04.

The rule dated 2026-12-01 (client workspace board carries task detail, sprint board carries one summary item per program) is followed by 1 program, Masen KAES. Sum Hydration, MicroLumix, Vault and Slate, Brewer, Harley-Davidson and LeMans keep their task detail on the sprint subitems board. No Sum Hydration workspace or board exists.

Users: the default `users` query returned 3 users (read 17:48 CST): Michael Hopkins 17848957, Justin Gasal 17945105, Ryan.Hahn 25604021. `get_user_context` reports `active_members_count` 3. Wesley and Marc McAllister have no monday user. Board owner fields still name people who are not among the 3 active users (Jesse Weidner, Brian Hubbard, Jack Killian, Grayson Kief, Scott Moeller, "Deleted member"). On the 281 dead boards the first listed owner is Michael Hopkins on 137, Jesse Weidner on 99, Brian Hubbard on 16, "Deleted member" on 9, Justin Gasal on 8, Ryan.Hahn on 7, Jack Killian on 4, Grayson Kief on 1.

### 1.2 Per-workspace summary

Source and read time as in 1.1. "Newest item change" is in Central date.

| Workspace (id) | Boards total | Active | Archived | Deleted | Live | Stale | Dead | Empty | Newest item change (CT date) |
|---|---|---|---|---|---|---|---|---|---|
| Allenton Knife (7122854) | 4 | 4 | 0 | 0 | 0 | 0 | 1 | 1 | 2024-07-08 |
| Apex Cool Labs (3657467) | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 2023-11-05 |
| BACA Systems (1079178) | 2 | 2 | 0 | 0 | 0 | 0 | 1 | 1 | 2022-01-28 |
| Bemis (402378) | 2 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 2021-02-17 |
| Brewer (393876) | 23 | 18 | 0 | 5 | 0 | 0 | 12 | 6 | 2021-08-27 |
| Brooks Stevens (391224) | 118 | 102 | 4 | 12 | 0 | 0 | 91 | 9 | 2026-05-15 |
| Bus Dev - CRM (11049083) | 11 | 10 | 0 | 1 | 0 | 0 | 9 | 1 | 2026-05-13 |
| Craft Crate (15611456) | 2 | 2 | 0 | 0 | 0 | 0 | 1 | 1 | 2026-07-02 |
| CRM (13293136) | 12 | 12 | 0 | 0 | 2 | 0 | 1 | 9 | 2026-11-19 |
| Design Intelligence (15556663) | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 2026-05-19 |
| FNA (1176514) | 4 | 2 | 2 | 0 | 0 | 0 | 4 | 0 | 2022-01-11 |
| FNA - SFP Design Discovery Project (399364) | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | none |
| GE CT Installation Cart (1327416) | 2 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 2022-02-28 |
| GE Healthcare (1188987) | 2 | 2 | 0 | 0 | 0 | 0 | 1 | 1 | 2022-01-16 |
| Grote (1691619) | 2 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 2022-07-06 |
| Highline Aftermarket (391059) | 8 | 5 | 1 | 2 | 0 | 0 | 6 | 0 | 2021-08-26 |
| LeMans Corp (15446752) | 3 | 3 | 0 | 0 | 0 | 0 | 1 | 0 | 2026-09-01 |
| Livewire (16512908) | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 2026-07-15 |
| Mach Built (1559450) | 8 | 6 | 0 | 2 | 0 | 0 | 5 | 1 | 2023-01-16 |
| Main workspace (6429304) | 40 | 31 | 0 | 9 | 2 | 6 | 22 | 1 | 2026-12-07 |
| Masen (15460727) | 8 | 8 | 0 | 0 | 1 | 0 | 5 | 0 | 2026-12-02 |
| Mechanical Industries (6472774) | 3 | 3 | 0 | 0 | 0 | 0 | 2 | 0 | 2024-06-03 |
| Menet Aero (2245080) | 47 | 45 | 0 | 2 | 0 | 0 | 33 | 12 | 2024-04-28 |
| MetalCraft (391223) | 2 | 0 | 2 | 0 | 0 | 0 | 2 | 0 | 2021-03-18 |
| MicroLumix (2009162) | 6 | 4 | 0 | 2 | 0 | 0 | 4 | 0 | 2022-11-02 |
| MicroLumix - GermPass (2000253) | 6 | 6 | 0 | 0 | 0 | 0 | 6 | 0 | 2026-06-08 |
| ModTruss (1601152) | 2 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 2022-06-08 |
| OMI (8955480) | 2 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 2024-12-13 |
| Oshkosh Corporation (433409) | 2 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 2021-02-04 |
| Peavey Electronics (6609516) | 4 | 4 | 0 | 0 | 0 | 0 | 2 | 0 | 2024-05-15 |
| Perch (7224804) | 11 | 7 | 4 | 0 | 0 | 0 | 7 | 1 | 2024-12-09 |
| Personal To Do (1044573) | 15 | 9 | 4 | 2 | 0 | 0 | 12 | 1 | 2025-04-28 |
| PetBliss (3768704) | 6 | 6 | 0 | 0 | 0 | 0 | 4 | 0 | 2025-01-16 |
| Rhino AG (546699) | 2 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 2022-03-31 |
| S&S (2168526) | 2 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 2023-09-26 |
| Slate (9508134) | 5 | 1 | 0 | 4 | 0 | 0 | 1 | 0 | 2026-06-12 |
| Systems LLC (6161012) | 3 | 3 | 0 | 0 | 0 | 0 | 3 | 0 | 2024-04-15 |
| Tucker Powersports (858481) | 38 | 19 | 14 | 5 | 0 | 0 | 24 | 9 | 2022-06-30 |
| Turn14 (10570257) | 2 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 2025-04-06 |

Workspaces with no board objects, not in the table above: Flush Locks 15577018, Tucker Powersports 604256, Savage Arms 449198, Menet Aero 2383477 (deleted).

### 1.3 Full board inventory (413 rows)

Source and read time as in 1.1. Columns: "Last item change" is the reliable activity date. "board.updated_at" is shown only so the two can be compared. "Owner(s)" shows the first two owners in the board owner field. "Purpose" is a one-phrase label derived from the board name and type, not from reading every board's contents. Sorted by workspace, then newest first.

| Workspace | Board (id) | Kind | State | Items | Last item change (CT date) | board.updated_at (CT date) | Owner(s) | Purpose | Class |
|---|---|---|---|---|---|---|---|---|---|
| Allenton Knife | Project Plan (6928265221) | board | active | 12 | 2024-07-08 | 2024-12-09 | Justin Gasal | client project task plan | dead |
| Allenton Knife | Getting Started (6928265208) | doc | active | 2 | not applicable (doc) | 2024-06-28 | Justin Gasal | monday doc page | doc, not classified |
| Allenton Knife | Project Overview (6928265223) | doc | active | 2 | not applicable (doc) | 2024-06-28 | Justin Gasal | monday doc page | doc, not classified |
| Allenton Knife | Subitems of Project Plan (6928265542) | subitems | active | 0 | no items | 2024-06-28 | Justin Gasal | subitem rows of the named parent board | empty |
| Apex Cool Labs | Narwhal v.15 (5463124203) | board | active | 20 | 2023-11-05 | 2023-11-06 | Michael Hopkins | client project task plan | dead |
| BACA Systems | Next Gen CNC Router (1954380980) | board | active | 6 | 2022-01-28 | 2022-01-28 | Michael Hopkins | client project task plan | dead |
| BACA Systems | Subitems of Next Gen CNC Router (1954381120) | subitems | active | 0 | no items | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | empty |
| Bemis | Stadium Seat (981990870) | board | active | 20 | 2021-02-17 | 2021-04-20 | Michael Hopkins | client project task plan | dead |
| Bemis | Subitems of Stadium Seat (999705085) | subitems | active | 2 | 2021-01-26 | 2021-02-19 | Michael Hopkins | subitem rows of the named parent board | dead |
| Brewer | Seat Scope Add - Ver3 - Brewer Accelerator (1517016075) | board | active | 6 | 2021-08-27 | 2021-08-27 | Michael Hopkins | client project task plan | dead |
| Brewer | Seat & Supports (1061326359) | board | active | 27 | 2021-08-26 | 2021-08-26 | Justin Gasal | client project task plan | dead |
| Brewer | Work Remaining - Brewer Accelerator (1370993114) | board | active | 161 | 2021-07-13 | 2021-07-13 | Michael Hopkins | client project task plan | dead |
| Brewer | Work Remaining - Brewer Accelerator (1477790319) | board | active | 161 | 2021-07-13 | 2021-07-18 | Michael Hopkins | client project task plan | dead |
| Brewer | Accelerator Exam Chair High Level (971576367) | board | active | 41 | 2021-06-11 | 2021-06-11 | Michael Hopkins | client project task plan | dead |
| Brewer | Base & lift tasks (1046689972) | board | active | 27 | 2021-05-31 | 2021-05-31 | Justin Gasal | task list | dead |
| Brewer | Electrical Integration (1075713220) | board | active | 27 | 2021-05-31 | 2021-05-31 | Jesse Weidner | client project task plan | dead |
| Brewer | ID/Shrouding (1075714572) | board | active | 27 | 2021-05-31 | 2021-05-31 | Jesse Weidner | client project task plan | dead |
| Brewer | Structure and Storage (1075712184) | board | active | 27 | 2021-05-31 | 2021-05-31 | Jesse Weidner | client project task plan | dead |
| Brewer | Template for Breakdown by Functional Group (1018811172) | board | active | 29 | 2021-05-31 | 2021-05-31 | Jesse Weidner | project template | dead |
| Brewer | Start from scratch (1243090616) | board | active | 5 | 2021-04-26 | 2021-04-26 | Jesse Weidner | blank starter board | dead |
| Brewer | Subitems of Accelerator Exam Chair High Level (971576454) | subitems | active | 19 | 2021-03-01 | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Brewer | Daily team tasks (971576408) | board | deleted | 3 | cannot be established | 2021-03-03 | Jesse Weidner | team task sample | deleted |
| Brewer | Seat & Supports (1061278278) | board | deleted | 0 | cannot be established | 2021-04-20 | Justin Gasal | client project task plan | deleted |
| Brewer | Subitems of Base & lift tasks (1046689993) | subitems | active | 0 | no items | 2023-05-15 | Justin Gasal | subitem rows of the named parent board | empty |
| Brewer | Subitems of Electrical Integration (1075713241) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Brewer | Subitems of ID/Shrouding (1075714593) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Brewer | Subitems of Seat & Supports (1061326392) | subitems | active | 0 | no items | 2023-05-15 | Justin Gasal | subitem rows of the named parent board | empty |
| Brewer | Subitems of Seat & Supports (1061278327) | subitems | deleted | 0 | cannot be established | 2023-05-15 | Justin Gasal | subitem rows of the named parent board | deleted |
| Brewer | Subitems of Seat & Supports (1061287339) | subitems | deleted | 0 | cannot be established | 2021-03-03 | Justin Gasal | subitem rows of the named parent board | deleted |
| Brewer | Subitems of Structure and Storage (1075712203) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Brewer | Subitems of Template for Breakdown by Functional Group (1018811231) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Brewer | monday.com Basic Training board (971576424) | board | deleted | 30 | cannot be established | 2021-04-20 | Jesse Weidner | monday training sample | deleted |
| Brooks Stevens | Cars and Coffee 2026 (18413390274) | board | active | 43 | 2026-05-15 | 2026-05-15 | Michael Hopkins | event action plan | dead |
| Brooks Stevens | Subitems of Cars and Coffee 2026 (18413395858) | subitems | active | 73 | 2026-05-15 | 2026-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Brooks Stevens | Advisory (9053435654) | board | active | 59 | 2025-07-16 | 2025-05-31 | Michael Hopkins | advisory task list | dead |
| Brooks Stevens | Ferris ZTR ID Conceptualization (9137980659) | board | active | 15 | 2025-05-13 | 2025-05-13 | Michael Hopkins | internal project task plan | dead |
| Brooks Stevens | Soliton - Risk Management (7207337881) | board | active | 40 | 2024-08-16 | 2026-05-15 | Brian Hubbard | risk register | dead |
| Brooks Stevens | Subitems of Soliton - Risk Management (7207338021) | subitems | active | 50 | 2024-08-16 | 2026-05-15 | Brian Hubbard | subitem rows of the named parent board | dead |
| Brooks Stevens | Bronco Lightbar Bracket (6923079988) | board | active | 56 | 2024-07-23 | 2024-06-28 | Jack Killian | internal project task plan | dead |
| Brooks Stevens | Subitems of Bronco Lightbar Bracket (6923080087) | subitems | active | 20 | 2024-07-16 | 2026-05-15 | Jack Killian | subitem rows of the named parent board | dead |
| Brooks Stevens | Client CAD Versions (1042580411) | board | active | 33 | 2024-07-08 | 2026-05-15 | Michael Hopkins, Justin Gasal +1 | client CAD version list | dead |
| Brooks Stevens | Hardware Directory (3896870683) | board | active | 17 | 2024-07-08 | 2026-05-15 | Michael Hopkins | hardware asset list | dead |
| Brooks Stevens | Project Alpha (6674363983) | board | active | 12 | 2024-05-20 | 2024-05-20 | Jesse Weidner | monday sample board | dead |
| Brooks Stevens | Project Beta (6674364034) | board | active | 12 | 2024-05-20 | 2024-05-20 | Jesse Weidner | monday sample board | dead |
| Brooks Stevens | Work calendar (6674356951) | board | active | 8 | 2024-05-20 | 2024-05-20 | Jesse Weidner | work calendar | dead |
| Brooks Stevens | Latest 2 Week Sprint Planning Kanban (2831133707) | board | active | 51 | 2024-03-05 | 2026-05-15 | Michael Hopkins | sprint task board | dead |
| Brooks Stevens | Subitems of Latest 2 Week Sprint Planning Kanban (2831133778) | subitems | active | 32 | 2024-03-05 | 2026-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Brooks Stevens | Bronco Part Numbers (5390554481) | board | active | 7 | 2023-10-25 | 2026-05-15 | Michael Hopkins, Ryan.Hahn | part number register | dead |
| Brooks Stevens | 2023 Cars and Coffee Action Plan (5092019473) | board | active | 26 | 2023-09-01 | 2026-05-15 | Michael Hopkins, Ryan.Hahn | event action plan | dead |
| Brooks Stevens | Subitems of 2023 Cars and Coffee Action Plan (5092019633) | subitems | active | 2 | 2023-09-01 | 2026-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Brooks Stevens | Allenton Knife (1155309009) | board | active | 79 | 2023-02-24 | 2023-03-04 | Jesse Weidner | internal project task plan | dead |
| Brooks Stevens | BSI Resources (964951884) | board | active | 24 | 2022-11-17 | 2026-05-15 | Jesse Weidner | resource plan | dead |
| Brooks Stevens | Cars and Coffee Action Plan (3073431720) | board | active | 26 | 2022-08-23 | 2026-05-15 | Michael Hopkins, Ryan.Hahn | event action plan | dead |
| Brooks Stevens | Subitems of Cars and Coffee Action Plan (3073431840) | subitems | active | 12 | 2022-08-23 | 2026-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Brooks Stevens | Subitems of Project Alpha (6674364296) | subitems | active | 1 | 2022-07-31 | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Brooks Stevens | 2 Week Sprint Planning (2535732918) | board | active | 72 | 2022-07-05 | 2026-05-15 | Michael Hopkins, Ryan.Hahn | sprint task board | dead |
| Brooks Stevens | BSI Resource Planning (2850371251) | board | active | 27 | 2022-06-23 | 2026-05-15 | Jesse Weidner | resource plan | dead |
| Brooks Stevens | Agile - Roadmap (2836452295) | board | active | 9 | 2022-06-21 | 2022-06-21 | Jesse Weidner | roadmap list | dead |
| Brooks Stevens | Agile - Roadmap 2021 (2836407931) | board | active | 7 | 2022-06-21 | 2022-06-21 | Jesse Weidner | roadmap list | dead |
| Brooks Stevens | Agile - Sprint Planning (2836408121) | board | active | 6 | 2022-06-21 | 2022-06-21 | Jesse Weidner | two-week sprint task board | dead |
| Brooks Stevens | Agile - Sprint Planning (2836452369) | board | active | 6 | 2022-06-21 | 2022-06-21 | Jesse Weidner | two-week sprint task board | dead |
| Brooks Stevens | Backend Board (2836427585) | board | active | 6 | 2022-06-21 | 2022-06-21 | Jesse Weidner | monday sample board | dead |
| Brooks Stevens | Backlog (2836465273) | board | active | 4 | 2022-06-21 | 2022-06-21 | Jesse Weidner | backlog list | dead |
| Brooks Stevens | Business Plan (2836470322) | board | active | 6 | 2022-06-21 | 2022-06-21 | Jesse Weidner | business plan sample | dead |
| Brooks Stevens | Buyer Persona Planning Board (2836512884) | board | active | 9 | 2022-06-21 | 2022-06-21 | Jesse Weidner | buyer persona sample | dead |
| Brooks Stevens | Committed Plan (2836465346) | board | active | 3 | 2022-06-21 | 2022-06-21 | Jesse Weidner | committed plan list | dead |
| Brooks Stevens | Duplicate of 2 Week Sprint Planning Kanban (2836350219) | board | active | 41 | 2022-06-21 | 2026-05-15 | Michael Hopkins | sprint task board | dead |
| Brooks Stevens | Epics (2836421178) | board | active | 5 | 2022-06-21 | 2023-09-22 | Jesse Weidner | agile sample | dead |
| Brooks Stevens | Hybrid - Project Mix (2836409425) | board | active | 17 | 2022-06-21 | 2023-05-16 | Jesse Weidner | monday sample board | dead |
| Brooks Stevens | Lean - Project Smooth (2836409709) | board | active | 12 | 2022-06-21 | 2022-06-21 | Jesse Weidner | monday sample board | dead |
| Brooks Stevens | New Board (2836427625) | board | active | 5 | 2022-06-21 | 2022-06-21 | Jesse Weidner | unnamed starter board | dead |
| Brooks Stevens | Onboarding Plan (2836427480) | board | active | 6 | 2022-06-21 | 2022-06-21 | Jesse Weidner | onboarding checklist | dead |
| Brooks Stevens | Organization Chart (2836488594) | board | active | 8 | 2022-06-21 | 2026-05-15 | Jesse Weidner | org chart sample | dead |
| Brooks Stevens | Priority Matrix (2836495519) | board | active | 6 | 2022-06-21 | 2026-05-15 | Jesse Weidner | priority matrix sample | dead |
| Brooks Stevens | Project Alpha (2836432678) | board | active | 12 | 2022-06-21 | 2022-06-21 | Jesse Weidner | monday sample board | dead |
| Brooks Stevens | Project Beta (2836432749) | board | active | 12 | 2022-06-21 | 2022-06-21 | Jesse Weidner | monday sample board | dead |
| Brooks Stevens | Project Proposal (2836473573) | board | active | 14 | 2022-06-21 | 2022-06-21 | Jesse Weidner | project proposal sample | dead |
| Brooks Stevens | Project Timeline (2836484438) | board | active | 10 | 2022-06-21 | 2026-05-15 | Jesse Weidner | project timeline sample | dead |
| Brooks Stevens | Project Workflow (2836456577) | board | active | 8 | 2022-06-21 | 2026-05-15 | Jesse Weidner | product development workflow list | dead |
| Brooks Stevens | RACI Chart (2836507995) | board | active | 7 | 2022-06-21 | 2026-05-15 | Jesse Weidner | RACI sample | dead |
| Brooks Stevens | Sophie's Use Case - Sprint Planning (2836448265) | board | active | 6 | 2022-06-21 | 2022-06-21 | Jesse Weidner | sprint task board | dead |
| Brooks Stevens | Sprints (2836421297) | board | active | 11 | 2022-06-21 | 2022-06-21 | Jesse Weidner | sprint task board | dead |
| Brooks Stevens | Stories (2836421231) | board | active | 5 | 2022-06-21 | 2022-06-21 | Jesse Weidner | agile sample | dead |
| Brooks Stevens | Subitems of Duplicate of 2 Week Sprint Planning Kanban (2836350366) | subitems | active | 6 | 2022-06-21 | 2026-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Brooks Stevens | Subitems of Hybrid - Project Mix (2836410189) | subitems | active | 15 | 2022-06-21 | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Brooks Stevens | Subitems of Lean - Project Smooth (2836410403) | subitems | active | 1 | 2022-06-21 | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Brooks Stevens | Subitems of New Board (2836427696) | subitems | active | 1 | 2022-06-21 | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Brooks Stevens | Subitems of Project Alpha (2836432858) | subitems | active | 1 | 2022-06-21 | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Brooks Stevens | Subitems of Project Beta (2836432943) | subitems | active | 1 | 2022-06-21 | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Brooks Stevens | Subitems of Tucker Support Budget/Resource Plan (2685314751) | subitems | active | 2 | 2022-06-21 | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Brooks Stevens | Tucker Support Budget/Resource Plan (2685115997) | board | active | 42 | 2022-06-21 | 2026-05-15 | Jesse Weidner | resource plan | dead |
| Brooks Stevens | WBS Project Template (2836409061) | board | active | 43 | 2022-06-21 | 2022-06-21 | Jesse Weidner | project template | dead |
| Brooks Stevens | Waterfall - Portfolio Management (2836408765) | board | active | 7 | 2022-06-21 | 2022-06-21 | Jesse Weidner | portfolio list | dead |
| Brooks Stevens | Waterfall - Projects Approval (2836408415) | board | active | 10 | 2022-06-21 | 2022-06-21 | Jesse Weidner | project approval list | dead |
| Brooks Stevens | Work Breakdown Structure (2836498642) | board | active | 12 | 2022-06-21 | 2026-05-15 | Jesse Weidner | work breakdown sample | dead |
| Brooks Stevens | Work calendar (2836399212) | board | active | 8 | 2022-06-21 | 2022-06-21 | Jesse Weidner | work calendar | dead |
| Brooks Stevens | Vacations Board (1155349538) | board | active | 14 | 2022-06-01 | 2026-05-15 | Jesse Weidner | time-off calendar | dead |
| Brooks Stevens | Portfolio Management (2685048417) | board | active | 7 | 2022-05-17 | 2022-05-17 | Jesse Weidner | portfolio list | dead |
| Brooks Stevens | Project Board (2685048445) | board | active | 12 | 2022-05-17 | 2022-05-17 | Jesse Weidner | internal project task plan | dead |
| Brooks Stevens | Project Requests & Approvals (2685048373) | board | active | 7 | 2022-05-17 | 2022-05-17 | Jesse Weidner | project approval list | dead |
| Brooks Stevens | Subitems of Project Beta (6674364489) | subitems | active | 1 | 2022-05-11 | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Brooks Stevens | Menomonee Bike (2654674083) | board | active | 41 | 2022-05-10 | 2022-05-10 | Michael Hopkins, Ryan.Hahn | internal project task plan | dead |
| Brooks Stevens | Subitems of Menomonee Bike (2654674172) | subitems | active | 10 | 2022-05-10 | 2026-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Brooks Stevens | Microlimux RSU Planning (2649938929) | board | active | 16 | 2022-05-09 | 2026-05-15 | Jesse Weidner | internal project task plan | dead |
| Brooks Stevens | Subitems of Internal Projects Risk Register (2512157685) | subitems | active | 15 | 2022-04-21 | 2026-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Brooks Stevens | Internal Projects Risk Register (2512134737) | board | active | 4 | 2022-04-08 | 2022-04-08 | Michael Hopkins, Ryan.Hahn | risk register | dead |
| Brooks Stevens | Risk Register (2473570887) | board | active | 5 | 2022-03-30 | 2026-05-15 | Michael Hopkins | risk register | dead |
| Brooks Stevens | ITW - Fence Post Fastening (2419798154) | board | archived | 21 | 2022-03-17 | 2022-05-09 | Michael Hopkins, Ryan.Hahn | internal project task plan | dead (archived) |
| Brooks Stevens | Timesheet (2419795619) | board | active | 10 | 2022-03-15 | 2026-05-15 | Jesse Weidner | timesheet | dead |
| Brooks Stevens | Project Planning (944982270) | board | active | 4 | 2022-02-25 | 2026-05-15 | Michael Hopkins, Ryan.Hahn | internal project task plan | dead |
| Brooks Stevens | Marketing - ReBranding, Content (2249321597) | board | active | 21 | 2022-02-19 | 2026-05-15 | Michael Hopkins | marketing task list | dead |
| Brooks Stevens | IT Requests (2303942971) | board | active | 3 | 2022-02-16 | 2026-05-15 | Jesse Weidner | IT request queue | dead |
| Brooks Stevens | Subitems of Marketing - ReBranding, Content (2282785057) | subitems | active | 28 | 2022-02-11 | 2026-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Brooks Stevens | Subitems of Allenton Knife (1155309099) | subitems | active | 30 | 2021-12-20 | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Brooks Stevens | BSI Project Template 2 (1890711930) | board | active | 46 | 2021-11-10 | 2021-11-10 | Deleted member | project template | dead |
| Brooks Stevens | Subitems of BSI Project Template 2 (1890711997) | subitems | active | 14 | 2021-11-10 | 2026-05-15 | Deleted member | subitem rows of the named parent board | dead |
| Brooks Stevens | BSI Project Template 1 (1875070658) | board | active | 52 | 2021-11-05 | 2021-11-29 | Deleted member | project template | dead |
| Brooks Stevens | Subitems of BSI Project Template 1 (1875070767) | subitems | active | 3 | 2021-11-05 | 2026-05-15 | Deleted member | subitem rows of the named parent board | dead |
| Brooks Stevens | Design Weekly Tasks (1830202963) | board | active | 6 | 2021-10-25 | 2026-05-15 | Deleted member | weekly task list | dead |
| Brooks Stevens | Single Project (1830768372) | board | archived | 7 | 2021-10-24 | 2021-10-25 | Deleted member | internal project task plan | dead (archived) |
| Brooks Stevens | Subitems of Single Project (1830768409) | subitems | archived | 2 | 2021-10-24 | 2023-05-15 | Deleted member | subitem rows of the named parent board | dead (archived) |
| Brooks Stevens | Daily team tasks (1155309062) | board | active | 6 | 2021-03-23 | 2026-05-15 | Jesse Weidner | team task sample | dead |
| Brooks Stevens | monday.com Basic Training board (1155309075) | board | active | 30 | 2021-03-23 | 2026-05-15 | Jesse Weidner | monday training sample | dead |
| Brooks Stevens | BSI - Internal Project - Risk Register (2512145590) | board | deleted | 5 | cannot be established | 2022-04-05 | Michael Hopkins | risk register | deleted |
| Brooks Stevens | Brooks Internal Queue (2290892150) | board | deleted | 7 | cannot be established | 2025-04-24 | Michael Hopkins, Ryan.Hahn | internal project task plan | deleted |
| Brooks Stevens | Budget Planning (2684977739) | board | active | 0 | no items | 2026-05-15 | Jesse Weidner | budget plan | empty |
| Brooks Stevens | Build Vibe app (18436658474) | object | active | 0 | no items | 2026-10-22 | Ryan.Hahn | monday app object, no items | empty |
| Brooks Stevens | Business Plan Doc (2836470285) | doc | active | 1 | not applicable (doc) | 2022-06-21 | Jesse Weidner | monday doc page | doc, not classified |
| Brooks Stevens | Buyer Persona Document (2836512993) | doc | active | 1 | not applicable (doc) | 2022-06-21 | Jesse Weidner | monday doc page | doc, not classified |
| Brooks Stevens | Campbell Space (2033201312) | board | deleted | 21 | cannot be established | 2024-07-08 | Michael Hopkins | internal project task plan | deleted |
| Brooks Stevens | Duplicate of 2 Week Sprint Planning Kanban (2836348726) | board | deleted | 0 | cannot be established | 2022-06-21 | Jesse Weidner | sprint task board | deleted |
| Brooks Stevens | Employee Departure Checklist (4614161981) | doc | active | 1 | not applicable (doc) | 2026-05-15 | Michael Hopkins, Ryan.Hahn | monday doc page | doc, not classified |
| Brooks Stevens | IT Resources (3896832301) | board | deleted | 5 | cannot be established | 2023-01-30 | Jesse Weidner | resource plan | deleted |
| Brooks Stevens | Leads (2213592525) | board | deleted | 7 | cannot be established | 2022-02-07 | Deleted member | CRM lead list | deleted |
| Brooks Stevens | New Hire Loadout (4614070912) | doc | active | 1 | not applicable (doc) | 2026-05-15 | Michael Hopkins, Ryan.Hahn | monday doc page | doc, not classified |
| Brooks Stevens | Project Proposal Doc (2836473635) | doc | active | 1 | not applicable (doc) | 2022-06-21 | Jesse Weidner | monday doc page | doc, not classified |
| Brooks Stevens | README (2836465418) | doc | active | 1 | not applicable (doc) | 2022-06-21 | Jesse Weidner | monday doc page | doc, not classified |
| Brooks Stevens | Single Project (1830932949) | board | deleted | 7 | cannot be established | 2021-10-25 | Deleted member | internal project task plan | deleted |
| Brooks Stevens | Subitems of 2 Week Sprint Planning (2535733151) | subitems | active | 0 | no items | 2026-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | empty |
| Brooks Stevens | Subitems of Bronco Part Numbers (5390554827) | subitems | active | 0 | no items | 2026-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | empty |
| Brooks Stevens | Subitems of Budget Planning (2684977868) | subitems | active | 0 | no items | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Brooks Stevens | Subitems of Campbell Space (2033212496) | subitems | deleted | 77 | cannot be established | 2024-07-08 | Michael Hopkins | subitem rows of the named parent board | deleted |
| Brooks Stevens | Subitems of Duplicate of 2 Week Sprint Planning Kanban (2836348859) | subitems | deleted | 0 | cannot be established | 2022-06-21 | Jesse Weidner | subitem rows of the named parent board | deleted |
| Brooks Stevens | Subitems of ITW - Fence Post Fastening (2419798254) | subitems | archived | 0 | no items | 2023-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | empty |
| Brooks Stevens | Subitems of Microlimux RSU Planning (2649939029) | subitems | active | 0 | no items | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Brooks Stevens | Subitems of Project Planning (1830487715) | subitems | active | 0 | no items | 2026-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | empty |
| Brooks Stevens | Subitems of Project Workflow (2836456645) | subitems | active | 0 | no items | 2026-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Brooks Stevens | Subitems of Single Project (1830933012) | subitems | deleted | 2 | cannot be established | 2023-05-15 | Deleted member | subitem rows of the named parent board | deleted |
| Brooks Stevens | Turn14 (8878616404) | board | deleted | 5 | cannot be established | 2025-04-07 | Michael Hopkins | internal project task plan | deleted |
| Brooks Stevens | Work calendar (2303938729) | board | deleted | 8 | cannot be established | 2025-04-24 | Jesse Weidner | work calendar | deleted |
| Bus Dev - CRM | Deals (2239305490) | board | active | 256 | 2026-05-13 | 2025-07-15 | Michael Hopkins, Ryan.Hahn | CRM deal list | dead |
| Bus Dev - CRM | Contacts (2239305557) | board | active | 168 | 2025-07-20 | 2025-07-21 | Michael Hopkins | CRM contact list | dead |
| Bus Dev - CRM | Accounts (2239305612) | board | active | 141 | 2025-07-14 | 2025-05-19 | Michael Hopkins | CRM account list | dead |
| Bus Dev - CRM | Email List (9010073743) | board | active | 1891 | 2025-04-24 | 2025-05-20 | Michael Hopkins | marketing email list | dead |
| Bus Dev - CRM | Activities (2239305700) | board | active | 38 | 2024-07-07 | 2025-05-20 | Michael Hopkins | CRM activity log | dead |
| Bus Dev - CRM | Leads (2239305662) | board | active | 34 | 2023-02-27 | 2025-05-19 | Michael Hopkins | CRM lead list | dead |
| Bus Dev - CRM | Subitems of Leads (3913191530) | subitems | active | 0 | 2023-01-31 | 2025-05-19 | Michael Hopkins | subitem rows of the named parent board | dead |
| Bus Dev - CRM | Subitems of Contacts (3668482538) | subitems | active | 0 | 2022-12-13 | 2025-07-21 | Michael Hopkins | subitem rows of the named parent board | dead |
| Bus Dev - CRM | Subitems of Activities (3092816051) | subitems | active | 0 | 2022-08-14 | 2025-05-20 | Michael Hopkins | subitem rows of the named parent board | dead |
| Bus Dev - CRM | Quote Generation List (2303731861) | doc | deleted | 1 | cannot be established | 2025-05-19 | Jesse Weidner | monday doc page | deleted |
| Bus Dev - CRM | Subitems of Deals (2239305798) | subitems | active | 0 | no items | 2025-05-19 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | empty |
| Craft Crate | Craft Crate Project (18413685288) | board | active | 26 | 2026-07-02 | 2026-05-21 | Justin Gasal | client project task plan | dead |
| Craft Crate | Subitems of Craft Crate Project (18413685380) | subitems | active | 0 | no items | 2026-05-21 | Justin Gasal | subitem rows of the named parent board | empty |
| CRM | Accounts (18379886387) | board | active | 3 | 2026-11-19 | 2026-10-13 | Michael Hopkins | CRM account list | LIVE |
| CRM | Contacts (18379886390) | board | active | 20 | 2026-11-19 | 2026-05-28 | Michael Hopkins | CRM contact list | LIVE |
| CRM | MKE Design Center (18393141007) | board | active | 1 | 2026-01-05 | 2025-12-24 | Michael Hopkins | CRM single item | dead |
| CRM | Activities (18379886385) | board | active | 0 | no items | 2025-11-14 | Michael Hopkins | CRM activity log | empty |
| CRM | Client Projects (18379886383) | board | active | 0 | no items | 2025-11-14 | Michael Hopkins | CRM client project list | empty |
| CRM | Deals (18379886382) | board | active | 0 | no items | 2026-05-11 | Michael Hopkins | CRM deal list | empty |
| CRM | Leads (18379886380) | board | active | 0 | no items | 2025-11-14 | Michael Hopkins | CRM lead list | empty |
| CRM | Products & Services (18379886379) | board | active | 0 | no items | 2025-11-14 | Michael Hopkins | CRM product list | empty |
| CRM | Quotes & Invoices (18379886381) | board | active | 0 | no items | 2025-11-14 | Michael Hopkins | CRM quote list | empty |
| CRM | Subitems of Client Projects (18379886408) | subitems | active | 0 | no items | 2025-11-14 | Michael Hopkins | subitem rows of the named parent board | empty |
| CRM | Subitems of Contacts (18379886397) | subitems | active | 0 | no items | 2026-05-28 | Michael Hopkins | subitem rows of the named parent board | empty |
| CRM | Subitems of Deals (18379886403) | subitems | active | 0 | no items | 2026-05-11 | Michael Hopkins | subitem rows of the named parent board | empty |
| Design Intelligence | Design Intelligence Platform - 90 Day Launch (18413795322) | board | active | 47 | 2026-05-19 | 2026-05-18 | Michael Hopkins | internal project task plan | dead |
| FNA | FNA electric pressure washer (2140012943) | board | active | 3 | 2022-01-11 | 2022-01-12 | Ryan.Hahn | client project task plan | dead |
| FNA | Subitems of FNA electric pressure washer (2140013074) | subitems | active | 2 | 2022-01-11 | 2023-05-15 | Ryan.Hahn | subitem rows of the named parent board | dead |
| FNA | DPE Development (1595343733) | board | archived | 12 | 2021-08-19 | 2022-01-12 | Michael Hopkins | client project task plan | dead (archived) |
| FNA | Project High Level Plan (978295543) | board | archived | 14 | 2021-02-13 | 2022-01-12 | Michael Hopkins | client project task plan | dead (archived) |
| FNA - SFP Design Discovery Project | Team Tasks (978290996) | board | deleted | 5 | cannot be established | 2021-04-20 | Michael Hopkins | team task sample | deleted |
| GE CT Installation Cart | Single Project (2358987151) | board | active | 7 | 2022-02-28 | 2022-03-01 | Brian Hubbard | client project task plan | dead |
| GE CT Installation Cart | Subitems of Single Project (2358987284) | subitems | active | 30 | 2022-02-28 | 2023-05-15 | Brian Hubbard | subitem rows of the named parent board | dead |
| GE Healthcare | Next Gen CT Installation Cart (2162751857) | board | active | 9 | 2022-01-16 | 2022-01-16 | Michael Hopkins | client project task plan | dead |
| GE Healthcare | Subitems of Next Gen CT Installation Cart (2162752029) | subitems | active | 0 | no items | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | empty |
| Grote | Grote Ideation Workshop (2910753750) | board | active | 5 | 2022-07-06 | 2022-07-07 | Jesse Weidner | ideation workshop list | dead |
| Grote | Subitems of Grote Ideation Workshop (2910753868) | subitems | active | 3 | 2022-07-06 | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Highline Aftermarket | Program High level (1614372489) | board | active | 7 | 2021-08-26 | 2021-08-26 | Jesse Weidner | client project task plan | dead |
| Highline Aftermarket | Project board (1614372543) | board | active | 25 | 2021-08-26 | 2021-08-26 | Jesse Weidner | client project task plan | dead |
| Highline Aftermarket | Projects approval process (1614372441) | board | active | 7 | 2021-08-26 | 2021-08-26 | Jesse Weidner | project approval list | dead |
| Highline Aftermarket | Work Packages (968402644) | board | active | 5 | 2021-04-30 | 2021-04-30 | Michael Hopkins | work package list | dead |
| Highline Aftermarket | Subitems of Work Packages (968402710) | subitems | active | 14 | 2021-01-13 | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Highline Aftermarket | Order Form (968392183) | board | archived | 3 | 2021-01-12 | 2021-04-20 | Jesse Weidner | order form | dead (archived) |
| Highline Aftermarket | Daily team tasks (968402669) | board | deleted | 6 | cannot be established | 2021-02-19 | Jesse Weidner | team task sample | deleted |
| Highline Aftermarket | monday.com Basic Training board (968402687) | board | deleted | 30 | cannot be established | 2021-04-20 | Jesse Weidner | monday training sample | deleted |
| LeMans Corp | LeMans - Phase 0: PLAN (18412772819) | board | active | 36 | 2026-09-01 | 2026-08-24 | Michael Hopkins | client project task plan | dead |
| LeMans Corp | MCP getting started (18412772013) | doc | active | 1 | not applicable (doc) | 2026-05-12 | Michael Hopkins | monday doc page | doc, not classified |
| LeMans Corp | Phase 0 - Program Brief & Deliverable Tracker (18412773972) | doc | active | 1 | not applicable (doc) | 2026-05-12 | Michael Hopkins | monday doc page | doc, not classified |
| Livewire | Scoot SUV Concept Mockup - Project Plan (18422245965) | board | active | 30 | 2026-07-15 | 2026-07-15 | Michael Hopkins | client project task plan | dead |
| Mach Built | Other Vehicle and Accessories (3662043905) | board | active | 53 | 2023-01-16 | 2023-03-06 | Michael Hopkins | client project task plan | dead |
| Mach Built | Subitems of Other Vehicle and Accessories (3662044299) | subitems | active | 35 | 2022-12-12 | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Mach Built | JK Tail Light GTM (2854195576) | board | active | 33 | 2022-10-09 | 2022-10-06 | Michael Hopkins | client project task plan | dead |
| Mach Built | Subitems of JK Tail Light GTM (2854196043) | subitems | active | 88 | 2022-10-09 | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Mach Built | Trailer (2722682419) | board | active | 27 | 2022-05-24 | 2022-05-25 | Brian Hubbard | client project task plan | dead |
| Mach Built | JK Taillight GTM (2854170289) | board | deleted | 15 | cannot be established | 2022-06-28 | Jesse Weidner | client project task plan | deleted |
| Mach Built | Subitems of JK Taillight GTM (2854170341) | subitems | deleted | 0 | cannot be established | 2022-06-28 | Jesse Weidner | subitem rows of the named parent board | deleted |
| Mach Built | Subitems of Trailer (2722709111) | subitems | active | 0 | no items | 2022-05-25 | Brian Hubbard | subitem rows of the named parent board | empty |
| Main workspace | 2026 Agile - Sprint Planning (18394182651) | board | active | 269 | 2026-12-07 | 2026-12-07 | Justin Gasal, Ryan.Hahn | two-week sprint task board | LIVE |
| Main workspace | Subitems of 2026 Agile - Sprint Planning (18394182666) | subitems | active | 838 | 2026-12-07 | 2026-12-07 | Justin Gasal, Ryan.Hahn | subitem rows of the named parent board | LIVE |
| Main workspace | Contacts (2209329630) | board | active | 30 | 2026-10-24 | 2026-10-26 | Jesse Weidner | CRM contact list | stale |
| Main workspace | Vault Program: 15-Month Delivery (Oct 2026 to Dec 2027) (18433180851) | board | active | 219 | 2026-10-09 | 2026-10-09 | Michael Hopkins | program delivery plan | stale |
| Main workspace | Vault Aftermarket - Capital Plan (18429844969) | board | active | 39 | 2026-10-03 | 2026-09-05 | Michael Hopkins | capital plan | stale |
| Main workspace | Vault AI Operating Layer (18433312677) | board | active | 13 | 2026-09-29 | 2026-09-29 | Michael Hopkins | AI operating layer build list | stale |
| Main workspace | Vault Org Build: Hiring Pipeline (18433312597) | board | active | 18 | 2026-09-29 | 2026-09-29 | Michael Hopkins | hiring pipeline | stale |
| Main workspace | Vault Program: RAID Log (18433180857) | board | active | 57 | 2026-09-29 | 2026-09-29 | Michael Hopkins | risk and issue log | stale |
| Main workspace | 26-Week Growth Plan - H2 2026 (18415922319) | board | active | 50 | 2026-06-04 | 2026-06-04 | Michael Hopkins | growth scorecard items | dead |
| Main workspace | Subitems of 2025 Agile - Sprint Planning (8501498573) | subitems | active | 433 | 2026-01-19 | 2025-10-02 | Justin Gasal, Ryan.Hahn | subitem rows of the named parent board | dead |
| Main workspace | 2025 Agile - Sprint Planning (8501297942) | board | active | 188 | 2025-12-09 | 2025-12-09 | Justin Gasal, Ryan.Hahn | two-week sprint task board | dead |
| Main workspace | 2025 Projects (8939965830) | board | active | 8 | 2025-04-30 | 2025-04-15 | Grayson Kief | internal project task plan | dead |
| Main workspace | 2025 Agile - Roadmap (8501297970) | board | active | 19 | 2025-04-28 | 2025-03-04 | Justin Gasal, Ryan.Hahn | roadmap list | dead |
| Main workspace | Subitems of 2025 Agile - Roadmap (8501644596) | subitems | active | 2 | 2025-03-18 | 2025-03-03 | Justin Gasal, Ryan.Hahn | subitem rows of the named parent board | dead |
| Main workspace | Activities (2209329817) | board | active | 14 | 2024-03-17 | 2026-12-02 | Jesse Weidner | CRM activity log | dead |
| Main workspace | Product Road Map (4508687078) | board | active | 5 | 2023-05-20 | 2024-04-30 | Michael Hopkins | internal project task plan | dead |
| Main workspace | Industrial Design Tasks (3784373363) | board | active | 8 | 2023-03-08 | 2024-04-30 | Ryan.Hahn | task list | dead |
| Main workspace | Shop/Office Tasks (4007122860) | board | active | 7 | 2023-02-16 | 2024-04-30 | Ryan.Hahn | task list | dead |
| Main workspace | Accounts (2209329668) | board | active | 3 | 2022-01-26 | 2024-04-30 | Jesse Weidner | CRM account list | dead |
| Main workspace | Deals (2209329591) | board | active | 5 | 2022-01-26 | 2026-12-02 | Jesse Weidner | CRM deal list | dead |
| Main workspace | Leads (2209329733) | board | active | 2 | 2022-01-26 | 2026-12-02 | Jesse Weidner | CRM lead list | dead |
| Main workspace | Subitems of Deals (2209330023) | subitems | active | 4 | 2022-01-25 | 2024-04-30 | Jesse Weidner | subitem rows of the named parent board | dead |
| Main workspace | Program High level (1822991017) | board | active | 7 | 2021-10-21 | 2024-04-30 | Jesse Weidner | internal project task plan | dead |
| Main workspace | Projects approval process (1822990972) | board | active | 7 | 2021-10-21 | 2024-04-30 | Jesse Weidner | project approval list | dead |
| Main workspace | Test board (1822991066) | board | active | 25 | 2021-10-21 | 2024-04-30 | Jesse Weidner | test board | dead |
| Main workspace | Program Risk Register (1275570666) | board | active | 28 | 2021-05-06 | 2024-04-30 | Brian Hubbard | risk register | dead |
| Main workspace | Vacations Board (965003171) | board | active | 6 | 2021-01-25 | 2026-12-07 | Jesse Weidner | time-off calendar | dead |
| Main workspace | FNA (944821843) | board | active | 15 | 2021-01-18 | 2024-10-14 | Jesse Weidner | internal project task plan | dead |
| Main workspace | Subitems of FNA (947555815) | subitems | active | 56 | 2021-01-18 | 2024-04-30 | Jesse Weidner | subitem rows of the named parent board | dead |
| Main workspace | Work calendar (964998020) | board | active | 13 | 2021-01-11 | 2024-04-30 | Jesse Weidner | work calendar | dead |
| Main workspace | Daily team tasks (967919787) | board | deleted | 6 | cannot be established | 2024-04-30 | Jesse Weidner | team task sample | deleted |
| Main workspace | LeMans Corp (18412770170) | board | deleted | 0 | cannot be established | 2026-05-26 | Michael Hopkins | internal project task plan | deleted |
| Main workspace | LeMans Corp (18412770191) | board | deleted | 1 | cannot be established | 2026-05-26 | Michael Hopkins | internal project task plan | deleted |
| Main workspace | Resource management (964999849) | board | deleted | 5 | cannot be established | 2024-04-30 | Jesse Weidner | resource plan | deleted |
| Main workspace | Single Project (4676441602) | board | deleted | 12 | cannot be established | 2024-04-30 | Scott Moeller | internal project task plan | deleted |
| Main workspace | Subitems of 2025 Projects (8940025560) | subitems | active | 0 | no items | 2025-04-15 | Grayson Kief | subitem rows of the named parent board | empty |
| Main workspace | Subitems of Single Project (4676441719) | subitems | deleted | 2 | cannot be established | 2024-04-30 | Scott Moeller | subitem rows of the named parent board | deleted |
| Main workspace | Team Tasks (944971039) | board | deleted | 5 | cannot be established | 2024-04-30 | Jesse Weidner | team task sample | deleted |
| Main workspace | monday.com Basic Training (944821879) | board | deleted | 30 | cannot be established | 2024-04-30 | Jesse Weidner | monday training sample | deleted |
| Main workspace | monday.com Basic Training board (967919799) | board | deleted | 30 | cannot be established | 2024-04-30 | Jesse Weidner | monday training sample | deleted |
| Masen | PROVISIONAL: KAES Assembly and Test (18442341959) | board | active | 7 | 2026-12-02 | 2026-12-02 | Michael Hopkins | client project task plan | LIVE |
| Masen | CAD Drafting Support - 13 Site Rollout (18413735998) | board | active | 42 | 2026-06-18 | 2026-05-18 | Michael Hopkins | client project task plan | dead |
| Masen | Build Sprint - Device Deployment Execution (18414372092) | board | active | 27 | 2026-06-15 | 2026-06-08 | Michael Hopkins | sprint task board | dead |
| Masen | Subitems of Build Sprint - Device Deployment Execution (18416899897) | subitems | active | 21 | 2026-06-15 | 2026-06-09 | Michael Hopkins | subitem rows of the named parent board | dead |
| Masen | Machine Uptime Research - Phase 0 Sprint (18412922456) | board | active | 28 | 2026-05-28 | 2026-05-18 | Michael Hopkins | sprint task board | dead |
| Masen | Subitems of Machine Uptime Research - Phase 0 Sprint (18412923795) | subitems | active | 10 | 2026-05-13 | 2026-05-12 | Michael Hopkins | subitem rows of the named parent board | dead |
| Masen | Research Log - Machine Uptime Phase 0 (18412923901) | doc | active | 1 | not applicable (doc) | 2026-05-18 | Michael Hopkins | monday doc page | doc, not classified |
| Masen | Vendor Scoring Rubric & Questionnaire (18412922687) | doc | active | 1 | not applicable (doc) | 2026-05-18 | Michael Hopkins | monday doc page | doc, not classified |
| Mechanical Industries | Committed Plan (6575481360) | board | active | 11 | 2024-06-03 | 2024-05-07 | Michael Hopkins | committed plan list | dead |
| Mechanical Industries | Backlog - INPUT (6575481263) | board | active | 14 | 2024-05-07 | 2024-05-07 | Michael Hopkins | backlog list | dead |
| Mechanical Industries | README (6575481250) | doc | active | 1 | not applicable (doc) | 2024-05-03 | Michael Hopkins | monday doc page | doc, not classified |
| Menet Aero | Explorer AV3/AV4 Remaining April 2024 (6436781706) | board | active | 38 | 2024-04-28 | 2024-04-18 | Michael Hopkins | client project task plan | dead |
| Menet Aero | Explorer Vehicles March 2024 (6251103117) | board | active | 31 | 2024-04-02 | 2024-03-22 | Michael Hopkins, Ryan.Hahn | client project task plan | dead |
| Menet Aero | EXP Part Numbers (4396892667) | board | active | 189 | 2024-03-17 | 2023-12-04 | Michael Hopkins, Justin Gasal | part number register | dead |
| Menet Aero | BACKPACK Part Numbers (6023524423) | board | active | 4 | 2024-02-06 | 2024-02-07 | Jesse Weidner | part number register | dead |
| Menet Aero | Subitems of BACKPACK Part Numbers (6023524586) | subitems | active | 12 | 2024-02-06 | 2024-02-07 | Jesse Weidner | subitem rows of the named parent board | dead |
| Menet Aero | Part Numbers (3921509011) | board | active | 182 | 2024-01-04 | 2023-10-31 | Brian Hubbard | part number register | dead |
| Menet Aero | Explorer Project Top Level Nov 2023 (5423825778) | board | active | 30 | 2023-12-25 | 2024-03-13 | Michael Hopkins, Ryan.Hahn | client project task plan | dead |
| Menet Aero | Build # 2 Part Numbers (5424039557) | board | active | 159 | 2023-12-11 | 2023-10-31 | Jesse Weidner | part number register | dead |
| Menet Aero | IND Project Top Level Latest (5423952171) | board | active | 15 | 2023-12-06 | 2023-12-05 | Michael Hopkins, Ryan.Hahn | client project task plan | dead |
| Menet Aero | IND Risk Management (5637415117) | board | active | 5 | 2023-12-05 | 2023-12-06 | Michael Hopkins | risk register | dead |
| Menet Aero | Independence Drone Tasks (4218046210) | board | active | 15 | 2023-12-05 | 2023-10-31 | Jesse Weidner | task list | dead |
| Menet Aero | Subitems of IND Project Top Level Latest (5423952238) | subitems | active | 6 | 2023-12-05 | 2023-10-31 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Menet Aero | EXP Part Changelog (5621366031) | board | active | 159 | 2023-12-03 | 2023-12-04 | Michael Hopkins, Justin Gasal | part change log | dead |
| Menet Aero | EXP Risk Register_Sept2023 (5077384068) | board | active | 10 | 2023-10-30 | 2023-10-31 | Michael Hopkins | risk register | dead |
| Menet Aero | Subitems of Build # 2 Part Numbers (5424039632) | subitems | active | 0 | 2023-10-30 | 2023-10-31 | Jesse Weidner | subitem rows of the named parent board | dead |
| Menet Aero | Subitems of Explorer AV3/AV4 Remaining April 2024 (6436781963) | subitems | active | 0 | 2023-10-30 | 2024-04-11 | Michael Hopkins | subitem rows of the named parent board | dead |
| Menet Aero | Subitems of Explorer Project Top Level Nov 2023 (5423826031) | subitems | active | 0 | 2023-10-30 | 2024-03-13 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Menet Aero | Subitems of Explorer Vehicles March 2024 (6251103258) | subitems | active | 0 | 2023-10-30 | 2024-03-13 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Menet Aero | EXP Risk Register (4396835438) | board | active | 22 | 2023-10-25 | 2023-10-31 | Michael Hopkins | risk register | dead |
| Menet Aero | Explorer Project Top Level Ver 3 (5075595145) | board | active | 31 | 2023-08-29 | 2023-10-31 | Michael Hopkins, Ryan.Hahn | client project task plan | dead |
| Menet Aero | Subitems of Explorer Project Top Level Ver 3 (5075595254) | subitems | active | 0 | 2023-08-29 | 2023-08-30 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Menet Aero | Explorer Project Top Level Ver 2 (4830122085) | board | active | 29 | 2023-08-09 | 2023-10-31 | Michael Hopkins, Ryan.Hahn | client project task plan | dead |
| Menet Aero | Subitems of Explorer Project Top Level Ver 2 (4830122265) | subitems | active | 0 | 2023-07-17 | 2023-07-18 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Menet Aero | Explorer Drone Top Level (4329121678) | board | active | 38 | 2023-06-13 | 2023-10-31 | Michael Hopkins, Ryan.Hahn | client project task plan | dead |
| Menet Aero | Explorer Drone Demo Timing (4483571709) | board | active | 29 | 2023-05-15 | 2023-10-31 | Jesse Weidner | client project task plan | dead |
| Menet Aero | Subitems of Explorer Drone Demo Timing (4483571780) | subitems | active | 0 | 2023-05-15 | 2023-05-16 | Jesse Weidner | subitem rows of the named parent board | dead |
| Menet Aero | Subitems of Explorer Drone Top Level (4329121788) | subitems | active | 0 | 2023-04-17 | 2023-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Menet Aero | Subitems of Independence Drone Tasks (4233132948) | subitems | active | 22 | 2023-04-17 | 2023-05-18 | Brian Hubbard | subitem rows of the named parent board | dead |
| Menet Aero | Risk Register (3921592536) | board | active | 32 | 2023-03-29 | 2023-10-31 | Brian Hubbard | risk register | dead |
| Menet Aero | Subitems of Risk Register (4233749748) | subitems | active | 8 | 2023-03-29 | 2023-05-18 | Brian Hubbard | subitem rows of the named parent board | dead |
| Menet Aero | Subitems of VHA - L Concept Aircraft Design (3746755320) | subitems | active | 8 | 2023-03-08 | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Menet Aero | Subitems of Part Numbers (4054887268) | subitems | active | 0 | 2023-02-26 | 2023-03-01 | Jesse Weidner | subitem rows of the named parent board | dead |
| Menet Aero | VHA - L Concept Aircraft Design (3746755170) | board | active | 13 | 2023-02-26 | 2023-10-31 | Michael Hopkins | client project task plan | dead |
| Menet Aero | EXP Drone Tasks (4396900039) | board | active | 0 | no items | 2023-10-31 | Jesse Weidner | task list | empty |
| Menet Aero | Explorer Drone Carrier Integration (4329348460) | board | active | 0 | no items | 2023-10-31 | Jesse Weidner | client project task plan | empty |
| Menet Aero | Explorer Drone Landing (4329345159) | board | active | 0 | no items | 2023-10-31 | Jesse Weidner | client project task plan | empty |
| Menet Aero | Explorer Drone Vehicle (4329341612) | board | active | 0 | no items | 2023-10-31 | Jesse Weidner | client project task plan | empty |
| Menet Aero | Explorer Project Top Level Ver 3 (5075593014) | board | deleted | 0 | cannot be established | 2023-08-30 | Jesse Weidner | client project task plan | deleted |
| Menet Aero | Subitems of EXP Drone Tasks (4396900071) | subitems | active | 0 | no items | 2023-05-18 | Jesse Weidner | subitem rows of the named parent board | empty |
| Menet Aero | Subitems of EXP Part Changelog (5621366959) | subitems | active | 0 | no items | 2023-12-04 | Michael Hopkins, Justin Gasal | subitem rows of the named parent board | empty |
| Menet Aero | Subitems of EXP Part Numbers (4396892898) | subitems | active | 0 | no items | 2023-10-31 | Michael Hopkins, Justin Gasal | subitem rows of the named parent board | empty |
| Menet Aero | Subitems of EXP Risk Register (4396835579) | subitems | active | 0 | no items | 2023-05-18 | Michael Hopkins | subitem rows of the named parent board | empty |
| Menet Aero | Subitems of EXP Risk Register_Sept2023 (5077384943) | subitems | active | 0 | no items | 2023-08-30 | Michael Hopkins | subitem rows of the named parent board | empty |
| Menet Aero | Subitems of Explorer Drone Carrier Integration (4329348535) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Menet Aero | Subitems of Explorer Drone Landing (4329345285) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Menet Aero | Subitems of Explorer Drone Vehicle (4329341869) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Menet Aero | Subitems of Explorer Project Top Level Ver 3 (5075593126) | subitems | deleted | 0 | cannot be established | 2023-08-30 | Jesse Weidner | subitem rows of the named parent board | deleted |
| MetalCraft | 6T FEA (967919767) | board | archived | 18 | 2021-03-18 | 2022-12-29 | Jesse Weidner | client project task plan | dead (archived) |
| MetalCraft | Subitems of 6T FEA (967919826) | subitems | archived | 20 | 2021-01-21 | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | dead (archived) |
| MicroLumix | COU/HCU - Elevator Units (3390526763) | board | active | 17 | 2022-11-02 | 2022-11-03 | Michael Hopkins, Ryan.Hahn | client project task plan | dead |
| MicroLumix | Subitems of COU/HCU - Elevator Units (3390527175) | subitems | active | 15 | 2022-11-02 | 2023-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| MicroLumix | COU/HCU Sprint (3399594139) | board | active | 34 | 2022-10-19 | 2022-10-19 | Michael Hopkins, Ryan.Hahn | sprint task board | dead |
| MicroLumix | Subitems of COU/HCU Sprint (3399594246) | subitems | active | 14 | 2022-10-18 | 2023-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| MicroLumix | Project Beta (3390526913) | board | deleted | 12 | cannot be established | 2022-10-18 | Jesse Weidner | monday sample board | deleted |
| MicroLumix | Subitems of Project Beta (3390527420) | subitems | deleted | 1 | cannot be established | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | deleted |
| MicroLumix - GermPass | June 2026 Workflow - Product Development (18416874184) | board | active | 9 | 2026-06-08 | 2026-06-08 | Michael Hopkins | product development workflow list | dead |
| MicroLumix - GermPass | Subitems of June 2026 Workflow - Product Development (18416874415) | subitems | active | 23 | 2026-06-08 | 2026-06-08 | Michael Hopkins | subitem rows of the named parent board | dead |
| MicroLumix - GermPass | Project Alpha (3377556678) | board | active | 9 | 2022-10-13 | 2022-10-14 | Michael Hopkins | monday sample board | dead |
| MicroLumix - GermPass | Project Beta (3377556714) | board | active | 12 | 2022-10-13 | 2022-10-14 | Michael Hopkins | monday sample board | dead |
| MicroLumix - GermPass | Subitems of Project Alpha (3377556770) | subitems | active | 1 | 2022-10-13 | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| MicroLumix - GermPass | Subitems of Project Beta (3377556832) | subitems | active | 1 | 2022-10-13 | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| ModTruss | Start from scratch (2788488674) | board | active | 21 | 2022-06-08 | 2022-06-09 | Brian Hubbard | blank starter board | dead |
| ModTruss | Subitems of Start from scratch (2788524755) | subitems | active | 6 | 2022-06-08 | 2022-06-09 | Brian Hubbard | subitem rows of the named parent board | dead |
| OMI | Tradeshow Vehicle Display (7933832405) | board | active | 15 | 2024-12-13 | 2024-11-26 | Michael Hopkins, Ryan.Hahn | client project task plan | dead |
| OMI | Subitems of Tradeshow Vehicle Display (7933832502) | subitems | active | 4 | 2024-11-25 | 2024-11-26 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Oshkosh Corporation | P-5907 Aftermarket Display Urethane Casting (1022731885) | board | active | 32 | 2021-02-04 | 2021-04-20 | Michael Hopkins | client project task plan | dead |
| Oshkosh Corporation | Subitems of P-5907 Aftermarket Display Urethane Casting (1022938915) | subitems | active | 5 | 2021-02-03 | 2021-02-19 | Michael Hopkins | subitem rows of the named parent board | dead |
| Peavey Electronics | Project Plan (6650280594) | board | active | 29 | 2024-05-15 | 2024-05-16 | Michael Hopkins | client project task plan | dead |
| Peavey Electronics | Subitems of Project Plan (6650280702) | subitems | active | 3 | 2024-05-15 | 2024-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Peavey Electronics | Getting Started (6650280585) | doc | active | 2 | not applicable (doc) | 2024-05-15 | Michael Hopkins | monday doc page | doc, not classified |
| Peavey Electronics | Project Overview (6650280587) | doc | active | 2 | not applicable (doc) | 2024-05-15 | Michael Hopkins | monday doc page | doc, not classified |
| Perch | QTM - Portable Lift - Digital Launch (7974773656) | board | active | 21 | 2024-12-09 | 2024-12-03 | Michael Hopkins | client project task plan | dead |
| Perch | QTM - Lift (7562019693) | board | active | 16 | 2024-10-02 | 2024-10-04 | Michael Hopkins | client project task plan | dead |
| Perch | Product #1 (6980082341) | board | active | 27 | 2024-08-19 | 2024-07-08 | Michael Hopkins | client project task plan | dead |
| Perch | Subitems of Product #1 (6980082623) | subitems | active | 3 | 2024-07-21 | 2024-07-08 | Michael Hopkins | subitem rows of the named parent board | dead |
| Perch | Product #1 (Long) (6984418403) | board | active | 26 | 2024-07-07 | 2024-07-08 | Michael Hopkins | client project task plan | dead |
| Perch | Project Plan (6980061422) | board | archived | 5 | 2023-04-23 | 2024-07-08 | Michael Hopkins | client project task plan | dead (archived) |
| Perch | Subitems of Project Plan (6980061644) | subitems | archived | 2 | 2023-04-23 | 2024-07-08 | Michael Hopkins | subitem rows of the named parent board | dead (archived) |
| Perch | Budget Burn (6984494707) | doc | active | 1 | not applicable (doc) | 2024-07-08 | Michael Hopkins | monday doc page | doc, not classified |
| Perch | Getting Started (6980061412) | doc | archived | 2 | not applicable (doc) | 2024-07-08 | Michael Hopkins | monday doc page | doc, not classified |
| Perch | Project Overview (6980061414) | doc | archived | 2 | not applicable (doc) | 2024-07-08 | Michael Hopkins | monday doc page | doc, not classified |
| Perch | Subitems of Product #1 (Long) (6984418661) | subitems | active | 0 | no items | 2024-07-08 | Michael Hopkins | subitem rows of the named parent board | empty |
| Personal To Do | JDK - Personal To Do (5065907112) | board | active | 242 | 2025-04-28 | 2024-09-21 | Jack Killian | personal to-do list | dead |
| Personal To Do | Subitems of JDK - Personal To Do (5065907155) | subitems | active | 21 | 2024-09-15 | 2023-10-27 | Jack Killian | subitem rows of the named parent board | dead |
| Personal To Do | JW Handoff Items (6989458376) | board | active | 29 | 2024-07-12 | 2024-07-09 | Michael Hopkins | employee handoff list | dead |
| Personal To Do | BWH - Personal To Do (1899361567) | board | active | 1 | 2022-03-07 | 2023-08-28 | Brian Hubbard | personal to-do list | dead |
| Personal To Do | RYAN HAHN Personal To Do (1899196648) | board | active | 15 | 2022-03-07 | 2023-08-28 | Ryan.Hahn | personal to-do list | dead |
| Personal To Do | Subitems of BWH - Personal To Do (1899361683) | subitems | active | 8 | 2022-02-28 | 2022-03-11 | Brian Hubbard | subitem rows of the named parent board | dead |
| Personal To Do | Concept Product development (1957575886) | board | archived | 29 | 2021-12-08 | 2025-02-17 | Ryan.Hahn | internal project task plan | dead (archived) |
| Personal To Do | Subitems of Concept Product development (1957636538) | subitems | archived | 21 | 2021-12-08 | 2025-02-17 | Ryan.Hahn | subitem rows of the named parent board | dead (archived) |
| Personal To Do | ABC Personal To Do (1899121405) | board | active | 5 | 2021-11-12 | 2023-08-28 | Michael Hopkins, Justin Gasal +1 | personal to-do list | dead |
| Personal To Do | Subitems of ABC Personal To Do (1899121544) | subitems | active | 8 | 2021-11-12 | 2021-11-12 | Michael Hopkins, Justin Gasal +1 | subitem rows of the named parent board | dead |
| Personal To Do | Gil Blomdahl Personal To Do (1899463818) | board | archived | 5 | 2021-11-11 | 2022-05-10 | Deleted member | personal to-do list | dead (archived) |
| Personal To Do | Subitems of Gil Blomdahl Personal To Do (1899463871) | subitems | archived | 8 | 2021-11-11 | 2022-05-10 | Deleted member | subitem rows of the named parent board | dead (archived) |
| Personal To Do | Jesse To Do (1899010334) | board | deleted | 5 | cannot be established | 2024-07-12 | Jesse Weidner | personal to-do list | deleted |
| Personal To Do | Subitems of Jesse To Do (1899022966) | subitems | deleted | 0 | cannot be established | 2024-07-12 | Jesse Weidner | subitem rows of the named parent board | deleted |
| Personal To Do | Subitems of RYAN HAHN Personal To Do (1899196701) | subitems | active | 0 | no items | 2022-02-14 | Ryan.Hahn | subitem rows of the named parent board | empty |
| PetBliss | MVP -> Project 1.0 (5517477088) | board | active | 8 | 2025-01-16 | 2024-12-20 | Michael Hopkins | client project task plan | dead |
| PetBliss | Subitems of MVP -> Project 1.0 (5517477296) | subitems | active | 5 | 2025-01-16 | 2024-12-20 | Michael Hopkins | subitem rows of the named parent board | dead |
| PetBliss | POC-->v1 to Market (5671616985) | board | active | 18 | 2023-12-11 | 2025-01-30 | Michael Hopkins | client project task plan | dead |
| PetBliss | Subitems of POC-->v1 to Market (5672043677) | subitems | active | 1 | 2023-12-11 | 2023-12-12 | Michael Hopkins | subitem rows of the named parent board | dead |
| PetBliss | Getting Started (5517477090) | doc | active | 2 | not applicable (doc) | 2023-11-15 | Michael Hopkins | monday doc page | doc, not classified |
| PetBliss | Project Overview (5517477094) | doc | active | 2 | not applicable (doc) | 2023-11-15 | Michael Hopkins | monday doc page | doc, not classified |
| Rhino AG | Project High Level Plan (1174095300) | board | active | 7 | 2022-03-31 | 2024-09-25 | Michael Hopkins | client project task plan | dead |
| Rhino AG | Subitems of Project High Level Plan (2327094884) | subitems | active | 16 | 2022-03-31 | 2022-03-31 | Michael Hopkins | subitem rows of the named parent board | dead |
| S&S | Engine CAD Layout (5234144476) | board | active | 16 | 2023-09-26 | 2023-09-27 | Jesse Weidner | client project task plan | dead |
| S&S | Subitems of Engine CAD Layout (5234144644) | subitems | active | 0 | 2023-09-26 | 2023-09-27 | Jesse Weidner | subitem rows of the named parent board | dead |
| Slate | Slate Auto - Accessories Project Plan (18413873129) | board | active | 142 | 2026-06-12 | 2026-06-10 | Michael Hopkins | client project task plan | dead |
| Slate | Getting Started (8259720134) | doc | deleted | 0 | cannot be established | 2026-05-19 | Michael Hopkins | monday doc page | deleted |
| Slate | Project Brief (8259720135) | doc | deleted | 0 | cannot be established | 2026-05-19 | Michael Hopkins | monday doc page | deleted |
| Slate | Project Plan (8259720133) | board | deleted | 0 | cannot be established | 2026-05-19 | Michael Hopkins | client project task plan | deleted |
| Slate | Subitems of Project Plan (8259720464) | subitems | deleted | 0 | cannot be established | 2026-05-19 | Michael Hopkins | subitem rows of the named parent board | deleted |
| Systems LLC | RIG Lock (6464582704) | board | active | 12 | 2024-04-15 | 2024-04-16 | Michael Hopkins | client project task plan | dead |
| Systems LLC | Subitems of RIG Lock (6464582912) | subitems | active | 2 | 2023-05-15 | 2024-04-16 | Michael Hopkins | subitem rows of the named parent board | dead |
| Systems LLC | Risk Register (6464593435) | board | active | 5 | 2022-01-27 | 2024-04-16 | Michael Hopkins | risk register | dead |
| Tucker Powersports | Kuryakyn Support (2837145650) | board | active | 16 | 2022-06-30 | 2022-06-28 | Michael Hopkins, Ryan.Hahn | client project task plan | dead |
| Tucker Powersports | Tucker RTS Support (2838094542) | board | active | 3 | 2022-06-30 | 2022-06-28 | Michael Hopkins, Ryan.Hahn | client project task plan | dead |
| Tucker Powersports | Golf Ideation (2868515837) | board | active | 23 | 2022-06-28 | 2022-06-28 | Jesse Weidner | ideation workshop list | dead |
| Tucker Powersports | Outdoor Adventure Ideation (2844023240) | board | active | 23 | 2022-06-28 | 2022-07-05 | Jesse Weidner | ideation workshop list | dead |
| Tucker Powersports | QuadBoss Ideation (2868531195) | board | active | 13 | 2022-06-28 | 2022-06-28 | Jesse Weidner | ideation workshop list | dead |
| Tucker Powersports | Subitems of Tucker RTS Support (2838094684) | subitems | active | 8 | 2022-06-28 | 2023-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | dead |
| Tucker Powersports | Subitems of Tucker e-Power Pilot (2838102126) | subitems | active | 3 | 2022-06-28 | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | dead |
| Tucker Powersports | Tucker Brand Category Workshop (2838099032) | board | active | 14 | 2022-06-28 | 2022-06-28 | Michael Hopkins, Ryan.Hahn | workshop list | dead |
| Tucker Powersports | Tucker e-Power Pilot (2838102091) | board | active | 7 | 2022-06-28 | 2022-06-28 | Michael Hopkins | client project task plan | dead |
| Tucker Powersports | E-Power Planning Dates (2401754345) | board | active | 5 | 2022-03-10 | 2022-06-21 | Jesse Weidner | client project task plan | dead |
| Tucker Powersports | E-Power Product Planning (2327880366) | board | active | 15 | 2022-02-22 | 2022-06-21 | Jesse Weidner | client project task plan | dead |
| Tucker Powersports | Risk Register (2327876172) | board | active | 5 | 2022-02-22 | 2022-06-21 | Jesse Weidner | risk register | dead |
| Tucker Powersports | Subitems of E-Power Product Planning (2327880571) | subitems | active | 6 | 2022-02-22 | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | dead |
| Tucker Powersports | Shop Space Transitioning (1902921498) | board | archived | 12 | 2022-02-01 | 2022-06-21 | Brian Hubbard | client project task plan | dead (archived) |
| Tucker Powersports | UTV Portals 2.0 Tasks (1882814989) | board | archived | 16 | 2021-11-29 | 2022-06-21 | Michael Hopkins | task list | dead (archived) |
| Tucker Powersports | Subitems of Shop Space Transitioning (1902921502) | subitems | archived | 29 | 2021-11-14 | 2023-05-15 | Brian Hubbard | subitem rows of the named parent board | dead (archived) |
| Tucker Powersports | Subitems of UTV Portals 2.0 Tasks (1900842577) | subitems | archived | 2 | 2021-11-11 | 2022-06-21 | Michael Hopkins | subitem rows of the named parent board | dead (archived) |
| Tucker Powersports | Core Accessories High Level (1625401930) | board | archived | 14 | 2021-10-21 | 2023-05-16 | Jesse Weidner | client project task plan | dead (archived) |
| Tucker Powersports | Polaris RZR PRO (1625387347) | board | archived | 112 | 2021-10-21 | 2023-05-16 | Jesse Weidner | client project task plan | dead (archived) |
| Tucker Powersports | Polaris RZR XP1000 (1614358525) | board | archived | 113 | 2021-10-21 | 2023-05-16 | Michael Hopkins, Justin Gasal | client project task plan | dead (archived) |
| Tucker Powersports | UTV Portals 2.0 (1605568569) | board | archived | 28 | 2021-10-21 | 2022-06-21 | Michael Hopkins | client project task plan | dead (archived) |
| Tucker Powersports | Subitems of Polaris RZR XP1000 (1614358642) | subitems | archived | 1 | 2021-10-20 | 2023-05-15 | Michael Hopkins, Justin Gasal | subitem rows of the named parent board | dead (archived) |
| Tucker Powersports | UTV Portals (1253159581) | board | archived | 32 | 2021-10-04 | 2022-06-21 | Michael Hopkins | client project task plan | dead (archived) |
| Tucker Powersports | Subitems of UTV Portals 2.0 (1605960589) | subitems | archived | 9 | 2021-08-28 | 2022-06-21 | Michael Hopkins | subitem rows of the named parent board | dead (archived) |
| Tucker Powersports | Project Alpha (1830897117) | board | deleted | 12 | cannot be established | 2022-06-21 | Deleted member | monday sample board | deleted |
| Tucker Powersports | Project Beta (1830897168) | board | deleted | 12 | cannot be established | 2022-06-21 | Deleted member | monday sample board | deleted |
| Tucker Powersports | Stakeholder Analysis (2327877831) | board | deleted | 5 | cannot be established | 2022-06-21 | Jesse Weidner | client project task plan | deleted |
| Tucker Powersports | Subitems of Core Accessories High Level (1625401954) | subitems | archived | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Tucker Powersports | Subitems of E-Power Planning Dates (2401754455) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Tucker Powersports | Subitems of Golf Ideation (2868515917) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Tucker Powersports | Subitems of Kuryakyn Support (2837145803) | subitems | active | 0 | no items | 2023-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | empty |
| Tucker Powersports | Subitems of Outdoor Adventure Ideation (2844023301) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Tucker Powersports | Subitems of Polaris RZR PRO (1625387374) | subitems | archived | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Tucker Powersports | Subitems of Project Alpha (1830897204) | subitems | deleted | 1 | cannot be established | 2023-05-15 | Deleted member | subitem rows of the named parent board | deleted |
| Tucker Powersports | Subitems of Project Beta (1830897218) | subitems | deleted | 1 | cannot be established | 2023-05-15 | Deleted member | subitem rows of the named parent board | deleted |
| Tucker Powersports | Subitems of QuadBoss Ideation (2868531251) | subitems | active | 0 | no items | 2023-05-15 | Jesse Weidner | subitem rows of the named parent board | empty |
| Tucker Powersports | Subitems of Tucker Brand Category Workshop (2838099155) | subitems | active | 0 | no items | 2023-05-15 | Michael Hopkins, Ryan.Hahn | subitem rows of the named parent board | empty |
| Tucker Powersports | Subitems of UTV Portals (1253159614) | subitems | archived | 0 | no items | 2023-05-15 | Michael Hopkins | subitem rows of the named parent board | empty |
| Turn14 | Kuryakyn (8878635100) | board | active | 6 | 2025-04-06 | 2025-04-07 | Michael Hopkins | client project task plan | dead |
| Turn14 | Subitems of Kuryakyn (8878649481) | subitems | active | 17 | 2025-04-06 | 2025-04-07 | Michael Hopkins | subitem rows of the named parent board | dead |

---

## 2. How records get written today

### 2.1 Structure of the live boards

Source: `get_board_info` and GraphQL column reads, 2026-12-07 17:50 to 17:52 CST. Item values from full item pulls at 17:52 CST (269 parent items, 838 subitems).

**2026 Agile - Sprint Planning (18394182651).** Owners: Justin Gasal, Ryan.Hahn. Creator: Ryan.Hahn. Views: none. 27 groups: one per two-week sprint from "Sprint 2026 1.1 (1/6 - 1/19)" to "Sprint 2026 4.4 (11/25 - 12/8)", plus "Sum Hydration - Phase 0 Discovery (11/23 - 12/18)", "Race Car - Print parts" and "Backlog". No group exists for the sprint that starts 12/9.

| Column | Type | Populated (of 269 parent items) |
|---|---|---|
| Name | name | 269. The name is a program name ("VAULT", "MicroLumix", "Brooks"), not a task. |
| Task status | status | Default "Not Started" on almost every item. Carries no signal. |
| Status | status | 22 |
| Task owner | people | 24 |
| Timeline | timeline | 8 (the 8 Sum Hydration items) |
| Estimated Effort | numbers | 7 |
| Agile - Roadmap | link to board 8501297970 | not measured per item; the linked board's last item change is 2025-04-28 |
| Goals (Projects) | link to board 8939965830 | not measured per item; the linked board is dead |
| Priority, Type, Tags | mirror, status, tags | not measured per item |

Parent item creators: Michael Hopkins 168, Ryan.Hahn 91, Justin Gasal 10.

**Subitems of 2026 Agile - Sprint Planning (18394182666).** This is the task record.

| Column | Type | Populated (of 838 subitems) |
|---|---|---|
| Name | name | 838 |
| Owner | people | 705. No owner: 133. |
| Status | status (Working on it, Done, Stuck, Future) | 564. Blank: 274. Done 353, Working on it 169, Stuck 21, Future 21. |
| Due Date | date | 64. No date: 774. |
| Estimated Effort | numbers | 62 |
| monday Doc v2 | doc | not measured |

Subitem creators: Michael Hopkins 516, Ryan.Hahn 276, Justin Gasal 46. Owner distribution: Ryan 322, Michael 234, Justin 119, shared 30, none 133.

Hygiene counts for the groups that represent current work (same source, 17:52 CST). "Unchanged 14+ days" uses item `updated_at`, which moves on any column change, so it is a floor, not an exact status-change date.

| Group | Subitems | No owner | No due date | Status blank | Due date past and not Done | Not Done | Not Done and unchanged 14+ days |
|---|---|---|---|---|---|---|---|
| Sprint 2026 4.4 (11/25 - 12/8) | 21 | 4 | 21 | 11 | 0 (no dates exist) | 18 | 0 by `updated_at`, because all rows were created 12-02 as copies. 11 of them are copies of rows that had a blank status since 11-10. |
| Sum Hydration - Phase 0 Discovery (11/23 - 12/18) | 47 | 17 | 0 | 0 | 5 | 30 | 5 |
| Sprint 2026 4.3 (11/11 - 11/24), ended | 30 | 4 | 29 | 12 | 1 | 18 | 15 |
| Backlog | 1 | 1 | 1 | 1 | 0 | 1 | 1 (unchanged since 2026-01-20) |
| Whole subitems board | 838 | 133 | 774 | 274 | 14 | 485 | 439 (313 unchanged 90+ days) |

In Sprint 4.4, 10 parent items exist. Three have zero subitems: Craft Crate, Highline-Warren, Brown Dog Gadgets. No parent item in Sprint 4.4 has an owner or a timeline. 18 of the 21 subitem names in Sprint 4.4 also exist in Sprint 4.3, because open items are copied forward, not moved. One copy pair already disagrees: "SLATE - Street rendering updated" is blank in 4.3 and Done in 4.4.

The 5 past-due open Sum Hydration items at read time: "Prep call with Tyler, week of 11/2" (Future, due 11-05); "INPUT: PRD current rev (Tyler)" (Future, due 11-13); "INPUT: Firmware repo and build instructions (Ian)" (Future, due 11-13); "INPUT: Regulatory framework and NSF design review (Tyler)" (Future, due 11-13); "INPUT: Photo album, teardown and failure records (Tyler)" (Future, due 11-20). All 5 have no owner and were last changed 2026-10-29.

**PROVISIONAL: KAES Assembly and Test (18442341959), Masen workspace.** Re-read 2026-12-07 18:00 CST. Columns: Name, Owner Role (text), Est. Hours (numbers), Notes (long text), Owner (people), Due Date (date). There is no status column. 7 items. Owner empty on 7 of 7. Due Date empty on 7 of 7. Est. Hours filled on 7 of 7 (sum 24.6 across items; the board description states a 24.8 hour budget; both are reported). Updates: none. The sprint board summary item 13693257547 has Status "Future", no owner, no subitems.

**CRM Contacts (18379886390) and CRM Accounts (18379886387).** Read 17:59 CST. Contacts carries a column titled "What brings you to Brooks Stevens today?", which marks it as the website contact form target. 20 contacts, 3 accounts. Type, Priority, Accounts link and Deals link are blank on every contact read. These boards are lead intake. They hold no project records.

### 2.2 Who writes, last 30 days

Source: `get_activity_logs` for boards 18394182651 and 18394182666, 2026-11-07 00:00 CST to read time, read 17:52 to 17:53 CST. 314 events, first 2026-11-09 08:27 CST, last 2026-12-07 10:01 CST. Events carrying `triggering_flow_id` "MONDAY_MCP" are writes made by an AI agent through the monday connector under Michael Hopkins' login. Events without it are treated as typed by the person in the monday UI.

| Writer | Events | Share | Days active (of 31 in the window) | Pattern |
|---|---|---|---|---|
| Agent through the connector, under Michael's login | 213 | 68% | 3 | Three bursts: Tue 11-10 12:21 to 12:24 CST (68 events), Wed 12-02 00:01 to 00:10 CST (66), Mon 12-07 09:29 to 09:30 CST (79). |
| Ryan Hahn, by hand | 55 | 18% | 6 | Mon 11-09 (5), Tue 11-10 (10), Mon 11-16 (17), Mon 11-30 (13), Thu 12-03 (9), Mon 12-07 (1). 43 of 55 fall between 08:00 and 08:59, before the 09:00 standup. A weekly Monday batch. No events in the week of 11-23. |
| Justin Gasal, by hand | 29 | 9% | 11 | 1 to 7 changes on each of 11 days. The closest to daily use. |
| Michael Hopkins, by hand | 17 | 5% | 1 | All 17 on Mon 11-09 between 18:11 and 18:14 CST. Zero in the 28 days since. |
| monday automations or integrations | 0 | 0% | 0 | None recorded on either board. |

Event mix. Agent: 104 column value changes, 63 items created, 19 owner assignments, 19 subscribes, 4 renames, 2 groups created, 1 item moved, 1 group renamed. Ryan: 41 column changes, 13 items created, 1 rename. Justin: 21 column changes, 4 items created, 1 item deleted, 3 other. Michael by hand: 11 column changes, 1 item created, 2 renames, 3 other.

What the three agent bursts did: 11-10 created the Sprint 4.3 group and its items. 12-02 created the Sprint 4.4 group and items (7 days after the sprint started on 11-25) and the KAES summary item. 12-07 reconciled Sum Hydration: 8 timelines moved, about 30 subitem statuses or dates changed, 4 renames, the group renamed from "(11/9 - 12/4)" to "(11/23 - 12/18)", 7 subitems added.

Subitems created since 2026-11-07, by creator field: Michael's login 45, Ryan 13, Justin 3.

Michael's own activity, stated directly: his login made 230 of 314 changes. 213 of those were agent writes on 3 days. He typed 17 changes on one evening. `last_activity` on his user record is 2026-12-07 09:26 CST.

Comments (item updates). Source: `get_updates`, read 17:53 CST. Sprint parent board: 0 updates since 2026-10-01. Subitems board: 7 updates since 2026-10-01, 1 in the last 30 days (Ryan, 2026-12-03 11:24 CST). The boards hold status and names. They hold almost no narrative.

Other boards, last 90 days. Source: `get_activity_logs` across 23 other boards, first 200 events, read 17:53 CST. A second page exists and was not analyzed. KAES board 18442341959: 16 events, all 2026-12-02 (board setup under Michael's login, 7 items created by the agent). Vault boards: agent writes on 09-29, 10-03 and 10-09 only. CRM Accounts and Contacts: 14 events on 10-13 and 11-19, tied to form submissions. Main workspace Contacts 2209329630: 11 items created 10-20 to 10-24 by system user id -6. The only other events are `board_view_added` (Vacations Board 965003171 by Justin on 12-07, three CRM boards by Michael and Ryan on 10-22 to 12-02). No events were returned for LeMans 18412772819, Slate 18413873129, Craft Crate 18413685288, MicroLumix 18416874184, Livewire 18422245965 or the scorecard board 18415922319.

### 2.3 Automations and integrations on the live boards

Source: `list_automations`, read 17:53 CST for the first three boards and 18:00 CST for the CRM boards.

| Board | Automations found | Do they run |
|---|---|---|
| 2026 Agile - Sprint Planning 18394182651 | 0 | Nothing to run. |
| Subitems board 18394182666 | 0 | Nothing to run. |
| KAES board 18442341959 | 0 | Nothing to run. |
| CRM Contacts 18379886390 | 6. (1) "When an item is created, send an email to someone", active, created 2026-05-11, sends "New Contact Form - {name}" to Michael. (2) Emails and Activities: when an activity is created, create an item on CRM Activities board 18379886385. (3) Notify when an email is opened. (4) Notify when a new email arrives from the contact. (5) Incoming Outlook emails, connected to Ryan's Outlook, created 2025-11-17. (6) Outgoing Outlook emails, same. | (1) runs: the form item was created 2026-11-19 09:02:35 CST and "New Contact Form - Henry Adams" arrived in Michael's mailbox at 09:02:42 CST (Outlook search, read 18:01 CST). (2) has produced nothing visible: CRM Activities 18379886385 holds 0 items. (3) to (6): NOT MEASURED. Each reports `actionsCount` 0. |
| CRM Accounts 18379886387 | 1. Emails and Activities to CRM Activities board, as above. | Target board holds 0 items. |

Account-wide automation statistics: NOT MEASURED. `get_automation_statistics` returned "Unauthorized ... missing required scopes".

Other writers that are not people: the monday connector used by Michael's AI agents (213 events, section 2.2), the website contact form, and system user id -6 on contact boards. The integration behind user -6 cannot be established from the activity log.

Finding: on the boards that record project work there is no automation and no integration. Every record is written by a person or by an agent run that a person starts.

---

## 3. Events that happened and were not recorded

Evidence sources and their read times, all 2026-12-07:
- Calendar: Outlook calendar 2026-11-23 to 2026-12-08, 60 events, read in full about 17:54 CST. A calendar entry shows a meeting was scheduled. Whether it was held is stated only where a follow-up message confirms it.
- Sent: Michael's Sent Items since 2026-11-23, all 115 messages, subject and preview, read 17:54 to 17:58 CST.
- Inbox: sender-filtered reads since 2026-11-23, read 17:58 to 17:59 CST: kochcc.com 4 of 4, parts-unltd.com 2 of 2, harley-davidson.com 1 of 1, brewercompany.com 2 of 2, microlumix.com 1 of 1, sumhydration.com 12 newest of 42.
- Teams: `chat_message_search` with project keywords since 2026-11-23, 19 messages on the first page, read 17:58 CST. Later pages not read.
- Board: sprint items and subitems pulled 17:52 CST; KAES board re-read 18:00 CST; activity log as in section 2.2.

Tags. Commitment: something that happened, was delivered, was promised to a named outside party, or carries money or a date. Intention: a stated plan or request with no acceptance, date or outside party on record.

| # | Date (CT) | Program | What happened | Evidence | What the board shows | What is missing or wrong | Tag |
|---|---|---|---|---|---|---|---|
| 1 | 12-03 | Masen / KAES | Client issued the purchase order. "I just issued the P.O." | Inbox, Koch, 12-03 13:39. Sent 12-03 14:05 "thanks for the update and the P.O." | Board named "PROVISIONAL", description says "No PO" and "No billable work before a PO". Summary item Status "Future". | Wrong for 4 days at read time. The record still forbids the work the PO authorized. | Commitment |
| 2 | 12-07 | Masen / KAES | Invoice 84142 sent, $2,500, 50% prepayment of $5,000, PO MAS-PO1952, project MAS-2026097. | Sent 12-07 12:38 | Nothing. 7 tasks, 0 owners, 0 due dates. | Invoice, PO number, project number, owners and the mid-January ship target are all absent. | Commitment |
| 3 | 11-24 | Masen / KAES | Call with client 09:30. Proposal sent 23:45, $5k fixed, mid-January target. | Calendar. Sent 11-24 23:45. | Board created 12-02 00:00 by an agent. | Recorded 8 days after the event. | Commitment |
| 4 | 11-23 | Sum Hydration | Kickoff held 10:30 to 12:00, deck sent 12:23. | Calendar. Sent 11-23 12:23 "the deck we reviewed in today's meeting". | Until 12-07 09:30 the subitem read "Kickoff Mon 11/16", Future, due 11-09. | Wrong for 14 days. Corrected by the 12-07 agent run. | Commitment |
| 5 | 11-24 | Sum Hydration | Justin asked Michael: "Can you update due dates in Monday for Sum Hydration? Most of them have already passed." | Teams 1:1, 11-24 11:03 | Activity log shows no Sum date change by Michael's login between 11-24 and 12-07 09:29. | The request sat 13 days. The person doing the work could not get the plan corrected. | Intention (request, no reply read) |
| 6 | 11-24 to 11-25 | Sum Hydration | Client onboarding done: Teams guest team, DDM CAD vault account, shared library. | Sent 11-24 21:49, 11-25 10:00, 11-25 12:32 | Three subitems marked Done with date 11-25, but only on 12-07 09:29. | Recorded 12 days late. | Commitment |
| 7 | 11-30 | Sum Hydration | Weekly status report format sent to client. Progress review set for Fri 12-04 16:00. | Sent 11-30 14:51 and 14:53 | "Weekly: Tue 11:00 sync with Tyler; Fri status deck by 16:00 (W1 to W4)", Working on it. | The board cannot say which weekly reports went out. No record per report. | Commitment |
| 8 | 12-01 to 12-04 | Sum Hydration | First client payment was diverted by wire fraud. Agreed on 12-04: $6,250 next week, $12,500 Gate 0 balance on 12-18, remaining $6,250 if recovered. | Sent 12-01 13:20, 12-03 18:26, 12-04 08:38. Inbox 12-03 18:02, 12-04 13:10. | "On signature: $12,500 invoice ... Closed Won" is Done in the Sum group. Its copy under "Brooks" in Sprint 4.4 is Future. | Two records disagree. Neither says the money did not arrive or what the new schedule is. | Commitment |
| 9 | 12-02 to 12-03 | Sum Hydration | Payment schedule sent (Gate 0 on 12-18). Client replied the Phase 1 start payment will not be ready by the 18th. Michael told his partner Phase 1 funding is expected in the first or second week of January. | Sent 12-02 15:49. Inbox 12-03 17:17. Teams 12-02 17:45. | "Written Phase 1 authorization request issued", Future, due 12-18. D6 "Phase 1 Plan and Fee" timeline ends 12-17. | The Phase 1 start slip is not on the board. The plan still implies a 12-18 start. | Commitment |
| 10 | 12-03 to 12-04 | Sum Hydration | EE subcontractor engaged in discovery: call 12-03 13:00, EE review with client's engineer 12-04 13:00. Client wrote that confidence is high. | Calendar. Inbox 12-04 15:01. Sent 12-05 12:16. | "S3 Khaled EE risk and effort scope-of-work assessment received", Working on it, due 12-11, created 12-07 09:30. | Added 3 to 4 days later. The review meeting and its outcome are not recorded. | Commitment |
| 11 | 12-04 | Sum Hydration | Progress review with client scheduled 16:00. | Calendar | "Interim review with Tyler, held Fri 12/4", Done. Until 12-07 it read "Thu 11/19". | Recorded 3 days late. Before that the date was 15 days wrong. | Commitment |
| 12 | 12-04 | Sum Hydration | Client could not upload CAD to the DDM vault. | Inbox 12-04 12:07. Sent 12-04 13:11. | "INPUT: SolidWorks CAD native ... EXPORT STALLING at 120 of ~160 files", Stuck, set 12-07 09:30. | Blocker recorded 3 days after it was reported. | Commitment |
| 13 | 12-07 | Sum Hydration | Client sent Amendment #1 to the MSA at 11:19. Michael returned a redline at 12:55. | Inbox 12-07 11:19. Sent 12-07 12:55. | No item. | A contract change in flight is not on any board. | Commitment |
| 14 | 12-07 | Sum Hydration | Written answer on payment cadence sent to client at 13:15. | Sent 12-07 13:15 | "Joe payment cadence questions: written response", Future, due 12-11. | Done at 13:15. Still Future at 17:52. | Commitment |
| 15 | by 12-07 | Sum Hydration | Client PRD was received and reviewed by Justin. Client replied to his questions. | Inbox 12-07 14:29 "Thanks for reviewing the PRD and for these detailed questions" | "INPUT: PRD current rev (Tyler)", Future, due 11-13, last changed 10-29. | Wrong. The input arrived. The date it arrived cannot be established from what was read. | Commitment |
| 16 | 11-30 | Harley-Davidson | Budgetary guide for the Vision phase sent to the client contact, with attachment. | Sent 11-30 12:35 "RE: Project Proposals" | "Discovery call with Russell Barnett; issue budgetary SOW", status blank, no date, in both 4.3 and 4.4. | The deliverable went out. The task shows no progress since it was created on 11-10. | Commitment |
| 17 | 11-30 | Brown Dog Gadgets | "Step" scope complete. Invoice 84140 sent, $2,500 fixed fee. | Sent 11-30 09:58 | Parent item "Brown Dog Gadgets" in Sprint 4.4 with 0 subitems. Last tasks are in Sprint 4.2, both Done 11-10. | Completion and invoice not recorded. The program sits in the current sprint with nothing under it. | Commitment |
| 18 | 11-30 and 12-07 | MicroLumix | Weekly update and invoice 84139 sent 11-30 (14 hours, Nov 23 to 27). Invoice 84141 sent 12-07 (22.0 hours at $175, $3,850, Nov 30 to Dec 4). Ryan on site with the client Friday and Saturday. | Sent 11-30 09:48, 12-07 12:23, 12-07 12:27 | 7 subitems, Ryan's, 2 Done, 3 Working on it, 2 blank. Estimated Effort blank. | Hours, weekly report, invoice and the site visit are not on the board. Task status is the only thing kept, by Ryan. | Commitment |
| 19 | 11-30 to 12-07 | Vault (tire cart) | Justin delivered the quote package (11-30) and STEP files (12-03). Michael sent the RFQ to Mechanical Industries on 12-03. Meeting with the supplier scheduled 12-07 15:00. | Teams 11-30 15:12, 12-03 10:00. Sent 12-03 10:16. Calendar. | "Tire Cart - Mech CAD Refined", Justin, status blank. "Tire Cart - Drawings for quote" is Done in Sprint 4.3 (11-24). | No item for the RFQ, the supplier, the meeting or the quote that is now owed. The CAD task still shows blank although the design was called finished. | Commitment |
| 20 | 11-23 | Vault / Slate | Call with LeTourneau Plastics on restyled body panels, 09:30. | Calendar. Message "FW: LeTourneau Call" in Sent Items, 11-23 09:32. | "SLATE - Bodywork quote package for LeTourneau (Randy Kress)", no owner, status blank. | Outcome of the call and any next step are absent. The task has no owner. | Commitment |
| 21 | 11-23 to 12-07 | Vault / Slate | Michael asked Ryan in chat for updated fender renders for an event. Ryan reported progress in chat on 12-01 and posted the CAD part needed for a new front bumper on 12-07. | Teams 11-23 16:11, 12-01 12:52, 12-07 16:48 | "SLATE - Street rendering updated" Done 12-07 08:20. "SLATE - front fender concept CAD" Working on it. | No item for the front bumper CAD (0 matches for "bumper" in sprints 4.1 to 4.4). The request and the progress reports live in chat. | Intention |
| 22 | 12-01 | Vault / Slate | Check-in with the Slate contact scheduled 14:30. | Calendar. Sent 11-25 16:13. | No item. | Meeting and outcome absent. Whether it was held cannot be established. | Intention |
| 23 | 11-25 to 12-08 | LeMans (Moose plow) | Phase 1 kickoff thread on 11-25. Follow-up call scheduled 12-02 10:30. Michael to his partner: LeMans wants to proceed but everything is frozen while they cover the gap left by their departed contact. Check-in scheduled 12-08 10:30. | Sent 11-25 09:57. Calendar. Teams 12-02 17:45. | LeMans Phase 0 board 18412772819: last item change 2026-09-01. Sprint board: one subitem, "LeMans MSA - get contact from Kipp Podlewski and move the MSA", status blank. 0 matches for "plow" or "moose" in sprints 4.1 to 4.4. | Program state "frozen" is not recorded. The only open task depends on a contact who has left the client. The client board is 97 days old. | Commitment |
| 24 | 11-30 to 12-03 | Kipp Podlewski (new relationship) | Mutual NDA sent 11-30 and confirmed in place 12-02. Calls scheduled 11-24 and 12-03. | Sent 11-30 12:48, 12-02 11:39. Calendar. | No item. | Nothing on any board. | Commitment |
| 25 | 12-04 to 12-08 | Brewer (Althea) | Client still budgeting. Michael to his partner: a budget for January to March goes for approval on 12-15. Check-in scheduled 12-08 11:30. | Inbox 12-04 09:33. Teams 12-04 23:17. Calendar. | "Althea Women's Health Table - qualify and scope platform qualification", status blank, no date. | The 12-15 approval date and the 12-08 meeting are absent. | Commitment |
| 26 | 11-26 and 12-03 | Strickland | Two meetings scheduled, Ryan as organizer. | Calendar | 0 matches in sprints 4.1 to 4.4. Newest related subitem changed 2026-09-22. | Whether this is an active program cannot be established from the board. | Intention |
| 27 | 12-08 | '65 Hawk | Meeting scheduled to "make this project real". | Calendar | 0 matches in sprints 4.1 to 4.4. Newest related subitem changed 2026-09-16. | Not on the board. | Intention |
| 28 | 12-07 | Prospect (lock product) | Options to start an engagement sent to a prospect. | Sent 12-07 16:14 | Flush Locks workspace 15577018 has 0 boards. No sprint item. | Pre-sale. Belongs in the CRM first. Listed so the gap is visible. | Intention |
| 29 | 11-23 to 12-01 | Internal (security) | Mail account compromise disclosed to staff 11-23. All staff told to reset passwords and enroll an authenticator by Tuesday. Michael blocked 90 minutes on 12-01 for "Project Management and IT response tasks". | Sent 11-23 08:42, 11-23 15:20. Calendar. | IT Requests board last item change 2022-02-16. No sprint item. | A dated instruction to three staff has no tracked completion. | Commitment |
| 30 | 11-25 to 12-08 | Sprint cadence | Sprint 4.4 began 11-25. Retro scheduled 12-08 14:00. Justin is out the morning of 12-08. | Board group names. Calendar. | Sprint 4.4 group created 12-02. No group for the next sprint at read time. Vacations Board last item change 2022-06-01. | The current sprint had no record for its first 7 days. Time off is not on any live board. | Commitment |

Counts: 30 events checked. 24 tagged commitment (rows 1 to 4, 6 to 20, 23 to 25, 29, 30). 6 tagged intention (rows 5, 21, 22, 26, 27, 28). For the 24 commitments, the board was correct and on time for 0. It was recorded late and is correct now for 7 (rows 3, 4, 6, 10, 11, 12, 30). It was wrong at read time for 6 (rows 1, 8, 14, 15, 16, 23). It held no record of the event for 11 (rows 2, 7, 9, 13, 17, 18, 19, 20, 24, 25, 29). 7 + 6 + 11 = 24.

Lag measured where both dates are known: 14 days (row 4), 13 days (row 5), 12 days (row 6), 8 days (row 3), 7 days (row 30), 4 days and still open (row 1), 3 days (rows 11, 12).

Programs named in the brief and what the live record holds for them (subitems board, 17:52 CST): Ferris 47 subitems all year, 1 open in Sprint 4.4 (a social post). Foxxtecca 13, newest change 2026-09-29, 1 in Backlog untouched since 2026-01-20. Obsidian 8, newest change 2026-09-29. Marquette 18, newest 2026-09-22. Freebowler 4, newest 2026-09-29. JW Speaker 6, newest 2026-08-18. Masen 30, newest 2026-09-29, plus the KAES summary item. Craft Crate 23, newest 2026-10-29, parent item in Sprint 4.4 with 0 subitems. Harley-Davidson 4, 1 open. Slate and Vault 101 subitems with "slate" in the name all year; the VAULT parent in Sprint 4.4 holds 8 subitems, 7 not Done. Sum Hydration 47 in its own group. Briggs and Stratton: NOT MEASURED as a separate term. Programs seen in mail and calendar that the brief did not name: Sum Hydration (the largest active program by subitem count), Brown Dog Gadgets, Highline-Warren, MDID, Moose plow under LeMans, Strickland, '65 Hawk, Brewer Althea.

---

## 4. Jobs a human does personally here

Frequency is stated from the evidence in the 14 to 30 day window. Where one occurrence was seen, it says so.

| # | Job | Who | Frequency seen | Evidence |
|---|---|---|---|---|
| 1 | Open the new sprint: create the group, create a parent item per program, copy open subitems forward | Michael, by starting an agent run | Every two weeks. 2 runs in 30 days (11-10, 12-02). The second was 7 days late. | Activity log, 68 and 66 agent events. 18 of 21 Sprint 4.4 subitem names duplicate Sprint 4.3. |
| 2 | Bring the board up to date before standup | Ryan | Weekly, Monday 08:20 to 08:59, 5 to 17 changes. Skipped the week of 11-23. | Activity log, 43 of 55 events in that hour. |
| 3 | Update own task status during the week | Justin | 11 of 31 days, 1 to 7 changes | Activity log |
| 4 | Run the daily standup, where status is spoken | Ryan organizes. Michael, Justin attend. | Daily, 09:00 to 09:15 | Calendar recurring event. No notes found on any board. |
| 5 | Run the sprint retro | Ryan organizes | Every two weeks (11-24, 12-08) | Calendar. Teams 11-23 13:34, Michael asks to move it an hour. |
| 6 | Reconcile a program plan against what really happened: dates, done items, new blockers | Michael, by starting an agent run | Once for Sum Hydration in 30 days (12-07, 79 events), 14 days after kickoff | Activity log. Teams request from Justin on 11-24. |
| 7 | Ask the board owner to fix dates | Justin to Michael | 1 seen | Teams 11-24 11:03 |
| 8 | Write and send the weekly client status report | Michael | Weekly per program. MicroLumix on Mondays (11-30, 12-07). Sum Hydration Friday status deck. | Sent 11-30 09:48, 12-07 12:23, 11-30 14:51 |
| 9 | Send invoices with a cover note, from his own mailbox and the Accounting mailbox | Michael | 4 invoices in 8 days: 84139, 84140, 84141, 84142 | Sent 11-30 09:48, 11-30 09:58, 12-07 12:27, 12-07 12:38 |
| 10 | Compile hours per client per week for the report and invoice | Michael. Source of the hours NOT MEASURED. | Weekly | "Ryan put in 14 hours", "22.0 hours at $175" in the sent reports. No hours on the board. |
| 11 | Chase clients for decisions, inputs and purchase orders | Michael | Several per week | Sent 12-01 09:57 Brewer "How are things shaping up". Sent 12-02 16:22 Koch "Approved? PO?". Sent 11-30 19:35 "Any updates?". |
| 12 | Schedule client reviews and supplier meetings | Michael | Several per week | Invites sent 11-25 16:13, 11-30 14:53, 12-02 11:45, 12-03 (supplier meeting). |
| 13 | Set up a new client: CAD vault account, Teams guest team, shared library, tool access | Michael | Per new program. 1 seen (Sum Hydration, 11-23 to 12-04) | Sent 11-24 21:49, 11-25 10:00, 11-25 12:32, 12-03 13:18 |
| 14 | Create the client board and summary item for a new program | Michael, by starting an agent run | 1 seen (KAES, 12-02) | Activity log, 16 events |
| 15 | Package and send supplier quote requests | Justin prepares, Michael sends | 1 seen | Teams 11-30 15:12 and 12-03 10:00. Sent 12-03 10:16. |
| 16 | Hand out work in chat and receive progress in chat | Michael to Ryan and Justin | Several per week | Teams 11-23 16:11, 12-01 12:52, 12-07 16:48 |
| 17 | Write a status digest of all programs for the business partner | Michael to Marc | About every other day in the window | Teams 1:1, 12-02 17:45, 12-03 09:44, 12-04 23:17, each covering several programs |
| 18 | Decide who works on what, and plan around absences and client visits | Michael with Ryan | Weekly 1:1 (11-30). Ad hoc in chat. | Calendar. Teams 12-05 08:23. Owner field: Ryan 322, Michael 234, Justin 119. |
| 19 | Triage website contact form submissions | Michael | Per submission. 1 in 30 days (11-19) | Form email 11-19 09:02, forwarded by Michael 09:18. Contact record fields left blank. |

Jobs 1, 6 and 14 are already done by an agent, but only when Michael starts it, and under his identity. Between runs nothing writes. That is why lag is measured in days and arrives in bursts.

---

## 5. Candidate jobs for an ops agent

Write types, in rising order of risk: additive update or comment, new item, status or date change, owner change.

| # | Trigger event | Where the evidence appears | Target record, on which board | Write type | Risk if wrong |
|---|---|---|---|---|---|
| 1 | Client purchase order or signed agreement arrives | Inbox, client domain, words such as "P.O." or an attached PO. Sent Items invoice quoting a PO number. | Program summary item on sprint board 18394182651, and the client board (KAES 18442341959: name, description, summary Status) | Additive update first. Status change only when a PO number is present in a sent invoice. | High. Marking work authorized on a misread email starts unbilled work. The board text itself forbids work before a PO. |
| 2 | Invoice sent | Sent Items, subject "Invoice NNNNN", from Michael or Accounting | Program summary item, sprint board | Additive update: number, amount, period, date | Low. Risk is mapping to the wrong program. Never alter amounts. |
| 3 | Scheduled client meeting has ended and a follow-up message confirms it | Calendar event plus Sent or Inbox message within 24 hours | The matching review or kickoff subitem on 18394182666 | Status change to Done with the date. Comment only if no follow-up exists. | Medium. A cancelled meeting gets marked held. Require the confirming message. |
| 4 | A milestone date moves | Calendar invite change, payment schedule sent to client, client email stating a new date | Parent item Timeline and subitem Due Date on the sprint boards | Date change, proposed as a comment and applied after a human yes | High. A wrong date flows into client status reports and cash planning. |
| 5 | Client input arrives | Inbox, client domain, attachment or link, matched to an "INPUT:" subitem | That subitem on 18394182666 | Status change to Done plus an update holding the link | Medium. A partial delivery gets marked complete. Row 15 shows the opposite error today. |
| 6 | An item passes its due date while not Done | The board itself, daily sweep | The subitem, 18394182666 | Additive comment to the owner. No status change. | Low. Risk is noise. 14 items qualify today. |
| 7 | Sprint start date arrives | Sprint dates in group names, standup calendar | New group on 18394182651. Open subitems moved forward. | New items and item moves | Medium. Copying, as done now, leaves duplicates that drift apart (1 of 18 pairs already disagrees). Move the rows. |
| 8 | Friday, per active program | Board status, Sent Items, hours source | Draft status report in Outlook Drafts. Additive update on the summary item when the report is sent. | Draft only, plus additive update | High if sent. Wrong hours or dates reach a client. Draft, never send. |
| 9 | New program becomes real: proposal accepted or kickoff scheduled | Sent Items proposal, calendar kickoff, PO | New client board in the client workspace, and one summary item on the sprint board | New item | Medium. Prospects that never close clutter the board. Gate on PO or signature. |
| 10 | Supplier quote requested | Sent Items to a supplier with a drawing package | New subitem "Quote due from X" under the program | New item, owner left blank, date left blank unless the email states one | Low to medium. Never invent a due date. |
| 11 | Client reports a blocker | Inbox, client domain, problem language | The affected subitem | Additive comment. Status to Stuck only after a human yes. | Medium. False alarms teach people to ignore the board. |
| 12 | Work is assigned or reported in chat | Teams 1:1 and group chat between Michael, Ryan, Justin | New subitem, or a comment on an existing one | New item, flagged as captured from chat | Medium. Banter gets captured as tasks. Require a verb and a deliverable. |
| 13 | A live item has no owner | The board itself (4 in Sprint 4.4, 17 in Sum Hydration) | The subitem | Comment proposing an owner. No owner write. | High if written. A wrong assignment misleads resource planning. |
| 14 | Client states a change in program state: frozen, funding delayed, budget approval date | Inbox, Michael's partner digest in Teams | Program summary item | Additive update | High on content. Partner chat holds cash and legal detail. Staff can read the board. Write the program fact only. |
| 15 | The same task exists in two groups with different status | The board itself | Both subitems | Comment flagging the conflict | Low |
| 16 | A team member is out | Calendar all-day or out-of-office entries | Subitems that person owns, due in the absence | Additive comment | Low |
| 17 | A contract document changes hands | Inbox or Sent Items with an MSA, NDA or amendment attached | Program summary item, or a "contract" subitem | New item or additive update with state: sent, redlined, signed | Medium. Stating "signed" early is a legal error. Record only what the message says. |

Design notes drawn from the evidence:
- The agent must write under its own identity. Today 213 agent writes carry Michael's user id. Separating them from his 17 hand edits required the `triggering_flow_id` field, which is not shown in the monday UI.
- Jobs 2, 6, 15 and 16 are additive only and could run unattended first.
- Jobs 1, 4, 8 and 13 need a human yes each time.
- The trigger with the largest measured gap is job 1: a PO was 4 days unrecorded on a board whose description blocks the work until a PO exists.

---

## 6. What could not be read and why

| Source | Status | Reason and effect |
|---|---|---|
| Account-wide automation statistics | NOT MEASURED | `get_automation_statistics` refused: missing scopes. Automation counts are per board for the 5 boards queried only. |
| Automations on the 408 boards that are not live | NOT MEASURED | Not queried. None of those boards changed in 30 days except through the form. |
| Automation run history | NOT MEASURED, except one confirmed run | Run logs were not pulled. The contact form email of 2026-11-19 is the one confirmed execution. |
| monday user flags (guest, disabled, admin) | NOT MEASURED | The GraphQL fields were rejected. Only the 3 active users are confirmed. |
| Item activity on 47 deleted boards | Cannot be established | Items on deleted boards are not returned. |
| Content and last edit of 23 monday docs | NOT MEASURED | Docs have no items. Doc bodies were not opened. |
| Activity older than 90 days | Not available | The activity log refuses a start date older than 90 days. |
| Second page of 90-day activity on the 23 other boards | Not analyzed | First 200 events read. |
| Column lists for about 250 dead boards | Not captured | A combined query was moved to a background task (id kfl7bq1vk) whose result did not return to this audit. Last item dates for the same boards were obtained another way and are complete. Column structure is reported for the live boards only. |
| Per-item values of link, mirror and tag columns on the sprint board | NOT MEASURED | Not pulled. |
| monday dashboards and forms | NOT MEASURED | Not enumerated. The form is inferred from a column title and the email subject. |
| Michael's Inbox as a whole | Partly measured | Read by sender for 6 client domains only (22 messages). All other Inbox mail since 11-23 was not read by this audit. Events that arrived only by inbound mail from other senders are not in section 3. |
| Email bodies and attachments | Partly measured | Subject and about 250 characters of preview per message. No attachment was opened. Amounts and dates in section 3 come from previews. |
| Teams chats | Partly measured | One keyword search, first page, 19 messages from 2026-11-23 to 2026-12-07. Later pages not read. Messages without those keywords not read. |
| Teams channels, including the Sum Hydration team with client guests | NOT MEASURED | Channel messages were not listed. |
| Teams meeting transcripts and standup content | NOT MEASURED | Not read. What is said at the daily standup is not recorded anywhere this audit could reach. |
| Whether calendar meetings were held | Cannot be established from the calendar | Stated as held only where a message confirms it (rows 4, 10, 12). |
| Ryan's and Justin's mailboxes and calendars | NOT MEASURED | Access is to Michael's mailbox only. Client contact that went only to them is invisible here. |
| Wesley | NOT MEASURED | No monday user, and no message, meeting or chat read in this audit names Wesley. |
| Marc McAllister's project work | NOT MEASURED in monday | No monday user. Seen only as a recipient of Michael's digests. |
| Source of weekly hours used in client reports | NOT MEASURED | Not on the board. The time tracker was not read by this audit. |
| HubSpot, Xero, OneDrive, Granola | Out of scope for this file | Covered by other audit files. |

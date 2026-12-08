# BACKFILL 2026-12-07: meeting-scribe, run once by hand, part 1 of 3

**Status: A0. Nothing was written to any system. Window 2026-11-07 to 2026-12-07. Written 2026-12-07 18:21 US Central.**

Sources. Audit 05 trace table: 78 items from 36 notes, traces read 2026-12-07 17:46 to 17:58. Granola note list, read 2026-12-07 18:05: 57 notes, search exhausted, 4 notes read in full. Outlook calendar, read 2026-12-07 between 18:05 and 18:21: the 13 outside entries with no note content. HubSpot, monday and mail were not read again. The phrase at read time means the audit's read on 2026-12-07.

## Counts

| Audit status | Items | Here |
|---|---|---|
| Reached the right system | 24 | Skipped. Rows 6, 7, 8, 12, 14, 15, 21, 22, 23, 24, 25, 35, 38, 39, 41, 49, 55, 56, 62, 64, 67, 68, 71, 72 |
| Reached no system | 31 | Emitted, 001 to 039 |
| Reached a partial or wrong system | 8 | Emitted, 001 to 039 |
| Too recent to judge | 6 | Emitted, 040 to 045 |
| Not measured | 9 | Emitted, 046 to 054 |
| Outside calendar entries with no note content | 13 | Emitted as calendar only, 055 to 067 |
| Private note | 1 | Counted, 068. Not described |

Blocks: 68. Weight: 41 intention, 27 commitment. Confidence: 2 high, 29 medium, 37 low.

**By kind.**

| Kind | All | 001 to 039 | 040 to 054 | 055 to 067 | 068 |
|---|---|---|---|---|---|
| `decision.made` | 16 | 13 | 3 | 0 | 0 |
| `meeting.held` | 14 | 0 | 0 | 13 | 1 |
| `promise.made` | 13 | 7 | 6 | 0 | 0 |
| `meeting.needs-scheduling` | 6 | 6 | 0 | 0 | 0 |
| `client.feedback` | 3 | 2 | 1 | 0 | 0 |
| `date.moved` | 3 | 3 | 0 | 0 | 0 |
| `invoice.due` | 2 | 1 | 1 | 0 | 0 |
| `lead.inbound` | 2 | 1 | 1 | 0 | 0 |
| `promise.received` | 2 | 0 | 2 | 0 | 0 |
| `proposal.requested` | 2 | 2 | 0 | 0 | 0 |
| `scope.change` | 2 | 2 | 0 | 0 | 0 |
| `agreement.sent` | 1 | 1 | 0 | 0 | 0 |
| `contact.new` | 1 | 1 | 0 | 0 | 0 |
| `intro.made` | 1 | 0 | 1 | 0 | 0 |

**By route.** A block can route to more than one role.

| Route | All | 001 to 039 | 040 to 054 | 055 to 067 | 068 |
|---|---|---|---|---|---|
| `ops-lead` | 45 | 27 | 5 | 13 | 0 |
| `loop-tracker` | 18 | 9 | 9 | 0 | 0 |
| `board-recorder` | 15 | 11 | 4 | 0 | 0 |
| `crm-recorder` | 13 | 10 | 3 | 0 | 0 |
| `calendar-keeper` | 7 | 7 | 0 | 0 | 0 |
| `records-clerk` | 3 | 1 | 2 | 0 | 0 |
| `books-recorder` | 2 | 1 | 1 | 0 | 0 |
| `none` | 1 | 0 | 0 | 0 | 1 |

- Figures held for confirmation: 15. Blocks 002, 003, 005, 006, 009, 020, 021, 027, 032, 033, 034, 041, 044, 047, 048.
- Restricted, to `ops-lead` alone: 6. Blocks 004, 028, 029, 030, 031, 036.
- Kind gaps, nearest kind used: 8. Blocks 001, 002, 009, 032, 033, 034, 041, 044.
- Passages withheld as privileged: 1, in one internal meeting. Not described.
- Personal calendar entries: excluded by the audit before its count of 75. Not counted again here.

## How to read the blocks

- No ledger existed, so no block has a `Parent`. The meeting is the Granola note in `Evidence`.
- Times are US Central. Granola returned `-07:00` and each start was moved one hour. The calendar confirmed it.
- Every number came from an AI summary. No transcript was readable. A figure is written as said, never as established. No recorder acts on a figure block until its question in part 3 is answered or a document states it.
- Nothing in quotation marks is paraphrase. Single quotes mark a record title copied from a system.
- Order inside 001 to 039: deal, contract and money state first, then dated things owed, then decisions, then the rest.
- Dark for this run: phone calls, in-person talk, texts, shop floor, 21 notes the audit did not read in full, two other mailboxes, Xero, contracts, `DECISIONS.md`.

## Events 001 to 039: reached no system, or a partial or wrong one

```
### EV-BACKFILL-001
When:        2026-12-02 10:30
Surface:     granola
Evidence:    not_w7w8ayweuglops; audit 05 row 33, NONE
Entity:      Brooks Stevens
Program:     Plow Platform PH1 IDEA
Counterparty: Steve Weir, Parts Unlimited
What:        Counterparty put the plow project on hold pending a resource assessment and a leadership handover. HubSpot deal 'LeMans - Plow Platform - PH1 IDEA' ($34,000) is still open. monday still carries the LeMans MSA subitem.
Kind:        decision.made
Weight:      commitment
Route:       ops-lead, crm-recorder, board-recorder
Confidence:  medium, AI summary, no transcript; nearest kind
```

```
### EV-BACKFILL-002
When:        2026-12-01 08:30
Surface:     granola
Evidence:    not_ykm1kl168a0if4; audit 05 row 28, NONE
Entity:      Vault
Program:     Vault Aftermarket
Counterparty: Slate Auto
What:        Fee in the replaced Slate agreement said to be 20 percent, down from 22. Not on HubSpot deal 222285054657. Read the agreement before any record changes.
Kind:        agreement.sent
Weight:      intention
Route:       ops-lead, crm-recorder
Confidence:  low, summary figure, no transcript; said internally, not by the counterparty; nearest kind
```

```
### EV-BACKFILL-003
When:        2026-11-23 10:30
Surface:     granola
Evidence:    not_8kfah5rf039usm; audit 05 row 9, NONE
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 1 EVT
Counterparty: Tyler Hurd, Joe Bird, SUM Hydration
What:        First production run said to be 75 units. Signed scope said to be 50. No written scope change. HubSpot deal 342334846651 unmodified since 2026-09-01.
Kind:        scope.change
Weight:      intention
Route:       ops-lead, board-recorder, crm-recorder
Confidence:  low, summary figure, no transcript
```

```
### EV-BACKFILL-004
When:        2026-12-03 12:02
Surface:     granola
Evidence:    not_gfh17epbnvwus1; audit 05 row 17, ANY
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 0
Counterparty: SUM Hydration
What:        Client payment settlement agreed internally on 12/03 and accepted in sent mail 12/04 08:38. HubSpot deal 339869839066 still reads $25,000 closed won. Terms are in that mail, not here.
Kind:        decision.made
Weight:      commitment
Route:       ops-lead (restricted)
Confidence:  medium, terms in sent mail per audit row 17; mail not re-read
```

```
### EV-BACKFILL-005
When:        2026-11-09 13:30
Surface:     granola
Evidence:    not_m5evfzgflo0qb7; audit 05 row 2, ANY
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 0
Counterparty: Tyler Hurd, Joe Bird, SUM Hydration
What:        First deposit of $12,500 said to be due by 2026-11-12. Non-receipt appears in mail on 11/20 only. Deal 339869839066 shows closed won with no record of it.
Kind:        invoice.due
Weight:      intention
Route:       ops-lead, books-recorder, crm-recorder
Confidence:  low, summary figure, no transcript; amount also in sent mail per audit limit 1
```

```
### EV-BACKFILL-006
When:        2026-12-02 14:00
Surface:     granola
Evidence:    not_gvvmmi7ir52zff; audit 05 row 13, NONE
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 1 EVT
Counterparty: Tyler Hurd, Joe Bird, SUM Hydration
What:        SUM funds said to arrive in the first or second week of January 2027. Phase 1 start may slip 2 weeks. Deal 342334846651 close date reads 2026-10-15.
Kind:        date.moved
Weight:      intention
Route:       ops-lead, crm-recorder, board-recorder
Confidence:  low, summary figure, no transcript
```

```
### EV-BACKFILL-007
When:        2026-12-04 16:00
Surface:     granola
Evidence:    not_x4hqws596mr8yg; audit 05 row 19, ANY
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 0
Counterparty: Tyler Hurd, Joe Bird, SUM Hydration
What:        SUM to own all IP. 'Amendment #1 to the MSA' received 12/07 11:19, redline returned 12/07 12:55, not executed at read time. No HubSpot record.
Kind:        decision.made
Weight:      commitment
Route:       ops-lead, records-clerk
Confidence:  medium, AI summary, no transcript; amendment in mail per audit row 19
```

```
### EV-BACKFILL-008
When:        2026-11-23 10:30
Surface:     granola
Evidence:    not_8kfah5rf039usm; audit 05 row 10, ANY
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 1 EVT
Counterparty: Tyler Hurd, Joe Bird, SUM Hydration
What:        Client adding touchscreen, NFC tap-to-pay, payment processing and UVC. Raised 11/23, 12/02 and 12/03. No scope change record in HubSpot or monday.
Kind:        scope.change
Weight:      intention
Route:       board-recorder, ops-lead
Confidence:  medium, AI summary, no transcript; three notes agree
```

```
### EV-BACKFILL-009
When:        2026-12-04 16:00
Surface:     granola
Evidence:    not_x4hqws596mr8yg; audit 05 row 20, NONE
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 1 EVT
Counterparty: Tyler Hurd, Joe Bird, SUM Hydration
What:        Material budgets said to be $10K EVT, $7K DVT, $3.5K production. Units said to be 75 plus 25 in 2027. In no board item or HubSpot field read.
Kind:        client.feedback
Weight:      intention
Route:       ops-lead, board-recorder
Confidence:  low, summary figure, no transcript; nearest kind
```

```
### EV-BACKFILL-010
When:        2026-11-23 10:30
Surface:     granola
Evidence:    not_8kfah5rf039usm; audit 05 row 4, ANY
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 0
Counterparty: Tyler Hurd, Joe Bird, SUM Hydration
What:        We owe the Phase 0 gate review invite. Promised 11/23, restated 12/04. Date as summarised: 2026-12-18. monday subitem exists since 12/07. No calendar event at read time.
Kind:        meeting.needs-scheduling
Weight:      commitment
Route:       calendar-keeper, loop-tracker
Confidence:  low, summary date, no transcript; same date in two notes and in sent mail per audit row 17
```

```
### EV-BACKFILL-011
When:        2026-11-23 10:30
Surface:     granola
Evidence:    not_8kfah5rf039usm; audit 05 row 5, ANY
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 0
Counterparty: Tyler Hurd, Joe Bird, SUM Hydration
What:        Weekly SUM sprint standup promised, first on 2026-12-04 as summarised. One invite went out for 12/04 with no recurrence. Nothing on the calendar for 12/11.
Kind:        meeting.needs-scheduling
Weight:      commitment
Route:       calendar-keeper
Confidence:  medium, AI summary, no transcript; owner named under Next Steps
```

```
### EV-BACKFILL-012
When:        2026-12-01 14:30
Surface:     granola
Evidence:    not_worzi5s61sea7u; audit 05 row 26, NONE
Entity:      Vault
Program:     Vault Aftermarket
Counterparty: Jen Foote, Slate Auto
What:        We owe a follow-up email: OEM part assumptions, CAD availability for the airflow review, promotion plan outline. No date stated. Not sent at read time.
Kind:        promise.made
Weight:      commitment
Route:       loop-tracker
Confidence:  high, typed private notes carry two of the three asks
```

```
### EV-BACKFILL-013
When:        2026-12-01 14:30
Surface:     granola
Evidence:    not_worzi5s61sea7u; audit 05 row 27, ANY
Entity:      Vault
Program:     Vault Aftermarket
Counterparty: Jen Foote, Slate Auto
What:        We owe a review of the replaced Slate agreement with questions back to Slate. Agreement forwarded to Kipp Podlewski 12/02 11:39. No questions sent.
Kind:        promise.made
Weight:      commitment
Route:       loop-tracker
Confidence:  medium, AI summary, no transcript; owner named
```

```
### EV-BACKFILL-014
When:        2026-12-02 10:30
Surface:     granola
Evidence:    not_w7w8ayweuglops; audit 05 row 34, NONE
Entity:      Brooks Stevens
Program:     Plow Platform PH1 IDEA
Counterparty: Steve Weir, Parts Unlimited
What:        We owe a la carte scope options for three priority areas. No date stated. No mail after the 12/02 invite. Next meeting 2026-12-08 10:30.
Kind:        promise.made
Weight:      commitment
Route:       loop-tracker
Confidence:  medium, AI summary, no transcript; owner named under Next Steps
```

```
### EV-BACKFILL-015
When:        2026-11-19 12:00
Surface:     granola
Evidence:    not_li2fflggmohl75; audit 05 row 58, NONE
Entity:      Brooks Stevens
Program:     Bathroom Locks
Counterparty: Tom Keegan, Jon Lake, Tact
What:        We owe the Bathroom Locks requirements and numbers. Due as summarised: first week of December. Not sent at read time.
Kind:        promise.made
Weight:      commitment
Route:       loop-tracker
Confidence:  low, summary date, no transcript
```

```
### EV-BACKFILL-016
When:        2026-12-01 14:30
Surface:     granola
Evidence:    not_worzi5s61sea7u; audit 05 row 31, NONE
Entity:      Vault
Program:     Vault Aftermarket
Counterparty: Jen Foote, Slate Auto
What:        Airflow CAD review with Slate's chief engineer and a wrap team session, both for Slate to set up. Timing as summarised: before year end. Neither on the calendar through 2027-01-16.
Kind:        meeting.needs-scheduling
Weight:      commitment
Route:       calendar-keeper, loop-tracker
Confidence:  low, summary date, no transcript
```

```
### EV-BACKFILL-017
When:        2026-12-03 11:00
Surface:     granola
Evidence:    not_vjp829wg5adi37; audit 05 row 53, NONE
Entity:      Vault
Program:     Vault Aftermarket
Counterparty: Kipp Podlewski, Elevate Performance Group
What:        Slate contract review call. Timing as summarised: 12/07 or 12/08. Owner not stated. Not on the calendar.
Kind:        meeting.needs-scheduling
Weight:      commitment
Route:       calendar-keeper, ops-lead
Confidence:  low, owner not stated
```

```
### EV-BACKFILL-018
When:        2026-11-12 11:00
Surface:     granola
Evidence:    not_5q1muj2md9gavr; audit 05 row 61, NONE
Entity:      Brooks Stevens
Program:     none
Counterparty: Kent Solberg
What:        We owe a three-way call with Kent Solberg and Joe. No date stated. No booking and no message found after 11/12.
Kind:        meeting.needs-scheduling
Weight:      commitment
Route:       calendar-keeper, loop-tracker
Confidence:  low, which Joe cannot be established; name as written in summary
```

```
### EV-BACKFILL-019
When:        2026-11-20 11:30
Surface:     granola
Evidence:    not_i8gfcn71vnwncv; audit 05 row 40, ANY
Entity:      Brooks Stevens
Program:     Saddlebag Refresh and QTM Fairing
Counterparty: Russell Barnett, Harley-Davidson
What:        Reconnect agreed for the week of 11/30. HubSpot next step now says a call the week of 7 December. No calendar event through 2027-01-16.
Kind:        meeting.needs-scheduling
Weight:      commitment
Route:       calendar-keeper
Confidence:  medium, AI summary, no transcript
```

```
### EV-BACKFILL-020
When:        2026-11-24 09:30
Surface:     granola
Evidence:    not_rh9g4qw6gdn2gj; audit 05 row 43, NONE
Entity:      Brooks Stevens
Program:     Masen / KAES
Counterparty: Eric Peterson, Brooks Butler (kochcc.com)
What:        Schedule said to be: ship mid January 2027, install late January or early February, site kickoff the week of 11/30. Not on the calendar. HubSpot close date is the PO date.
Kind:        date.moved
Weight:      intention
Route:       ops-lead, board-recorder, calendar-keeper
Confidence:  low, summary figure, no transcript
```

```
### EV-BACKFILL-021
When:        2026-12-01 14:30
Surface:     granola
Evidence:    not_worzi5s61sea7u; audit 05 row 29, NONE
Entity:      Vault
Program:     Vault Aftermarket
Counterparty: Jen Foote, Slate Auto
What:        Vault launch said to be targeted for mid to late March 2027. Slate accessory financing at purchase said to start after February. No date on any deal, board item or calendar.
Kind:        date.moved
Weight:      intention
Route:       ops-lead, board-recorder
Confidence:  low, summary figure, no transcript
```

```
### EV-BACKFILL-022
When:        2026-12-01 14:30
Surface:     granola
Evidence:    not_worzi5s61sea7u; audit 05 row 30, NONE
Entity:      Vault
Program:     Vault Aftermarket
Counterparty: Jen Foote, Slate Auto
What:        Hood reskin approach confirmed: OEM steel structure with a Vault plastic skin. Sprint 4.4 Vault subitems are copies of Sprint 4.3 and none names it.
Kind:        decision.made
Weight:      commitment
Route:       ops-lead, board-recorder
Confidence:  medium, AI summary, no transcript
```

```
### EV-BACKFILL-023
When:        2026-12-02 10:30
Surface:     granola
Evidence:    not_w7w8ayweuglops; audit 05 row 36, NONE
Entity:      Brooks Stevens
Program:     Plow Platform PH1 IDEA
Counterparty: Steve Weir, Parts Unlimited
What:        MSA still unresolved on IP ownership. Firm position stated as work for hire. No record.
Kind:        decision.made
Weight:      intention
Route:       ops-lead
Confidence:  medium, AI summary, no transcript
```

```
### EV-BACKFILL-024
When:        2026-11-23 10:30
Surface:     granola
Evidence:    not_8kfah5rf039usm; audit 05 row 11, NONE
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 0
Counterparty: Tyler Hurd, Joe Bird, SUM Hydration
What:        Brooks Stevens PDM is the single source of truth for SUM. Scope changes are documented in writing, both ways. No decision record.
Kind:        decision.made
Weight:      commitment
Route:       ops-lead
Confidence:  medium, AI summary, no transcript
```

```
### EV-BACKFILL-025
When:        2026-12-03 13:00
Surface:     granola
Evidence:    not_54kcaqj1tlq16f; audit 05 row 16, NONE
Entity:      Brooks Stevens
Program:     SUM Hydration Phase 0
Counterparty: Khaled Sharaf, Quanttronix
What:        Quanttronix rate to move with who keeps production. Numbers to be presented jointly. Intent to formalize the partnership. No record.
Kind:        decision.made
Weight:      intention
Route:       ops-lead
Confidence:  medium, AI summary, no transcript
```

```
### EV-BACKFILL-026
When:        2026-12-02 09:00
Surface:     granola
Evidence:    not_99rc3c8qpevifb; audit 05 row 66, NONE
Entity:      Brooks Stevens
Program:     MicroLumix
Counterparty: MicroLumix
What:        MicroLumix 2027 work discussed as a flat monthly retainer. HubSpot 'MicroLumix - Fractional ID Renewal - November 2026' last modified 10/16, close date 2026-10-31.
Kind:        decision.made
Weight:      intention
Route:       ops-lead, crm-recorder
Confidence:  medium, AI summary, no transcript; internal meeting
```

```
### EV-BACKFILL-027
When:        2026-11-23 09:30
Surface:     granola
Evidence:    not_74nv3tjp2ggjr5; audit 05 row 46, NONE
Entity:      Vault
Program:     Vault Aftermarket
Counterparty: Randy Kress, LeTourneau Plastics
What:        Body panel materials said to be: A-side acrylic-capped ABS about 250 mil, B-side utility black ABS about 125 mil. No spec record.
Kind:        decision.made
Weight:      intention
Route:       ops-lead, board-recorder
Confidence:  low, summary figure, no transcript
```

```
### EV-BACKFILL-028
When:        2026-12-03 12:02
Surface:     granola
Evidence:    not_gfh17epbnvwus1; audit 05 row 18, NONE
Entity:      Brooks Stevens
Program:     none
Counterparty: internal
What:        Contingency for firm operations discussed, tied to a client payment outcome on 12/04. Detail stays in the note.
Kind:        decision.made
Weight:      intention
Route:       ops-lead (restricted)
Confidence:  medium, AI summary, no transcript
```

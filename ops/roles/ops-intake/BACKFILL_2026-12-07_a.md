# Intake ledger, backfill 2026-12-03 to 2026-12-07, part a

MODE: SHADOW, level A0. Run once by hand. Every read was read-only. Nothing was created, changed, sent, moved or marked read in any system. Part a holds the header and events 001 to 020. Part b holds events 021 to 047.

**Window.** 2026-12-03 00:00 to 2026-12-07 18:00 US Central. **Read** 2026-12-07 18:10 to 18:16 US Central. No watermark existed. The window was given by the Operations Lead.

**Sources confirmed at read time.** Mailbox: the President's, `brooksstevens.com`. DocuSign: the connected account is the Vault identity (account `8ba0a022`), not Brooks Stevens. HubSpot portal 242861478. Calendly: the user resolved, page last changed 2026-11-23 19:04. Xero: Brooks Stevens Inc. Monday: one board read.

**Evidence ids.** Mail ids are the last nine characters of the message id: `S:` Sent Items, `I:` Inbox. `C:` is a calendar event id tail. `not_` is a Granola note. Teams and HubSpot ids are whole.

## Counts

In equals E plus N plus H plus R plus U. E carried by an event. N noise by rule. H held class. R record change listed. U not classified.

| Surface | In | E | N | H | R | U | Status |
|---|---|---|---|---|---|---|---|
| Sent Items | 31 | 28 | 1 | 2 | 0 | 0 | Reconciled. All 31 read |
| Inbox | 311 | 92 | 58 | 3 | 0 | 158 | PARTIAL. 49 read one by one |
| Junk, Deleted Items | not read | | | | | | NOT READ |
| Calendar, window | 14 | 11 | 2 | 1 | 0 | 0 | Reconciled. Next 14 days not read |
| Teams chats | 18 | 8 | 1 | 8 | 0 | 1 | PARTIAL. Nothing before 2026-12-04 09:02 was paged. The connector gives no total |
| Teams channels | | | | | | | UNREACHABLE. 403, `Team.ReadBasic.All` missing |
| Granola | 10 | 9 | 0 | 1 | 0 | 0 | Reconciled. Headers only |
| DocuSign, Vault account | 0 | | | | | | Reconciled at zero for that account only |
| Calendly | 0 | | | | | | Reconciled at zero |
| HubSpot contacts created | 9 | 9 | 0 | 0 | 0 | 0 | Reconciled |
| HubSpot companies created | 5 | 5 | 0 | 0 | 0 | 0 | Reconciled |
| HubSpot deals modified | 13 | 0 | 0 | 0 | 13 | 0 | Listed below. Forms not read |
| Monday | 20 | 0 | 0 | 0 | 20 | 0 | PARTIAL. One board of 413 |
| Xero invoices issued | 2 | 2 | 0 | 0 | 0 | 0 | PARTIAL. Payments and bills not read |
| OneDrive `_INBOX`, Miro | not read | | | | | | NOT READ |

**Inbox detail.** E: 37 read, plus 55 event registrations placed by exact sender count. N by rule: `marketing` 45 (6 read, 39 placed by sender pattern and not read), `system-notify` 7 (1 read), `event-reminder` 3 (1 read), `self-copy` 1, `misdirected` 1, `non-commercial` 1. H: creditor 3. U: 21 from a known sender class and not read (client 3, internal 5, personal-address 3, payroll vendor 1, a client's second message 1, automated senders 8), and 137 with no class established. The connector returns about 1.4KB a message and 25 a page, and this run did not page all 311. The Inbox is not quiet and not complete.

**Other N.** Sent: `non-commercial` 1. Calendar: `self-block` 2. Teams: `chatter` 1.

## Top of ledger

- EV-014. Card declined on a Microsoft invoice. The second notice says services suspend in one day.
- EV-012. Lookalike domain `cadenceinc.net`, imitating `cadenceinc.com`.
- EV-047. Lookalike domain `sumnhydraton.com` still on record as a HubSpot company.
- EV-025. Two registrar support transcripts, unread.
- EV-001. Verified signature request, two reminders unread.
- EV-033 and EV-039. A contract amendment moving by mail attachment, unsigned.
- Held class, creditor and lender: 5 items in the window. A lender is same-morning by rule. No content carried.

## Held counts

| Class | Surface | Count |
|---|---|---|
| Creditor and lender | mail | 5: 3 received, 2 sent |
| Partner-private | teams 8, granola 1, calendar 1 | 10 |
| Personal | granola | 1, EV-028 |

HR and payroll: EV-006 and EV-023 exist with the class and no detail.

## Unrouted

Caruso Ventures (two people, entity not evident). T.Hoke, Inc. at a personal address. Angry Bovine and Jett Development Group (who introduced them was not read). Elevate Performance Group (one meeting, three entities). The registrar account (which entity's domain). 56 event registrants.

## Record changes seen

Listed for the system's own recorder. Not compared with mail.

- HubSpot deal 379270435574 created 2026-12-05 20:37: "[GAP] Masen - Continuous Engagement Beyond Discrete Scopes", amount 0, stage `appointmentscheduled`.
- Deal 342388677346, Masen KAES Assembly and Test, closed won, $5,000, close date 2026-12-03. Modified 2026-12-05 20:38.
- Deal 339869839066, Sum Hydration Phase 0, closed won, $25,000. Modified 2026-12-07 11:26.
- Deal 355194902230, Brewer Althea, `qualifiedtobuy`. Modified 2026-12-07 11:36.
- Deal 213215897285, Ford, $30,000, `appointmentscheduled`, close date 2026-12-31. Modified 2026-12-07 08:10.
- Deal 342470305491, Masen Receiving and Storage Renewal, $6,000, `qualifiedtobuy`, close date 2026-10-31. Modified 2026-12-03 14:06.
- Seven more Masen deals modified together at 2026-12-03 13:41.
- Monday board 18394182651: 20 entries, 2026-12-07 09:29:12 to 09:30:39, one user, through the Monday MCP flow. 19 column updates on 8 items, 1 group rename. Values not read. No entry 2026-12-03 to 2026-12-06 on this board.

## Dark surfaces

Teams channels. Teams and Granola transcripts. Phone calls and text messages. In-person and shop-floor conversations. Other people's mailboxes and the shared accounting mailbox. The Brooks Stevens DocuSign account. Bank statement lines. Paper mail. Claude project chats. LinkedIn messages.

## Kinds that did not fit

A request the firm made (EV-004, EV-027): `promise.received`, confidence lowered. Registration for the firm's own event (EV-044): `contact.new`, low. Board and CRM edits: listed as record changes, no event.

## Events 001 to 020

### EV-2026-12-07-001
When:        2026-12-03 03:52
Surface:     mail
Evidence:    I:H03MdAAA= (12-03 03:52), I:J7PHcAAA= (12-06 03:46)
Entity:      Brooks Stevens
Program:     none
Counterparty: Sara Kahl, PPG Retirement, through docusign.net
What:        Signature request open: SECURE 2.0 Plan Amendment. Two reminders in the window, both unread.
Kind:        obligation.notice
Weight:      intention
Route:       obligations-keeper, calendar-keeper, records-clerk
Confidence:  medium. Sender is the signing service and the requester is a known counterparty. The envelope is not in the connected DocuSign account. Deadline not in what was read. Audit 04 carries 2026-12-31.

### EV-2026-12-07-002
When:        2026-12-03 08:20
Surface:     mail
Evidence:    I:H03MtAAA= (08:20), I:H03NfAAA= (13:40), S:H1FprAAA= (14:05)
Entity:      Brooks Stevens
Program:     Masen, KAES Assembly and Test
Counterparty: Eric Peterson and Brooks Butler, Koch
What:        Client says the purchase order is issued (13:40) after an earlier go-ahead (08:20). We thank them (14:05). The PO document was not in the mail read.
Kind:        agreement.signed
Weight:      intention
Route:       records-clerk, crm-recorder, ops-lead, board-recorder, books-recorder, obligations-keeper, calendar-keeper
Confidence:  medium. A mail says a PO exists. The PO was not seen. The number MAS-PO1952 comes from our invoice of 12-07.

### EV-2026-12-07-003
When:        2026-12-03 09:00
Surface:     granola
Evidence:    not_hy0lft3ouv0cww, C:lb7MMAABA=
Entity:      Brooks Stevens
Program:     none
Counterparty: internal team
What:        Morning standup held. Note headers: a meeting with an investor group, MicroLumix update, HoldCo OS timesheet demo. Body not read.
Kind:        meeting.held
Weight:      intention
Route:       meeting-scribe
Confidence:  high

### EV-2026-12-07-004
When:        2026-12-03 10:16
Surface:     mail
Evidence:    S:H1FplAAA=
Entity:      Vault
Program:     Vault tire cart
Counterparty: Derek Harrington, Mechanical Industries
What:        Tire cart design sent to the supplier with an attachment, asking for a quote. The HubSpot logging address was on BCC.
Kind:        promise.received
Weight:      intention
Route:       loop-tracker, records-clerk
Confidence:  low. We asked. No promise to quote was read. No kind exists for a request we made.

### EV-2026-12-07-005
When:        2026-12-03 11:00
Surface:     granola
Evidence:    not_vjp829wg5adi37, C:AIhyMU4QAA
Entity:      Vault
Program:     none
Counterparty: Kipp Podlewski, Elevate Performance Group
What:        Meeting held. Note headers: Vault design and supplier, go-to-market, funding and equity, a water fountain DFM project, Slate contract review, his engagement structure. Body not read.
Kind:        meeting.held
Weight:      intention
Route:       meeting-scribe
Confidence:  medium. Headers span Vault, Slate and a Brooks Stevens project. Entity is the first named.

### EV-2026-12-07-006
When:        2026-12-03 12:15
Surface:     mail
Evidence:    I:H03NRAAA=
Entity:      Brooks Stevens
Program:     none
Counterparty: ADP TotalSource
What:        Benefits invoice payment instructions arrived. Payment is by wire. Class: payroll and banking detail, not carried.
Kind:        bill.due
Weight:      commitment
Route:       books-recorder, records-clerk
Confidence:  medium. Amount and due date were not carried. One more message from this vendor in the window was not read.

### EV-2026-12-07-007
When:        2026-12-03 13:00
Surface:     granola
Evidence:    not_54kcaqj1tlq16f, C:AIhyLLvAAA, S:H1FpkAAA= (invite, 09:07)
Entity:      Brooks Stevens
Program:     Sum Hydration, Phase 0
Counterparty: Khaled Sharaf, Quanttronix
What:        Meeting held with the EE subcontractor. Note headers: scope creep signals, IP and Gerber ownership, the CES breakfast, partnership. Body not read.
Kind:        meeting.held
Weight:      intention
Route:       meeting-scribe
Confidence:  high

### EV-2026-12-07-008
When:        2026-12-03 13:18
Surface:     mail
Evidence:    S:H1FpqAAA= (13:18), I:H03NqAAA= (15:10), I:H03NvAAA= (15:21), I:H03ORAAA= (12-04 08:27)
Entity:      Brooks Stevens
Program:     Sum Hydration, Phase 0
Counterparty: Tyler Hurd and Joe Bird, Sum Hydration
What:        We asked the client to give the EE subcontractor access to the EasyEDA design files. The client replied twice and sent an access link on 12-04 08:27.
Kind:        document.arrived
Weight:      intention
Route:       records-clerk
Confidence:  medium. A link, not a file.

### EV-2026-12-07-009
When:        2026-12-03 15:08
Surface:     mail
Evidence:    I:H03NoAAA=
Entity:      Brooks Stevens
Program:     Sum Hydration, Phase 0
Counterparty: Tyler Hurd, Sum Hydration
What:        Client answers our questions: bill of materials, the NSF wetted column, flow schematics.
Kind:        client.feedback
Weight:      intention
Route:       board-recorder, ops-lead, loop-tracker
Confidence:  medium. Read from the connector's summary, not the full body.

### EV-2026-12-07-010
When:        2026-12-03 16:00
Surface:     calendar
Evidence:    C:KU5a0AABA=
Entity:      Brooks Stevens
Program:     none
Counterparty: Silas and Stone, Strickland Motor Co
What:        Meeting on the calendar, organised by the design lead, shown tentative. Calendar only. No note and no mail found.
Kind:        meeting.held
Weight:      intention
Route:       meeting-scribe
Confidence:  low. Whether it was held cannot be established. Routing rule: never an opportunity.

### EV-2026-12-07-011
When:        2026-12-03 17:00
Surface:     calendar
Evidence:    C:AIf_e9eAAA, not_inkqslqkljis7s (ad hoc note, 18:40)
Entity:      unknown
Program:     none
Counterparty: Caruso Ventures
What:        Open house in Boulder on the calendar, no attendees listed. An ad hoc note at 18:40 is titled as a building tour. Body not read.
Kind:        meeting.held
Weight:      intention
Route:       meeting-scribe
Confidence:  medium. The counterparty comes from the follow-up mail of 12-05 (EV-029). Entity not evident.

### EV-2026-12-07-012
When:        2026-12-03 17:11
Surface:     mail
Evidence:    S:H1FpuAAA=, HubSpot contact for sales@cadenceinc.com and company 376868013814, both created 17:11
Entity:      Brooks Stevens
Program:     none
Counterparty: cadenceinc.net, a lookalike of cadenceinc.com
What:        We told the real company that RFQ91027 is being sent in its name from the lookalike domain. The RFQ itself is not in the Inbox for this window. The report was on BCC to HubSpot, which created a contact and a company from it.
Kind:        security.notice
Weight:      intention
Route:       obligations-keeper, ops-lead, crm-recorder, loop-tracker
Confidence:  high

### EV-2026-12-07-013
When:        2026-12-03 17:17
Surface:     mail
Evidence:    I:H03N3AAA= (17:17), S:H1FptAAA= (17:04), S:H1FpvAAA= (17:31)
Entity:      Brooks Stevens
Program:     Sum Hydration, Phase 1
Counterparty: Tyler Hurd, Sum Hydration
What:        In reply to our payment schedule, the client says investors are expected to fund the full program and the Phase 1 start payment, roughly 20 to 30k in his words, is unlikely by 2026-12-18. We acknowledge at 17:31.
Kind:        date.moved
Weight:      intention
Route:       board-recorder, ops-lead, loop-tracker
Confidence:  high

### EV-2026-12-07-014
When:        2026-12-03 17:35
Surface:     mail
Evidence:    I:H03N4AAA= (12-03 17:35, unread), I:J7PHwAAA= (12-06 18:09)
Entity:      Brooks Stevens
Program:     none
Counterparty: Microsoft
What:        Card declined on invoice G200597491, reason given insufficient funds. The 12-06 notice says services will be suspended in one day. Two notices, one event.
Kind:        payment.failed
Weight:      commitment
Route:       books-recorder, ops-lead
Confidence:  high. Amount not carried from these two notices. Audit 04 carries $155.10. Whether it was paid or suspended after 12-06 cannot be established.

### EV-2026-12-07-015
When:        2026-12-03 18:02
Surface:     mail
Evidence:    I:H03N6AAA= (18:02), S:H1FpwAAA= (18:26)
Entity:      Brooks Stevens
Program:     Sum Hydration, Phase 0
Counterparty: Joe Bird, Sum Hydration
What:        Client proposes how to settle the payment lost to wire fraud and says a banking attorney reviewed it. We reply that it looks agreeable and we will confirm.
Kind:        request.received
Weight:      intention
Route:       loop-tracker
Confidence:  high

### EV-2026-12-07-016
When:        2026-12-04 08:38
Surface:     mail
Evidence:    S:H1FpxAAA= (08:38), I:H03OwAAA= (13:10)
Entity:      Brooks Stevens
Program:     Sum Hydration, Phase 0
Counterparty: Joe Bird and Tyler Hurd, Sum Hydration
What:        We accept the split in writing: $6,250 next week, the $12,500 Gate 0 balance on 2026-12-18, the remaining $6,250 only if funds are recovered. Bank details to be given by phone. The client confirms at 13:10.
Kind:        decision.made
Weight:      commitment
Route:       ops-lead
Confidence:  high

### EV-2026-12-07-017
When:        2026-12-04 08:38
Surface:     mail
Evidence:    S:H1FpxAAA=
Entity:      Brooks Stevens
Program:     Sum Hydration, Phase 0
Counterparty: Sum Hydration
What:        The accepted terms set two payment dates: $6,250 in the week of 2026-12-07 and $12,500 on 2026-12-18. The Xero read of invoices issued 2026-12-01 to 2026-12-07 returned 84141 and 84142 only.
Kind:        invoice.due
Weight:      commitment
Route:       books-recorder, crm-recorder, board-recorder, loop-tracker
Confidence:  high

### EV-2026-12-07-018
When:        2026-12-04 09:00
Surface:     calendar
Evidence:    C:lb7MMAABA=, Teams message 1796396523111 (09:02, dropped as `chatter`)
Entity:      Brooks Stevens
Program:     none
Counterparty: internal team
What:        Morning standup on the calendar. Calendar only. No note found.
Kind:        meeting.held
Weight:      intention
Route:       meeting-scribe
Confidence:  low. Whether it was held cannot be established.

### EV-2026-12-07-019
When:        2026-12-04 12:07
Surface:     mail
Evidence:    I:H03OpAAA= (12:07), S:H1FpyAAA= (13:11), I:H03O0AAA= (14:13), I:H03O2AAA= (14:18)
Entity:      Brooks Stevens
Program:     Sum Hydration, Phase 0
Counterparty: Tyler Hurd, Sum Hydration
What:        Client asks how to upload CAD to the DDM. We promise instructions (13:11), no date stated. Our engineer replies on SolidWorks files (14:13). The client says he will hold off (14:18).
Kind:        promise.made
Weight:      commitment
Route:       loop-tracker
Confidence:  high

### EV-2026-12-07-020
When:        2026-12-04 13:00
Surface:     calendar
Evidence:    C:AIhyLlowAA, I:H03NyAAA= (acceptance, 12-03 16:16), I:H03O4AAA= (15:01), I:H03O7AAA= (15:39)
Entity:      Brooks Stevens
Program:     Sum Hydration, Phase 0
Counterparty: Tyler Hurd, Jason Hejna and Joe Bird, Sum Hydration. Khaled Sharaf, Quanttronix
What:        EE review between the client, the EE subcontractor and our engineer. The invite says the mailbox owner would likely be absent. No note found. The client writes afterwards at 15:01 and 15:39. The subcontractor's minutes are EV-026.
Kind:        review.held
Weight:      intention
Route:       meeting-scribe, board-recorder
Confidence:  medium. Held is read from the client's mail after the slot, not from a note.

Audit: internal, not blocking. Self-check on SKILL.md section 7: fail on two boxes (Inbox, Teams and Monday are PARTIAL; no watermark written in a backfill). Sampled weekly by auditor. Continues in part b.

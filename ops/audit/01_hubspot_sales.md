# Audit 01: HubSpot and sales records

Scope: how sales and CRM work at Brooks Stevens Inc is recorded today, and what happened in the real world that never reached HubSpot.
Method: read-only. Nothing was created, changed, sent or scheduled in any system.

## Sources and read times

Every number in this file carries one of these tags. The tag is its source and its read time.

| Tag | Source | Read time (US Central) |
|---|---|---|
| [HS] | HubSpot portal 242861478, through the HubSpot connector (SQL counts and record search) | 2026-12-07, 17:46 to 17:58 CST |
| [OL-S] | Outlook Sent Items of michael.hopkins@brooksstevens.com, messages dated 2026-11-16 00:00 CST onward. All 208 results were paged. Subject, recipients and the first lines of each body were read. Full bodies and attachments were not. | 2026-12-07, 17:46 to 17:58 CST |
| [OL-C] | Outlook calendar of the same mailbox, 2026-11-16 to 2026-12-07. All 82 events were paged. | 2026-12-07, 17:46 to 17:58 CST |
| [ZP] | Zapier connector, list of next-generation workflows | 2026-12-07, about 17:56 CST |
| [CTX] | Context supplied with the task, not re-measured | n/a |

Windows used: "21 days" = 2026-11-16 to 2026-12-07. "30 days" = since 2026-11-07. "60 days" = since 2026-10-08. "90 days" = since 2026-09-08.

A fact that changes how every row below should be read: an internal email sent on 2026-11-23 says an outside party had access to Michael's mailbox from 2026-11-15 [OL-S]. The end date of that access cannot be established (the preview was cut off). Sent Items between 2026-11-16 and 2026-11-20 contain payment-instruction messages in the Sum Hydration threads, including 5 messages addressed to a lookalike domain (sumnhydraton.com) [OL-S]. Who wrote those messages cannot be established from Sent Items.

---

## 1. What the system holds

### Objects

| Object | Count | Tag |
|---|---|---|
| Deals, all | 132 | [HS] |
| Deals, open | 60 | [HS] |
| Deals, Closed Won | 30 ($491,300) | [HS] |
| Deals, Closed Lost | 42 ($1,660,000) | [HS] |
| Contacts | 375 | [HS] |
| Companies | 178 | [HS] |
| Tickets | 0 (a Support Pipeline exists with 4 stages) | [HS] |
| Custom objects | 0 | [HS] |
| Notes | 127 | [HS] |
| Meetings | 401 | [HS] |
| Calls | 10 | [HS] |
| Lists (segments) | 1, named "Filtered contacts" | [HS] |
| Owners | 3: Michael Hopkins (active), Marc McAllister (active), George Konstantakis (inactive) | [HS] |

The known context said roughly 19 of 58 open deals had no company as of August [CTX]. HubSpot today shows 20 of 60 [HS]. Both are reported. The gap did not close.

### Pipeline and open deals by stage

One pipeline, "Deals pipeline" [HS].

| Stage | Probability | Open deals | Amount |
|---|---|---|---|
| Opportunity | 10% | 30 | $906,750 |
| Appointment Scheduled | 20% | 5 | $66,000 |
| Qualified To Buy | 40% | 9 | $196,875 |
| Proposal Presentation | 60% | 12 | $1,201,000 |
| Decision Makers Bought-In | 80% | 3 | $42,375 |
| Contract Sent | 90% | 1 | $153,900 |
| Closed Won | 100% | 30 | $491,300 |
| Closed Lost | 0% | 42 | $1,660,000 |

All rows [HS]. Open total: 60 deals, $2,566,900. The Opportunity stage is a holding pen with placeholder amounts [CTX].

### Field population on the 60 open deals

| Field | Result | Tag |
|---|---|---|
| Associated company | 20 of 60 have none | [HS] |
| Associated contact | 38 of 60 have none | [HS] |
| Next step (hs_next_step) | 43 of 60 empty. Of the 17 filled, 13 hold instructions dated August 2026, 3 (Harley-Davidson) are current, 1 says "None" | [HS] |
| Close date | 27 of 60 are in the past. 3 are empty | [HS] |
| Amount | 3 empty. 8 are $0 (5 of those are "[GAP]" placeholder deals) | [HS] |
| Last activity (notes_last_updated) | 33 of 60 empty | [HS] |
| hs_last_sales_activity_timestamp | Returned no value for any of the 60. Whether the field is truly empty or not exposed to the connector cannot be established. NOT MEASURED | [HS] |
| Stage | 60 of 60 filled | [HS] |

For 11 of the 20 no-company deals the company already exists in HubSpot and only the link is missing: Slate (2 deals), LeTourneau Plastics, Highline Warren, Trek Bikes, Harley-Davidson (2 deals), Obsidian (2 deals), Masen, Alion [HS]. The Obsidian and Alion company records were not searched by name. For those 3 deals, company existence is NOT MEASURED.

Correction to the line above: confirmed existing companies are Slate, LeTourneau Plastics, Highline Warren, Trek Bikes, Harley-Davidson and Masen (stored under the domain kochcc.com). That covers 8 of the 20 no-company deals [HS].

### Freshness of the 60 open deals

| Measure | Result | Tag |
|---|---|---|
| Last modified on or before 2026-08-15 | 25 of 60 | [HS] |
| Close date in the past | 27 of 60 | [HS] |
| No company | 20 | [HS] |
| No contact | 38 | [HS] |
| No next step | 43 | [HS] |
| Deals created in the last 30 / 60 / 90 days | 3 / 4 / 5 | [HS] |
| Deals modified in the last 30 / 60 / 90 days | 23 / 36 / 48 (open and closed) | [HS] |

### The worst 15 open deals

Ranked by oldest last-modified date, then by how many gaps stack up. All values [HS].

| # | Deal | Stage | Amount | Close date | Last modified | Gaps |
|---|---|---|---|---|---|---|
| 1 | Slate accessories sourcing support | Opportunity | $45,000 | 2026-11-30, past | 2026-08-10 | no company, no contact, next step dated August |
| 2 | Direct Supply Retainer Project | Opportunity | $24,000 | 2026-09-30, past | 2026-08-12 | next step holds a "kill gate" of 8/26 that passed with no change |
| 3 | Trek Design Intelligence Discussion | Opportunity | none | 2026-09-30, past | 2026-08-14 | no company, no contact, no amount |
| 4 | Highline-Warren ECN & Print Support Renewal | Opportunity | $45,000 | 2026-10-31, past | 2026-08-14 | no company, no contact |
| 5 | LeTourneau Plastics Reverse Engineering CAD Package | Qualified To Buy | $20,000 | 2026-09-30, past | 2026-08-15 | no company, no contact |
| 6 | George M Wiring Caddy Prototype CAD | Decision Makers Bought-In | $7,500 | 2026-10-31, past | 2026-08-15 | no company, no contact, sits at 80% |
| 7 | Venture Studio Pilot Cohort 1, Startup 2 of 3 | Opportunity | $75,000 | 2026-10-31, past | 2026-08-15 | no company, no activity ever |
| 8 | Venture Studio Pilot Cohort 1, Startup 3 of 3 | Opportunity | $75,000 | 2026-10-31, past | 2026-08-15 | no company, no activity ever |
| 9 | DI Advisory Retainer 1 | Opportunity | $48,000 | 2026-11-30, past | 2026-08-15 | no company, no contact, no activity ever |
| 10 | MicroLumix Renewal December 2026 | Qualified To Buy | $14,875 | 2026-11-30, past | 2026-08-15 | no contact. December work is already being invoiced (see section 3) |
| 11 | Turn 14 Distribution First Deliverable | Opportunity | $4,000 | 2026-11-30, past | 2026-08-15 | no contact, no activity ever |
| 12 | Grote Industries Pilot Requote | Opportunity | $12,500 | 2026-11-30, past | 2026-08-15 | no contact, no activity ever |
| 13 | Waldoch Crafts Design Language Sprint | Opportunity | $4,500 | 2026-10-31, past | 2026-08-15 | no contact, no activity ever |
| 14 | Studebaker / Epic Motor Car '65 Hawk | Opportunity | $12,500 | 2026-10-31, past | 2026-08-15 | no contact, no activity ever |
| 15 | Sum Hydration Phase 1 Engineering Validation (EVT) | Proposal Presentation | $145,000 | 2026-10-15, past | 2026-09-01 | no contact, no next step, while the client is live in Phase 0 |

Three more that matter because of size or stage [HS]:
- Ferris Contractor Ready Rigid-Frame Mower Series. Contract Sent (90%), $153,900, close date 2026-12-15, last modified 2026-10-15, last activity 2026-09-11. The next step still reads "STALLED ON US" with August dates.
- LeMans Plow Platform PH1 IDEA. Qualified To Buy, $34,000, close date 2026-09-25 (past), no contact, last modified 2026-09-24. Michael's email of 2026-11-19 says Phase 1 is approved (section 3).
- MicroLumix Renewal November 2026. Decision Makers Bought-In, $14,875, close date 2026-10-31 (past), last modified 2026-10-16. November work was invoiced weekly (section 3).

---

## 2. How records get written today

Four writers exist. None of them runs on its own judgment. Each fires only when Michael does something.

### Writer A: Claude sessions through the HubSpot connector

HubSpot user 164399227 is "HubSpot connector for Claude" acting for Michael [HS].

| Measure | Result | Tag |
|---|---|---|
| Deals ever created by the connector | 54 of 132. 48 of those in August 2026 | [HS] |
| Deals created since 2026-09-08 | 5. All 5 by the connector. 0 by a person in the HubSpot screen | [HS] |
| Last deal created by hand in the HubSpot screen | August 2026 (2 that month) | [HS] |
| Deal modifications in the last 30 days | 23: connector 14, Michael by hand 9 | [HS] |
| Deal modifications in the last 60 days | 36: connector 20, Michael 15, user 159132007 1 | [HS] |
| Deal modifications in the last 90 days | 48: connector 31, Michael 16, user 159132007 1 | [HS] |

How often: in bursts, when Michael opens a session. Dated examples: 2 Harley-Davidson deals created 2026-12-01. "[GAP] Masen" created and "Masen KAES Assembly and Test" set to Closed Won at 2026-12-06 02:37 to 02:38 UTC, 3 days after the PO email of 2026-12-03 [HS] [OL-S]. Where a session ran, the record is current (Harley-Davidson next step names the week of 7 Dec). Where none ran, the record is from August.

### Writer B: Michael by hand in the HubSpot screen

Used for stage closes and bulk touches, not for new records [HS].
- Sum Hydration Phase 0 set to Closed Won, close date 2026-11-17 05:04 UTC, $25,000.
- Douglas Dynamics Walk-Behind Sweeper Redesign set to Closed Lost, 2026-11-17, $32,000.
- About 8 Masen deals touched in one bulk action at 2026-12-03 19:41 UTC.
- Notes: the last note in the portal was created 2026-09-01 12:57 UTC. Notes in the last 30 / 60 / 90 days: 0 / 0 / 0.
- Calls: last created October 2025. Calls in the last 30 / 60 / 90 days: 0 / 0 / 0.
- Tasks: last created August 2026 (38, by the connector). Tasks in the last 30 / 60 / 90 days: 0 / 0 / 0.

### Writer C: email logging from Outlook

Email logging is connected and works, but it is opt-in per message.

| Measure | Result | Tag |
|---|---|---|
| Sent Items in the 21-day window | 208 (includes internal mail and calendar replies; the external-only count was not taken) | [OL-S] |
| Sent Items carrying the HubSpot BCC address | 31 of 208 | [OL-S] |
| Emails in HubSpot timestamped 2026-11-16 or later | 86: 52 outgoing, 34 incoming | [HS] |
| Emails logged, last 30 / 60 / 90 days | 100 / 147 / 221 | [HS] |
| Of which incoming / outgoing | 41 / 59, then 56 / 91, then 95 / 126 | [HS] |

Mechanism, as observed: when Michael turns logging on for a message, the BCC address is added, and HubSpot then logs later replies in that thread in both directions. A message sent without the BCC, in a thread never logged before, does not reach HubSpot.

Side effect: the same mechanism creates contacts and companies with no human check.
- Contacts created in the last 30 days by source: Outlook extension 14, BCC 10, form 1, by hand 0 [HS] (November and December rows; November includes dates from 2026-11-01).
- Companies are auto-created from the email domain: 6 in November, 7 in December so far [HS].
- Result: creditors and a spoofing notice are now CRM contacts and companies. LEAF (created 2026-12-07), Headway Capital (2026-11-23), Cadence (2026-12-03) [HS].
- Result: two contacts and one company exist on the lookalike domain sumnhydraton.com, created 2026-11-20 22:45 UTC by a BCC'd send [HS]. One of them carries the name "Tyler Hurd", the same name as the real contact.

### Writer D: calendar sync

HubSpot creates a meeting record from the Outlook calendar (source "HubSpot Processing").

| Measure | Result | Tag |
|---|---|---|
| Meetings created, last 30 / 60 / 90 days | 4 / 14 / 65 | [HS] |
| Of the 65: calendar sync 35, Calendly 29, connector 1 | | [HS] |
| Latest meeting create date in the whole portal | 2026-11-18 23:54 UTC | [HS] |
| External meeting slots on the calendar in the 21-day window | 28 | [OL-C] |
| Of those, with a HubSpot meeting record | 7 | [HS] |
| Of those, without | 21 | [HS] [OL-C] |

Every calendar meeting whose invitation was created after 2026-11-18 23:54 UTC is absent from HubSpot. The cause cannot be established. The date falls inside the mailbox-incident period, and password and authenticator resets were described in an internal email of 2026-11-23 [OL-S].

Calendly: Calendly-sourced meetings stopped after September 2026 (41 that month, then 0 in October and November) and Calendly-sourced contacts stopped after August 2026 (25 that month, then 0) [HS]. A Calendly booking made on 2026-11-18 for 2026-12-02 (Aidan Renecke) produced no HubSpot contact and no meeting [OL-S] [HS]. The Calendly account itself was not read. NOT MEASURED.

### Other automation

| Item | Finding | Tag |
|---|---|---|
| Synthetic diagnostic contact | Exists by design. michael.hopkins+synthetic@brooksstevens.com, created 2026-10-03 by the form "Design intelligence Diagnostic". Its daily submission count is NOT MEASURED | [HS] |
| Test contact | michael.hopkins+readtest@brooksstevens.com, created 2026-11-12 by a form named "Read" | [HS] |
| Form-created contacts, all time | 3: the two above and one real person (2026-05-14) | [HS] |
| Website contact form | Arrives as an email titled "New Contact Form", not as a HubSpot record. The 2026-11-19 submission (Henry Adams) was forwarded to Ryan by hand and has no HubSpot contact | [OL-S] [HS] |
| Lists | 1 | [HS] |
| Zapier | 0 next-generation workflows. 1 note in HubSpot was created by Zapier in May 2026. Classic Zaps are NOT MEASURED | [ZP] [HS] |
| Hublead | 1 Harley-Davidson contact from September 2025 carries this source. Current state NOT MEASURED | [HS] |
| HubSpot workflows, sequences, forms list, marketing email, campaigns, teams | NOT MEASURED (section 6) | |

---

## 3. Events that happened and were not recorded

Tags: C = commitment (signed document, purchase order, invoice, or money agreed). I = intention (talk, proposal, or interest). A HubSpot deal is an intention, not a commitment [CTX].

Evidence is [OL-S] for emails and [OL-C] for meetings. "What HubSpot shows" is [HS]. All read 2026-12-07, 17:46 to 17:58 CST.

| Date | Counterparty | What happened | Evidence | What HubSpot shows | Missing record | Tag |
|---|---|---|---|---|---|---|
| 11/16 to 11/17 | Sum Hydration (Joe Bird, Tyler Hurd) | MSA and SOW signed and exchanged | Sent "Re: Final Version" 11/16, "MSA and MH CV" 11/17 | Phase 0 deal Closed Won, $25,000. Deal has no note of the signed documents | Note with contract facts on the deal | C |
| 11/23 | Sum Hydration | 90-minute Discovery kickoff, then client visit to the studio | Calendar "SUM Hydration Kick-off: Discovery Phase" | No meeting record | Meeting activity | C |
| 12/02, 12/04, 12/04 | Sum Hydration, with Quanttronix on one | Check-in, EE review, progress review | 3 calendar meetings | No meeting records | 3 meeting activities | C |
| 12/04 | Sum Hydration | Payment split agreed after the wire fraud: $6,250 the following week, $12,500 on December 18, the last $6,250 if funds are recovered | Sent "Wire Fraud Resolution", 2 messages, no BCC | Nothing | Note on deal. Amount at risk is not visible anywhere in the CRM | C |
| 12/07 | Sum Hydration | Redline of Amendment #1 to the MSA sent | Sent "Re: Amendment #1 to the MSA", no BCC | Nothing. Phase 1 EVT deal ($145,000) has close date 2026-10-15, no contact, last modified 2026-09-01 | Email activity. Next step and close date on the Phase 1 deal | I |
| 11/19 | LeMans / Parts Unlimited (Steve Weir) | Michael writes that Phase 1 is approved and asks to kick off 11/30. Steve Weir is the new owner of the program | Sent "Plow Project - PH 1 Kickoff" (logged) | Email logged. PH1 deal still Qualified To Buy, close date 2026-09-25, no contact. Steve Weir contact has 0 deals | Contact link, stage review, close date. A signed MSA or PO was not seen, so this stays I | I |
| 12/02 | LeMans / Parts Unlimited | "Moose Plow Project - Follow Up" meeting | Calendar, organizer Steve Weir | No meeting record | Meeting activity | I |
| 11/19 to 12/03 | Kipp Podlewski, now at Elevate Performance Group | Left Parts Unlimited. 5 meetings with Michael. Mutual NDA in place by 12/02. Agenda names a client DFM project and Vault body panels | Calendar 11/19, 11/20, 11/24, 12/03 and Sent invites. NDA thread logged | New contact auto-created 11/30. Company record has no name. Old Parts Unlimited contact still tied to the LeMans deal. 0 of 5 meetings recorded. No deal | Job-change note, meeting activities, company name. A deal only if Michael says one exists | I |
| 11/24 | Masen / Koch (Eric Peterson, Brooks Butler) | Proposal sent: analyzer build, $5,000 fixed fee, mid-January target | Sent "Analyzer build", 11/25 05:45 UTC, no BCC at send | Deal created 12 days later as Closed Won | The proposal stage never existed in HubSpot | I |
| 11/24 | Masen / Koch | "Masen / KAES project" meeting | Calendar | No meeting record | Meeting activity | I |
| 12/03 | Masen / Koch | PO MAS-PO1952 received | Sent "Analyzer build" thanks (logged) | Closed Won entered 2026-12-06 02:38 UTC by a Claude session, $5,000 | Recorded, 3 days late | C |
| 12/07 | Masen / Koch | Invoice 84142, $2,500 prepayment | Sent, no BCC | Nothing on the deal | Note or activity | C |
| 11/19 | Masen / Koch | Eric asks about an EE role. Michael offers an EE firm | Sent "Storage from November 1" (thread logged) | Emails logged. No deal | Possible new opportunity. Needs Michael's call | I |
| 11/17, 11/20, 11/30, 12/07 | MicroLumix (Chris Hickey and 2 others) | 4 weekly updates and 4 weekly invoices (84137, 84138, 84139, 84141). The 12/07 invoice is 22.0 hours at $175, $3,850 | Sent, none logged | November renewal deal still open at 80%, close date 2026-10-31. December renewal still open at 40%, close date 2026-11-30. Both have no contact | Two stage changes to Closed Won, with invoice numbers as evidence | C |
| 12/07 | MicroLumix | Email on Ryan's visit, year end and 2027 | Sent, no BCC | Nothing. "Renewal H1 2027 (indicative)" deal, $89,250, last modified 2026-08-15 | Email activity, next step on the 2027 deal | I |
| 11/30 | Brown Dog Gadgets (Joshua) | Invoice 84140, $2,500 fixed fee, scope complete | Sent, no BCC | No contact, no company, no deal | Contact, company, and a Closed Won deal. Paid work with no CRM trace | C |
| 12/02 and 12/07 | Tim Calhoun, Powersports Pros | Call on 12/02. On 12/07 Michael sent engagement options for a lock product. Prospect met at SEMA and is ready to fund patent and design work | Calendar block "Tim Calhoun". Sent "Your lock idea: a few ways to start", no BCC | A nameless contact on his personal address from 2025-11-18. No company. No deal. No activity | Contact update, company, deal at Opportunity, 2 activities | I |
| 11/20 | Harley-Davidson (Russell Barnett) | Project discussion on how to define projects for an SOW | Calendar | Meeting recorded. 2 deals created 12/01. Next step current | None. This is the one account kept current | I |
| 11/18 to 11/23 | LeTourneau Plastics (Randy Kress) | DFM questions on multi-piece panels, then a call | Sent "Re: Body kits" x2, no BCC. Calendar 11/23 | Meeting recorded. Emails not. Deal ($20,000) has no company, no contact, last modified 2026-08-15 | Email activities, company and contact links | I |
| 11/18 and 12/01 | Slate (Jen Foote) | November check-in email, then a meeting | Sent 11/18 (logged). Calendar 12/01 | Email logged. Meeting not. "Slate accessories sourcing support" has no company and no contact. Her last name is stored as "Fotte" | Meeting activity, links, name fix | I |
| 11/18 | Douglas Dynamics (Matt Smith) | Sweeper decision confirmed lost. Michael notes Seth has other projects in mind | Sent "Re: Review Rotary Broom Proposal" | Sweeper deal Closed Lost 11/17. Two company records named Douglas Dynamics | No trace of the new-project signal. Duplicate company | I |
| 11/18 | WolfStar Technologies (Tim Hunter), for Michels | Michael advises WolfStar to quote Michels directly at standard rate plus $50 per hour | Sent, no BCC | All Michels deals closed, last touched 2026-08-06 | Note. Whether this earns Brooks Stevens money cannot be established from the preview | I |
| 11/18 to 12/07 | Jay Ferracane (Angry Bovine), Josh Kellogg (Jett Development Group) | 2 meetings, a thread of notes, then an introduction to Jett | Calendar 11/25, 12/02. Sent, 6 or more messages, only the 12/07 one logged | Both contacts and both companies were created on 2026-12-07 22:08 UTC, 3 weeks after the first exchange. No meetings | 2 meeting activities, earlier emails | I |
| 11/25, 12/01 | Mikey Tremblay (Creative Control), Scot Hull (Hull Design) | 2 or 3 meetings, subject "Area51Unlimited" | Calendar and Sent | No contacts, no companies, nothing | Contacts, companies, activities. Nature of the talks cannot be established | I |
| 11/19 | Tact Product Development (Tom Keegan, Jon Lake) | Reconnect meeting | Calendar | Meeting recorded. Jon Lake is not a contact | Contact | I |
| 12/01 to 12/07 | SEMA follow-ups: Max Vandenberg, eMoto Racing Live, Ford (2 people) | Follow-up emails about 4 weeks after SEMA | Sent, all logged | Contacts auto-created without names. sgilmor3@ford.com was created 12/07 while steven.gilmore@ford.com exists since 2025-11-18 with 1 deal. Whether they are the same person cannot be established | Names. Duplicate check | I |
| 12/03 and 12/06 | Caruso Ventures (Noah, Spencer) | Open house in Boulder, then a thank-you | Calendar. Sent (logged) | Contacts auto-created without names. No meeting | Names | I |
| 12/07 | Thomas Hoke | Arranging an in-person meeting in Denver on 12/08 | Sent x2, no BCC | Contact exists, last activity 2026-05-13 | Email activity | I |
| 12/01 | Chris Whyte (Kodu) | Co-hosting a CES breakfast, invite list | Sent, no BCC | No contact | Contact | I |
| 12/07 | Design Core (Kevin Gilboe) | CES catch-up call | Calendar | Contact exists, last activity 2026-08-05. No meeting | Meeting activity | I |
| 12/07 | Mechanical Industries (Derek Harrington) | Supplier meeting for Vault | Calendar | No meeting. Email thread logged | Meeting activity. Supplier, not a sale | I |
| 11/19 | Henry Adams (case.edu) | Website contact form | Sent "New Contact Form", forwarded to Ryan | No contact | Contact and inbound note | I |
| 11/19, 11/26, 12/03 | Strickland Motor Co | Weekly meeting | Calendar | 3 meetings recorded. No deal | None. Correct. Unpaid advisory, NOT an opportunity [CTX] | n/a |
| 8 dates | Unknown people: "Call Floyd", "Perry Evans - Coffee", "Eric", "Call Eric", "Lunch with Ryan Lewis", "Call Anthony", and 2 more | Calls and meetings held as calendar blocks with no attendee | Calendar | Cannot be matched | Cannot be established without Michael | n/a |

Totals for the window: 28 external meeting slots, 21 not in HubSpot [OL-C] [HS]. 208 sent messages, 31 logged at send [OL-S]. 7 invoice emails (84133, 84137 to 84142) [OL-S], of which 1 has a matching deal change inside the window (Masen).

Not sales, and correctly should stay out of a deal pipeline, though several were logged: LEAF and Headway Capital (creditors), a law firm, a debt-relief solicitation, STS Aviation (corporate development), a spoofing warning to Cadence, mentoring calls.

---

## 4. Jobs Michael does personally here

| # | Job | Evidence | Rough frequency |
|---|---|---|---|
| 1 | Decides, message by message, whether an email is logged to HubSpot | 31 of 208 sent messages carry the BCC [OL-S] | About 1.5 logged sends per day |
| 2 | Opens a Claude session to create or update deals | 14 connector modifications and 3 connector-created deals in 30 days [HS] | Bursts on at least 2 dates in 30 days (12/01 and the evening of 12/05 Central) |
| 3 | Closes deals by hand in the HubSpot screen | 9 hand modifications in 30 days, including 1 Closed Won and 1 Closed Lost on 11/17 and a bulk touch on 12/03 [HS] | A few times a month |
| 4 | Writes and sends the weekly MicroLumix update, and the invoice goes out the same day | 4 updates and 4 invoices in 21 days. At least 2 invoices were sent as accounting@brooksstevens.com and sit in his Sent Items [OL-S] | Weekly |
| 5 | Sends invoices | 7 invoice emails in 21 days [OL-S] | About 2 per week |
| 6 | Creates meeting invitations himself | 15 or more Teams invitations to external people in 21 days [OL-S] [OL-C] | About 5 per week |
| 7 | Drafts and sends proposals, SOWs, NDAs and contract redlines | Sum MSA and SOW (11/16), Quanttronix NDA (11/16), Masen proposal (11/24), Harley-Davidson proposals (11/30), Elevate NDA (11/30 to 12/02), Tim Calhoun options (12/07), Sum Amendment #1 (12/07) [OL-S] | 7 in 21 days |
| 8 | Chases payment and purchase orders | 12 or more messages on the Sum wire, 11/16 to 11/20. "Approved? PO?" to Masen 12/02 [OL-S] | As needed. Heavy in this window |
| 9 | Follows up trade-show contacts and plans the next show | 4 SEMA follow-ups sent 12/01 to 12/07. 5 CES event acceptances and 1 co-hosted breakfast [OL-S] | Seasonal |
| 10 | Routes inbound website enquiries | 1 form email forwarded to Ryan 11/19. 1 enquiry answered 11/18 [OL-S] | 2 in 21 days |
| 11 | Remembers which contact changed jobs and who replaced them | Kipp Podlewski to Elevate. Steve Weir takes the plow program [OL-S] | 1 in 21 days |

Nobody else writes to HubSpot. Marc McAllister and Ryan Hahn appear in no deal modification in 90 days [HS].

---

## 5. Candidate jobs for an ops agent

Write types: A = additive note or activity. N = new record. F = field change.

| # | Trigger event | Where the evidence appears | Target record in HubSpot | Write type | Risk if wrong |
|---|---|---|---|---|---|
| 1 | Michael sends an external email without the HubSpot BCC | Outlook Sent Items | Email activity on the matching contact | A | Low. Main risk is logging creditor, legal or personal mail. Needs an exclusion list |
| 2 | An external meeting on the calendar ends | Outlook calendar | Meeting activity on contact and open deal | A | Low. Must never turn a Strickland meeting into a deal |
| 3 | Daily check: newest HubSpot meeting create date against the calendar | HubSpot and Outlook calendar | Alert to Michael, no CRM write | A | None. Would have caught the sync stop of 11/18 within a day |
| 4 | Open deal has no company and a company record with that name exists | HubSpot | Association deal to company | F | Low. Wrong pick where duplicates exist (Douglas Dynamics x2) |
| 5 | Open deal has no contact and the email thread names the people | Sent Items, logged emails | Association deal to contact | F | Low |
| 6 | A purchase order, signed SOW or invoice email appears | Sent Items, Inbox, accounting mailbox | Deal stage to Closed Won, amount, close date, with the PO or invoice number in a note | F | High. Turns an intention into a commitment. Propose with evidence, human approves |
| 7 | An invoice goes out and no deal matches (Brown Dog Gadgets) | Sent Items, Xero | New contact, company and Closed Won deal | N | Medium. Revenue double-counted against Xero, or wrong customer |
| 8 | Retainer month rolls over and weekly invoices exist (MicroLumix) | Sent Items, Xero | Close last month's renewal deal as Won, move the next month forward | F | Medium. Hours invoiced can differ from the deal amount ($14,875) |
| 9 | Close date passes on an open deal (27 today) | HubSpot | Ask Michael for a new date or a Closed Lost. Never pick a date | F | Medium. A guessed date falsifies the forecast |
| 10 | Next step text is older than the last activity (13 dated August) | HubSpot, Sent Items, calendar | Rewrite hs_next_step from the latest stated commitment, keep the old text in a note | F | Medium. Overwrites Michael's words |
| 11 | A new external person appears with sales content (Tim Calhoun) | Sent Items, calendar | Contact, company, and a draft deal at Opportunity | N | Medium. Duplicates (he already exists on a personal address). Placeholder amounts inflate the 10% stage |
| 12 | A contact's email domain changes or an email says "has moved on" | Sent Items | Note on old and new contact, flag the deal for a new primary contact | A | Low to medium |
| 13 | A decline or loss is stated in email (Douglas Dynamics sweeper) | Inbox, Sent Items | Propose Closed Lost with the reason quoted | F | High if the email is misread |
| 14 | A new-work signal appears in a thread on a closed or unrelated deal | Sent Items | Note plus a question to Michael. No deal until he says so | A | Low |
| 15 | An auto-created contact or company is a creditor, a spoof notice, or a lookalike domain | HubSpot create log | Flag only. Never delete, never merge | A | High if it deletes. A lookalike record with a real person's name can misdirect a later send |
| 16 | Two records look like one person or company | HubSpot | Flag for a human merge | A | High if the agent merges. Merges cannot be undone |
| 17 | A website contact-form email arrives | Inbox | Contact plus inbound note | N | Medium. Spam and phishing arrive on the same path |
| 18 | A payment plan or dated promise is agreed in email (Sum, December 18) | Sent Items | Note and a dated task on the deal | A | Medium. Wrong amount or date |
| 19 | A contact is created without a name | HubSpot | Fill first and last name from the email header | F | Low |

Rules that follow from the evidence:
- Additive writes (rows 1, 2, 3, 12, 14, 18) can run without approval. They account for most of what is missing.
- Stage, amount and close-date changes need the document that proves them, attached, and a person's approval.
- The agent must hold a list of counterparties that are never opportunities. Strickland Motor Co is on it [CTX].
- Match on email address, never on display name. The lookalike "Tyler Hurd" record shows why.

---

## 6. What could not be read and why

| Item | Status | Why |
|---|---|---|
| HubSpot workflows | NOT MEASURED | The connector has no tool that lists them |
| HubSpot sequences | NOT MEASURED | Same |
| HubSpot forms list and submission counts | NOT MEASURED | Form object needs a permission the connector user lacks. Only form-created contacts were visible |
| Marketing emails, campaigns | NOT MEASURED | Permission or account tier |
| Teams and roles | NOT MEASURED | Permission |
| Connected-apps page (Outlook add-in, Calendly, Hublead, Zapier status) | NOT MEASURED | No tool. State was inferred from record sources |
| hs_last_sales_activity_timestamp | NOT MEASURED | Returned no value on all 60 open deals. Empty and not-exposed cannot be told apart |
| Company link per contact | NOT MEASURED | The property came back blank for all 135 contacts checked |
| Full email bodies and attachments | NOT MEASURED | Only subject, recipients and the opening lines were read. Contract status in section 3 rests on those lines |
| Inbox | NOT MEASURED | The task set Sent Items and calendar. Conversations where Michael never replied are missing from section 3 |
| External-only count of sent messages | NOT MEASURED | The 208 include internal mail and calendar replies |
| Phone calls, texts, LinkedIn, in-person talks | NOT MEASURED | No source. 8 calendar blocks name a person with no attendee |
| Teams chat, meeting transcripts | NOT MEASURED | Outside the sources assigned |
| Mailboxes of Marc McAllister, Ryan Hahn, accounting@ | NOT MEASURED | Not assigned. Invoices sent from accounting@ by someone else would not appear |
| Calendly account | NOT MEASURED | Not read. Its HubSpot output stopped after September 2026 [HS] |
| Classic Zaps in Zapier | NOT MEASURED | The tool lists only next-generation workflows (0) [ZP] |
| Xero | NOT MEASURED | Invoice numbers and amounts come from email only |
| Daily submissions of the synthetic diagnostic contact | NOT MEASURED | Form submissions are not readable. The contact exists [HS] |
| Why calendar sync stopped creating meetings after 2026-11-18 23:54 UTC | Cannot be established | No connection status is exposed |
| End date of the outside access to the mailbox | Cannot be established | Preview text was cut off |
| Authorship of the 11/16 to 11/20 payment-instruction messages in Sent Items | Cannot be established | Sent Items does not show who was at the keyboard |
| Whether LeMans Phase 1 is contractually signed | Cannot be established | Only Michael's statement that it was approved was seen |
| Start time of each individual read | Approximate | Reads ran in one session. The session clock showed 17:57 CST near the end |

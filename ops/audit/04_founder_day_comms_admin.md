# 04. Founder day audit: communication and administration

Subject: Michael Hopkins, President, Brooks Stevens Inc.
Window: Monday 2026-11-16 to Monday 2026-12-07 (US Central). Calendar look-ahead: 2026-12-08 to 2026-12-21.
Method: read-only. Nothing was sent, drafted, moved, labelled, accepted or changed in any system.

Read times (US Central, session clock, all on 2026-12-07):

| Source | Tool | Read completed |
|---|---|---|
| Outlook Sent Items | Microsoft 365 connector | 17:49 CST |
| Outlook Inbox, per-day counts | Microsoft 365 connector | 17:52 CST |
| Outlook Inbox, sender counts and targeted reads | Microsoft 365 connector | 17:53 to 18:00 CST |
| Outlook calendar, past and future windows | Microsoft 365 connector | 17:54 CST |
| Teams chats and messages | Microsoft 365 connector | 17:58 to 18:00 CST |
| Calendly | Calendly connector | 18:00 CST |
| Gmail (counts only) | Gmail connector | 18:00 CST |

Every count below comes from the source named in its section at the read time in this table. "Estimate" marks a figure that was not counted. "Working days" exclude weekends and Thursday 2026-11-26.

One fact colours the whole window. The mailbox was compromised from about 2026-11-15 until it was closed down on the weekend of 2026-11-21 (source: his own notices to staff and a client in Sent Items and Teams, 2026-11-22 and 2026-11-23). Sent Items and Inbox for 2026-11-16 to 2026-11-21 contain mail the intruder wrote or hid. Counts for that week are flagged where it matters.

---

## 1. Volumes and rhythm

### Sent mail
Source: Outlook Sent Items, fully paged, 208 messages, read 17:49 CST.

- 208 sent items in the window. 14 are classified as likely written by the intruder (replies inside one client payment thread, 2026-11-16 to 2026-11-20). That classification is mine and is not confirmed. Genuine sent items: about 194.
- Sent per day (Central): Nov 16 18, Nov 17 15, Nov 18 12, Nov 19 23, Nov 20 20, Nov 21 2, Nov 22 3, Nov 23 16, Nov 24 6, Nov 25 14, Nov 26 0, Nov 27 0, Nov 28 1, Nov 29 0, Nov 30 14, Dec 1 18, Dec 2 15, Dec 3 13, Dec 4 2, Dec 5 3, Dec 6 0, Dec 7 13.
- Working-day average: about 13 sent items (199 on 15 working days). Weekend total: 9 on 6 days.
- He sends at all hours. Of the 194 genuine sent items, 38 were sent before 07:00 or after 18:00 Central, and 21 between 20:00 and 06:00. There are sent items on 4 of 6 weekend days.
- 73 of 208 sent items (35 percent) are calendar mechanics: scheduling replies, invites he built, and accept or cancel responses.
- 31 of 208 sent items carry the HubSpot BCC logging address. 11 of 18 prospect and proposal emails were logged that way. 3 of 17 collections emails were.

### Inbox
Source: Outlook Inbox, per-day result counts, read 17:52 CST. One additional automated message on Dec 5 was withheld by the connector and is not in the count.

| Day | Count | Day | Count | Day | Count |
|---|---|---|---|---|---|
| Mon Nov 16 | 59 | Mon Nov 23 | 64 | Mon Nov 30 | 114 |
| Tue Nov 17 | 70 | Tue Nov 24 | 72 | Tue Dec 1 | 120 |
| Wed Nov 18 | 83 | Wed Nov 25 | 80 | Wed Dec 2 | 95 |
| Thu Nov 19 | 87 | Thu Nov 26 | 33 | Thu Dec 3 | 103 |
| Fri Nov 20 | 57 | Fri Nov 27 | 60 | Fri Dec 4 | 68 |
| Sat Nov 21 | 20 | Sat Nov 28 | 31 | Sat Dec 5 | 30 |
| Sun Nov 22 | 22 | Sun Nov 29 | 39 | Sun Dec 6 | 24 |
| | | | | Mon Dec 7 (to 17:52) | 86 |

- Total 1,417 in 22 calendar days. About 64 per day. Working days run 57 to 120. Weekend days run 20 to 39.
- Nov 16 to Nov 21 is a floor, not a true count, because the intruder concealed mail that week.
- Volume rose about 50 percent in the week of Nov 30. The driver is Luma registration notices for an event he hosts (see below).

### Noise share
Exact noise share: NOT MEASURED. The Inbox was not classified message by message (1,417 items). What was counted, by sender-address pattern (Inbox since Nov 16, read 17:53 to 18:00 CST):

| Sender pattern | Count |
|---|---|
| "noreply" (includes 166 Luma notices) | 219 |
| "info@" | 78 |
| "news" | 65 |
| "no-reply" | 37 |
| "hello@" | 36 |
| "marketing" | 25 |
| Floor for automated senders (these six patterns) | 460 (32 percent) |
| brooksstevens.com (staff and internal aliases) | 46 |
| sumhydration.com (client) | 45 |
| gmail.com (mixed humans) | 28 |
| adp.com | 14 |
| Microsoft billing and security | 14 |
| github.com | 11 |
| quanttronix.com (vendor) | 9 |
| xero.com | 6 |
| DocuSign | 4 |
| HubSpot (sales upsell) | 4 |
| Calendly | 2 |
| monday.com (marketing) | 2 |
| LinkedIn | 0 |

One full page of 25 consecutive messages on Dec 2 was read and classified: 17 marketing or newsletter, 3 Luma registrations, 2 system notices, 3 human. Estimate from that sample plus the sender counts: 70 to 80 percent of inbound needs no action from him, about 12 percent is Luma registration data for his own event, and 10 to 15 percent is human or action-bearing. Label: estimate.

### Rhythm that repeats
- Daily 09:00: Morning Standup (Ryan Hahn organises). 16 occurrences in the window.
- Tuesday and Thursday 08:30: Catch-up with Marc McAllister. 6 occurrences.
- Thursday 16:00: Strickland + Brooks meet (Ryan Hahn organises). 3 occurrences, one of them on the holiday.
- Every second Tuesday: sprint retro (Nov 24, next Dec 8).
- Friday: Ryan Hahn emails a timesheet (seen Dec 4 17:12 CST; a reply to one on Nov 20).
- Friday evening or Monday: MicroLumix weekly invoice from the accounting shared mailbox, with a weekly update email. Sent Nov 16 18:12, Nov 20 18:04, Nov 30 09:48, Dec 7 12:27 CST.
- Around the 22nd: Microsoft 365 invoice (Nov 22 21:14 CST).
- Every three days: DocuSign reminders on an unsigned envelope (Nov 30, Dec 3, Dec 6).
- Continuous until January: Luma registration notices for "Hardware Leaders' Breakfast @ CES 2027", 166 in the window, each with six answers per registrant.

---

## 2. Sent mail job taxonomy

Source: Outlook Sent Items, all 208 messages read and classified one by one, 17:49 CST. "Should have updated" names the system of record that the email implies. Whether each system was in fact updated was not checked here.

| # | Job type | Count | Typical counterparty | Anonymised examples | Judgment or clerical | System that should have been updated |
|---|---|---|---|---|---|---|
| 1 | Scheduling replies (find a time, move a time) | 28, in 18 threads with 15 counterparties | Prospects, vendors, peers | Three replies in one day to a vendor engineer to land a one-hour review. Four replies to one manufacturer to fix a site visit. | Clerical | Calendar. HubSpot meeting on the contact. |
| 2 | Meeting invites he built himself | 21 | Clients, vendors, staff | Client kick-off invite with an agenda he typed into the body. Vendor scope call invite. | Clerical (agenda is light judgment) | Calendar. monday.com project. HubSpot. |
| 3 | Accept, decline, cancel responses | 24 | Event platforms, peers, clients | Seven event RSVPs for CES week. Accepts for peer catch-ups. | Clerical | Calendar only. |
| 4 | Prospect follow-up and proposals | 18 | Ford, Trek, Harley-Davidson, Koch, Parts Unlimited, Brewer, Freebowler, Douglas Dynamics, PowersportsPros, eMoto Racing Live | Post-trade-show follow-up proposing a January meeting. A budgetary pricing guide to a prospect manager. A fixed-fee offer for a small build. | Founder judgment for content. Logging is clerical. | HubSpot deal, stage and next step. OneDrive for the proposal file. |
| 5 | Collections and payment instructions | 17 | SUM Hydration, its bank | Chasing a deposit. Resending payment instructions. Setting a payment schedule after a failed wire. | Judgment on terms. Chasing and resending are clerical. | Xero invoice and payment schedule. HubSpot. Decision ledger for the terms agreed. |
| 6 | Likely intruder-authored (not his work) | 14 | SUM Hydration | Replies that substituted payment details. | Not applicable | Security incident record. |
| 7 | Networking, intros, events | 12 | Angry Bovine, Creative Control, Caruso Ventures, KeyShot, Team Kodu, individuals | Intro between two contacts. Feedback after an open house. Co-organising a CES breakfast. | Light judgment | HubSpot contact note. |
| 8 | Legal and contracts | 11 (2 to outside counsel, privileged, not described) | SUM Hydration, Elevate Performance Group, Quanttronix, Parts Unlimited | Mutual NDA sent as an attachment. MSA redline round. Chasing a missing signature page. | Judgment for redlines. Sending and chasing signatures is clerical. | DocuSign for every signature. OneDrive contracts folder. HubSpot deal. |
| 9 | Creditor and lender correspondence | 10 external, plus 3 internal notes to his partner | LEAF, Headway Capital, a debt-relief solicitor | Payment plan proposal. Request for account verification. | Founder judgment. Sensitive. | Decision ledger. Xero liabilities. |
| 10 | Vendor and subcontractor coordination | 10 | Quanttronix, Mechanical Industries, LeTourneau Plastics, WolfStar | Request for quote with drawings. Scope answers to an electronics contractor. Commercial terms with a subcontract analyst. | Mixed | monday.com project. OneDrive project folder. Xero purchase order when a price is agreed. |
| 11 | Client access and onboarding | 8 | SUM Hydration, Quanttronix | Granting CAD data-management access. Adding client guests to Teams. Explaining the project folder structure. | Clerical | OneDrive project folder. monday.com onboarding checklist. |
| 12 | Invoice sends | 7 | MicroLumix (4, weekly time and materials), Koch for Masen, Brown Dog Gadgets, Highline Warren | Invoice PDF attached to a short cover note, four of them from the accounting shared mailbox. | Clerical | Xero (invoice marked sent). |
| 13 | Client delivery direction and account management | 7 | SUM Hydration, MicroLumix, Koch | Discovery task direction. Sending the kick-off deck. Year-end staffing and 2027 planning note. | Founder judgment | monday.com. OneDrive. HubSpot for the commercial points. |
| 14 | IT and security administration | 6 | Staff, MicroLumix, Cadence | Password and two-step sign-in rollout to staff. Spoofing warning to a client. DMARC test. | Technical judgment, not founder work | IT runbook (none found). Decision ledger. |
| 15 | Internal notes | 6 | Marc McAllister, Ryan Hahn | Timesheet acknowledgement. Forwarding a web contact form to a designer. | Clerical | HoldCo OS time entries. HubSpot for the web lead. |
| 16 | Corporate development | 3, plus 1 scheduling reply | STS Aviation Group | Sending a valuation view. Two "any update" chases. | Founder judgment | Decision ledger. HubSpot or a deal folder. |
| 17 | Weekly client status report | 3 | MicroLumix | "Weekly Update" covering the prior week, sent with the invoice. | Clerical once the timesheet exists | OneDrive project folder. monday.com. |
| 18 | Other | 3 | Self, unknown senders | Unsubscribe. A web form copy to himself. A reply to an inbound "project enquiry" from a suspicious domain. | Clerical | None. |
| | Total | 208 | | | | |

Observations that matter for the handoff:

- Calendar mechanics (rows 1 to 3) are the largest block: 73 items.
- NDAs and signature pages moved as email attachments in 5 sent items (rows 8). DocuSign is connected to the firm and was used by a third party to send him an envelope, but not by him in this window (DocuSign itself: NOT MEASURED, inferred from mail).
- Bank details were typed or attached in the body of collections emails at least 3 times (Nov 16 and Nov 20). 5 genuine replies between Nov 19 and Nov 21 went to a lookalike of the client's domain. A pre-send recipient-domain check would have caught all 5.
- The weekly MicroLumix cycle is three artefacts made by hand from one input: Ryan's Friday timesheet becomes an invoice, a weekly update and a cover note.

---

## 3. Inbound classes needing action

Source: Outlook Inbox, sender counts and targeted reads, 17:53 to 18:00 CST. Counts are for the window unless a date is given.

| Class | Evidence in window | Rhythm | State at read time |
|---|---|---|---|
| Bills and failed payments | Microsoft 365: invoice G200597491 ready Nov 22 21:14 CST; card declined Nov 21 19:35, Nov 30 18:35, Dec 3 17:35 CST; past-due notices Nov 23 01:03 ($155.10), Nov 26 04:02, Nov 29 18:14, Nov 29 23:30, Dec 6 18:09 CST. The last one says access is suspended in one day. Cloaked: payment unsuccessful Nov 22. ADP TotalSource: benefits wire instructions Dec 3. | Microsoft monthly. ADP rhythm NOT MEASURED (one instance read). | 6 of 9 Microsoft billing notices unread. No payment confirmation found. |
| Forms to sign | DocuSign "SECURE 2.0 Plan Amendment" from Sara Kahl, PPG Retirement: sent Nov 23 16:50 CST, reminders Nov 30, Dec 3, Dec 6. SUM Hydration "Amendment #1 to the MSA" by email attachment Dec 7 11:19 CST. Executed mutual NDA returned by Elevate Performance Group Dec 2. | DocuSign reminders every three days. | DocuSign reminders unread. MSA amendment answered same day. |
| Requests to schedule | 18 threads (see section 4). | Daily. | Handled by hand. |
| Client questions and deliverables | SUM Hydration 45 inbound (payment schedule, discovery tasks, access, PRD questions). Koch, MicroLumix, Brown Dog Gadgets present. Per-client counts beyond SUM: NOT MEASURED. | Daily during an active project. | Mostly answered within a day. |
| Vendor questions | Quanttronix 9 (scope, meeting minutes, EE responses). LeTourneau Plastics 3. Mechanical Industries present. | Tied to project phase. | Answered. LeTourneau follow-up was handled by Justin Gasal. |
| Staff approvals | Ryan Hahn 15 inbound, including a weekly timesheet. Justin Gasal 20 inbound, mostly project threads he is copied on. | Timesheet weekly on Friday. | Timesheet turns into the Monday invoice. |
| System notices needing a response | Calendly "page temporarily deactivated" Nov 23 19:04 CST. Network Solutions "Confirmation of DNS Change" Dec 2. OneDrive mass-delete notice Dec 1. Microsoft Entra Connect Health security notices Nov 21 (2). Apollo trial ended Dec 2. GitHub 11 (content NOT MEASURED). | Irregular. | Calendly, Network Solutions and OneDrive notices unread. |
| Event host notifications | Luma 166 registrations for his CES breakfast, six answers each. | Daily until January. | Mostly unread. No guest list system seen. |
| Web leads and alias mail | "New Contact Form" Nov 19, forwarded by him to Ryan Hahn. Careers@ and Admin@ aliases deliver to his inbox. | Irregular. | Forwarded by hand. |
| Creditor and lender notices (sensitive, counted only) | LEAF thread active through Dec 7. Headway Capital (inbound count NOT MEASURED; 3 replies from him), the latest inbound Nov 23 15:50 CST redirecting him to an outside law firm. | Irregular, escalating. | LEAF answered. Headway redirect has no visible reply. |
| Suspicious inbound | Lookalike client domain (Nov 17 to Nov 21). "Project enquiry" from an odd domain Nov 18. Third party sending RFQs in Cadence's name, which he reported to Cadence Dec 3. Debt-relief solicitations. | Irregular. | No triage rule seen. |

---

## 4. Calendar and meeting inventory

Source: Outlook default calendar, all events paged, read 17:54 CST. Past window 82 entries. Future window 25 entries. Calendly: 1 scheduled event in either window, read 18:00 CST.

### Past window, 82 entries

| Class | Entries | Detail |
|---|---|---|
| Internal recurring | 24 | Morning Standup 16. Catch-up with Marc McAllister 6. sprint retro 1 (Nov 24). one on one with Ryan Hahn 1 (Nov 30). |
| Internal one-off | 2 | Internal SUM Hydration discovery prep Nov 17. Slate rear fender skin review Nov 18. |
| External client, prospect, vendor, partner | 23 entries, 20 meetings | See list below. 3 entries are duplicates of the same meeting. |
| External networking | 10 | Northwestern MPD2 alumni panel Nov 17. Perry Evans coffee Nov 20. Ryan Lewis lunch Nov 24. Scot Hull and Mikey Tremblay (Creative Control) Nov 25 and Dec 1. Jay Ferracane (Angry Bovine) Nov 25 and Dec 2. Michael Cody Dec 1. Aidan Renecke Dec 2. Kevin Gilboe (Design Core) Dec 7. |
| Community events | 5 entries, 4 events | DFN Holiday Party Dec 2 (entered twice). Chill House open house Dec 3. Boulder Talk Dec 4. Techstars Boulder Demo Day Dec 7. |
| Self blocks and reminders | 17 | "BLOCKED" 4. Task and call reminders 13, for example "Call Floyd", "Call Eric", "Call Anthony", "Tim Calhoun", "H-D Proposal to RB", "Project Management and IT response tasks", "Holdco OS + LEMans prep", "Cancel Youtube Premium". |
| Personal (counted only) | 1 | One medical entry. |

External business meetings (20): Quanttronix scope Nov 17. Tact PD reconnect placeholder Nov 19. Kipp Podlewski (Elevate Performance Group) Nov 19, Nov 20, Nov 24, Dec 3. Strickland Motor Co weekly Nov 19, Nov 26, Dec 3. Harley-Davidson project discussion (Russell Barnett) Nov 20. LeTourneau Plastics Nov 23. SUM Hydration kick-off Nov 23. Masen and KAES project with Koch (Eric Peterson) Nov 24. Jen Foote (Slate Auto) for Vault Aftermarket Dec 1. Moose Plow follow-up (Steve Weir, Parts Unlimited) Dec 2. SUM Hydration payment discussion Dec 2. Khaled Sharaf (Quanttronix) Dec 3. SUM Hydration x Quanttronix EE review Dec 4. SUM Hydration Progress Review Dec 4. Mechanical Industries for Vault Dec 7.

### Recurring meetings and the record each should produce

| Meeting | Cadence | Organiser | Record it should produce | Record found in mail or Teams |
|---|---|---|---|---|
| Morning Standup | Daily 09:00 | Ryan Hahn | monday.com task updates, blockers | Status is typed into the "BSI Internal Team" chat. monday.com: NOT MEASURED. |
| Catch-up, Michael and Marc | Tue and Thu 08:30 | Michael | Decision ledger entries, cash position note | None in mail. Decisions live in Teams chat. |
| Strickland + Brooks meet | Thu 16:00 | Ryan Hahn | Client meeting note in OneDrive, monday.com actions, HubSpot touch | None from Michael. |
| sprint retro | Every second Tue | Ryan Hahn | Sprint record in monday.com | NOT MEASURED. |
| one on one, Michael and Ryan | Monthly or ad hoc (1 seen) | Ryan Hahn | Private note | None. |
| SUM Hydration Progress Review | Intended weekly (Dec 4 only) | Michael | Weekly status report, invoice trigger, monday.com | No recap from Michael found. No later occurrence exists on the calendar. |
| MicroLumix weekly cycle | Weekly, no meeting on the calendar | Michael | Xero invoice, weekly update | Both sent by hand each week. |

### How meetings get scheduled
- Calendly: 1 booking in the window (Aidan Renecke, booked Nov 18 15:40 CST for Dec 2). Calendly emailed him on Nov 23 19:04 CST that his page was deactivated because it lost its Office 365 calendar connection. That email is unread. No booking has been created since. The timing matches his password reset.
- Invite built by Michael after an email thread: about 13 external meetings.
- Invite sent by the other party: about 12.
- Scheduled by Ryan Hahn: 3 (Strickland).
- In person with no invite: 2.
- Back-and-forth scheduling threads: 18 threads, 28 replies from Michael, 15 counterparties. The longest are Jay Ferracane (3 threads, 6 replies), Mechanical Industries (3 replies), Quanttronix (3 replies in one day).
- Calendar hygiene: 3 duplicate entry pairs (two invites for the same meeting), and recurring meetings left on Thanksgiving.
- 13 call and task reminders sit on the calendar because there is no task system he uses for them.

### Future window, Dec 8 to Dec 21, 25 entries
Morning Standup 10. Catch-up 4. sprint retro 1 (Dec 8). Strickland 2. External one-offs 5: Steve Weir check-in (Parts Unlimited) Dec 8, Althea check-in with Mary Adkinson (Brewer) Dec 8, "'65 hawk meet" Dec 8 (Ryan scheduled), Scot and the Mikes round 3 Dec 9, Crate Cell visit with FlexPak Dec 14 (tentative). Community 1: Denver Hardware Meetup Dec 10. Personal or absence notices 2 (counted only). The Denver coffee with Thomas Hoke agreed by email on Dec 7 is not on the calendar yet.

---

## 5. Teams

Source: Teams chat list (first 25 chats) and message search, fully paged for 2026-11-16 00:00 to 2026-12-07 11:37 CST, read 17:58 to 18:00 CST. 191 messages, plus or minus 2 for page-boundary duplicates. List of teams and channels: NOT MEASURED (the connector lacks the permission). No channel post surfaced in the message search, so chat appears to be the only Teams surface in use.

| Chat | Messages (approx.) | Who is in it |
|---|---|---|
| 1:1 Marc McAllister | 84 | Partner |
| "BSI Internal Team" group | 68 | Michael, Ryan Hahn, Justin Gasal |
| 1:1 Justin Gasal | 20 | Senior mechanical engineer |
| 1:1 Ryan Hahn | 11 | Design lead |
| Meeting chats (standup, catch-up, Kipp, Khaled) | 7 | Includes two read.ai notetaker notices added by an external attendee |

No external party chats with him in Teams. All Teams content is internal and much of it is sensitive. It is categorised here and not quoted.

Who asks Michael for what:

- Marc McAllister asks for: collection status on client payments, a position on each creditor reply, the cash model, and an immediate call. "Can you talk" requests appear at least 8 times. Michael answers with long status messages late at night or early in the morning. About 10 of his messages are multi-topic status reports to his partner (estimate from reading, not a tagged count).
- Justin Gasal asks for or hands over: files for vendor quotes (3 handoffs: STEP zip, bill-of-materials sheets, a PDF drawing package), a request on Nov 24 11:03 CST that Michael update overdue SUM Hydration due dates in monday.com, a decision on where to store client prototypes, and alerts about the building.
- Ryan Hahn posts daily design and client status into the group chat, asks for calls, and reports studio conditions. Michael asks Ryan for renders, holiday dates and client expectations.
- The group asks Michael for IT help. About 35 messages on Nov 23 and Nov 24 are Michael personally running a password and two-step sign-in rollout, hunting for firewall and backup-drive credentials, and talking staff through setup. On Dec 3 he answers login questions for the HoldCo OS time tracking app.

Recurring request classes in Teams:

1. Ad hoc call scheduling ("can you talk", "tried to call").
2. Cash and collections status for the partner.
3. Creditor and utility decisions (sensitive, counted only: about 40 messages, estimate).
4. File handoffs that Michael then forwards to vendors by email.
5. IT administration and support.
6. Standup absence and lateness notices.
7. Design status that belongs in monday.com but is typed into chat.
8. One privileged legal matter discussed on Nov 30 (7 messages, not described).

---

## 6. Follow-through gaps and waiting-on

Sources: Inbox, Sent Items, calendar and Teams as above, verified by targeted searches at 18:00 CST. "No reply visible" means none in his Outlook mail or Teams. Phone calls and texts: NOT MEASURED.

### A. Asked of him or promised by him, not closed (most consequential first)

| # | Date (Central) | Item | Type | Working days open at Dec 7 |
|---|---|---|---|---|
| 1 | Nov 22 21:14 invoice; Dec 6 18:09 final notice | Microsoft 365 invoice G200597491, $155.10, card declined three times, suspension stated as one day away. 6 of 9 notices unread. Mail and Teams run on this tenant. | Bill unpaid | 10 |
| 2 | Nov 23 19:04 | Calendly page deactivated, notice unread. No bookings since Nov 18. | System notice ignored | 9 |
| 3 | Nov 23 16:50 | DocuSign "SECURE 2.0 Plan Amendment" (PPG Retirement), three reminders unread. | Form to sign | 9 |
| 4 | Nov 18 02:40 | Freebowler (Pratheek Palanethra) replied that they still want a fixed-cost engagement. No reply from Michael visible. | Prospect reply unanswered | 12 |
| 5 | Nov 23 15:50 | Headway Capital redirected the account to an outside law firm. No outbound to that firm visible. | Creditor matter | 9 |
| 6 | Nov 19 21:30 | Flush-Locks USA (Floyd Freeman) forwarded three sets of BOM and drawings after a call. No written response or proposal visible. | Prospect materials unanswered | 11 |
| 7 | Dec 2 | Network Solutions "Confirmation of DNS Change", unread. Needs a check that the change was his own, given the compromise. | Security notice unread | 3 |
| 8 | Dec 1 | OneDrive mass-delete notice, unread. | Security notice unread | 4 |
| 9 | Nov 24 11:03 | Justin Gasal asked him in Teams to fix overdue SUM Hydration due dates in monday.com. No reply in Teams. monday.com: NOT MEASURED. | Staff request unanswered | 8 |
| 10 | Nov 17 18:29 | Promised Jay Ferracane (Angry Bovine) a set of project images "in the morning". Eight later emails to him are scheduling only. | Promise, no visible follow-through | 13 |
| 11 | Dec 4 13:11 | Promised Tyler Hurd (SUM Hydration) instructions for uploading CAD to the data-management system. | Promise, open | 1 |
| 12 | Dec 4 16:00 | SUM Hydration Progress Review held. No recap or action list from Michael. The next weekly occurrence does not exist on the calendar. | Meeting with no follow-up | 1 |
| 13 | Dec 4 13:00 | SUM Hydration x Quanttronix EE review. The only minutes came from the vendor on Dec 5 10:00 CST. | Meeting record made by the vendor | 1 |
| 14 | Dec 1 14:30 | Jen Foote (Slate Auto), Vault Aftermarket check-in. No follow-up email. | Meeting with no follow-up | 4 |
| 15 | Nov 19 | Tact PD (Tom Keegan, Jon Lake) reconnect was moved by the organiser. No replacement is on the calendar through Dec 21. | Meeting dropped | 11 |
| 16 | Nov 20 and Nov 24 | Perry Evans coffee and Ryan Lewis lunch. No follow-up email for either. | Meeting with no follow-up | 10 and 8 |
| 17 | Nov 30 | Told his partner in Teams he would start a search for an adviser on a privileged matter. Nothing visible since. | Internal promise | 5 |
| 18 | Nov 22 | Cloaked subscription payment unsuccessful. | Failed payment | 10 |
| 19 | Dec 3 | ADP TotalSource benefits wire instructions, read. Payment status: NOT MEASURED. | Bill, status unknown | 2 |
| 20 | Nov 26 | Recurring meetings left on the holiday. | Calendar hygiene | Not applicable |

Count by type: unread or unactioned system and billing notices 6 (items 1, 2, 3, 7, 8, 18). Unanswered prospect or creditor inbound 3 (items 4, 5, 6). Promises with no visible follow-through 3 (items 10, 11, 17). Meetings with no follow-up or dropped 5 (items 12 to 16). Staff request unanswered 1. Unknown status 1. Hygiene 1.

Items 1, 2, 7, 8 and 18 share one likely cause: accounts and cards were reset after the compromise on Nov 21, and the reconnect steps (new card on file, re-authorise Calendly) were never listed anywhere. That cause is an inference and is not confirmed.

### B. Waiting on others, 5 or more working days

| # | Asked (Central) | From | What | Working days at Dec 7 |
|---|---|---|---|---|
| 1 | Nov 17 15:29 | Parts Unlimited legal, via Kipp Podlewski, who has since left the company | Signed MSA | 13 |
| 2 | Nov 20 18:37 | Highline Warren | Payment of invoice 84133. Xero status: NOT MEASURED. | 10 |
| 3 | Nov 30 12:35 | Harley-Davidson (Russell Barnett) | Response to the budgetary proposal guide | 5 |
| 4 | Nov 30 09:58 | Brown Dog Gadgets | Payment of invoice 84140. Xero status: NOT MEASURED. | 5 |
| 5 | Nov 23 16:11 | Ryan Hahn (internal, Teams) | Updated Slate fender renders for an event. Ryan's Dec 1 status says work is in progress. | 9 |

Approaching the threshold (4 working days, no reply): Trek, Max Vandenberg, eMoto Racing Live, all sent Dec 1. Waiting 3 working days: STS Aviation Group on the valuation view sent Dec 2 18:32 CST. Earlier in the window he waited 5 working days on STS (Nov 20 to Nov 30) and chased by hand twice.

Closed and not gaps: Douglas Dynamics declined on Nov 18 (HubSpot deal should be marked accordingly). Koch issued a PO acknowledgement on Dec 3. LEAF is in daily correspondence. Thomas Hoke is same-day.

---

## 7. The handoff inventory table

All minutes are estimates. "Freed" applies a rough share to the estimate: (a) end to end 90 percent, (b) prepared for one-tap approval 60 percent, mixed (a) and (b) 80 percent, (c) remind only 10 percent. Ranked by estimated minutes freed in 21 days.

| Rank | Job | Evidence count in 21 days | Est. minutes each | Est. total minutes | Judgment or clerical | System of record | Agent could | Est. minutes freed |
|---|---|---|---|---|---|---|---|---|
| 1 | Scheduling: propose times, build invites, RSVP, de-duplicate | 73 sent items (28 replies, 21 invites, 24 RSVPs), 18 threads | 4, 5, 1 | 241 | Clerical | Calendar, Calendly, HubSpot meeting | (a) for RSVPs and invites, (b) for proposing times | 193 |
| 2 | Prospect follow-up drafts and HubSpot logging | 18 sent items; 7 not logged | 15 | 270 | Judgment on content, clerical on logging | HubSpot deal and next step | (b) draft, (a) log | 162 |
| 3 | Collections chase and payment instructions | 17 sent items | 12 | 204 | Judgment on terms, clerical on chasing | Xero, decision ledger | (b), with bank details only ever sent from a locked template to a verified domain | 122 |
| 4 | Luma event registrations into a guest list | 166 inbound | 0.5 | 83 | Clerical | HubSpot list or a sheet in OneDrive | (a) | 75 |
| 5 | Legal paperwork: NDA sends, signature chasing, filing | 11 sent items (9 non-privileged) | 15 | 165 | Judgment on redlines only | DocuSign, OneDrive contracts, HubSpot | (a) NDA from template, (b) redline summary, (c) privileged matters | 66 |
| 6 | Weekly MicroLumix cycle: timesheet to invoice and weekly update | 4 invoices, 3 updates, 4 cycles | 20 per cycle | 80 | Clerical | HoldCo OS time entries, Xero, OneDrive | (b) | 64 |
| 7 | Client access and onboarding checklist | 8 sent items | 10 | 80 | Clerical | monday.com checklist, OneDrive | (a) and (b) | 64 |
| 8 | Vendor RFQs and scope packets | 10 sent items, 3 Teams file handoffs | 10 | 100 | Mixed | monday.com, OneDrive, Xero PO | (b) | 60 |
| 9 | Partner brief: cash, collections, pipeline, open decisions | About 10 long Teams status messages, 84 messages in the partner chat | 10 | 100 | Judgment on decisions, clerical on status | Xero, HubSpot, decision ledger | (b) daily brief before the 08:30 catch-up | 60 |
| 10 | Inbox noise triage | About 1,000 inbound (estimate) | 0.05 | 50 | Clerical | None | (a) | 45 |
| 11 | Networking and intro replies | 12 sent items | 6 | 72 | Light judgment | HubSpot contact | (b) | 43 |
| 12 | Client delivery notes and status to clients | 7 sent items | 12 | 84 | Judgment | monday.com, OneDrive | (b) | 42 |
| 13 | Other invoice sends | 3 sent items | 15 | 45 | Clerical | Xero | (b) | 36 |
| 14 | Bills, failed payments, renewals, signature requests | 18 notices (9 Microsoft billing, 4 DocuSign, 2 Calendly, 3 other) | 2 | 36 | Clerical | Xero bills, DocuSign, a renewals register | (b) pay or sign with one tap, (c) escalate | 29 |
| 15 | Call and task reminders moved off the calendar | 13 calendar entries | 2 | 26 | Clerical | monday.com or HoldCo OS tasks | (a) | 23 |
| 16 | Creditor and lender correspondence | 10 sent, 3 internal | 15 | 195 | Founder judgment | Decision ledger | (c) remind, keep the ledger | 20 |
| 17 | IT and security administration | 6 sent items, about 45 Teams messages | 20 per email | 120 or more | Technical judgment | IT runbook, decision ledger | (c). This belongs with an IT provider, not the founder or an agent. | 12 |
| Unranked | Meeting recaps and next steps | 20 external business meetings; a written follow-up from Michael found for about 6 (estimate) | 10 | 200 not currently done | Clerical from a transcript | OneDrive project folder, monday.com, HubSpot | (b) | New capacity, not freed time |

Estimated total across ranks 1 to 17: about 1,950 minutes of visible communication and administration work in 21 days, of which about 1,115 minutes could be freed. Both figures are estimates built from counted items and assumed minutes.

Controls the ops team needs before it takes these jobs:

- Outbound payment details only from a fixed template, only to a domain already on the client record.
- A reconnect checklist after any credential reset: card on file, Calendly, connectors, DNS.
- One renewals and billing register so that a failed card produces one alert to a person, not nine unread emails.
- Privileged and creditor threads excluded from drafting and visible to the agent as counts only.

---

## 8. What could not be read and why

| Source | Status | Reason |
|---|---|---|
| Teams list of teams and channels | NOT MEASURED | The connector returned "forbidden" for the team list (missing Team.ReadBasic.All). Message search covering chats and channels he belongs to did work and returned no channel posts. |
| Inbox, message-by-message classification | NOT MEASURED | 1,417 messages. Per-day counts, 25 sender-pattern counts, one full page of 25 and about 60 targeted messages were read. Noise share is therefore an estimate. |
| Inbox and Sent Items, Nov 16 to Nov 21 | Partly unreliable | The mailbox was compromised. Some sent items are not his and some inbound mail was hidden or removed. |
| One Inbox message on Dec 5 | Withheld | The connector withheld one automated account email. |
| Teams messages after Dec 7 11:37 CST | None returned | Search returned nothing later at read time. |
| Teams attachments and images | Not opened | Only message text was read. |
| Phone calls, texts, in-person talk | NOT MEASURED | No source. 13 calendar reminders show that calls are a real channel. |
| HubSpot, Xero, monday.com, DocuSign, OneDrive | NOT MEASURED in this audit | Out of scope here. Statements about what those systems should hold are inferences from mail. |
| Meeting transcripts | Not read | Out of scope. An external attendee's read.ai notetaker joined two meetings. |
| Shared mailbox accounting@ | Partly read | Four invoices sent from it appear in his Sent Items. The shared mailbox itself was not opened. |
| Gmail | Counts only, as instructed | See below. |

### Gmail (counts only)
Source: Gmail connector, labels and three count queries, read 18:00 CST.

- Inbox total 136,729 messages, 118,506 unread. Sent total 5,860.
- Since 2026-11-16: about 344 inbox threads (connector estimate). 29 are outside the promotions, social, updates and forums categories: family 5, a youth hockey club 7, bank, mortgage, parking and similar alerts 6, website form notifications from the Design Intelligence site 4, one hosting notice, 6 other.
- Sent since 2026-11-16: 1 thread. Sent since 2026-01-01: about 53 threads (connector estimate).
- Verdict: a personal mailbox that is effectively dormant for outbound business. It still receives a few business system notices (Design Intelligence web forms and a hosting account), which should be redirected to a monitored business address.

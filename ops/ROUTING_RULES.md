# ROUTING_RULES

**Counterparty to entity and program. Noise senders. Lookalike and blocked domains. Classes never read for content.**

Status: SEED, proposed, not yet approved. Written 2026-12-07 by `ops-intake` at build, from audits 01 to 08 and the intake backfill of 2026-12-03 to 2026-12-07. After this seed the only writer is `ops-architect`, on a human yes. `ops-intake` proposes rules in its run log and never edits this file.

Not in this file: the 21 learned `source_ref_rule` rows in HoldCo OS (19 indirect, 2 project). They need a manual export and belong here once exported.

Every row below came from a mail address, a calendar attendee or an audit. Where a domain was not seen it reads `domain not confirmed`. A rule with no confirmed domain matches nothing until one is added.

---

## 1. How a match is made

1. Exact email address. Wins over everything.
2. Exact domain.
3. A display name alone is never a match. On 2026-11-20 HubSpot filed a lookalike address under a real client contact's name.
4. A domain that is close to a known domain and not equal to it is a lookalike (section 6). It is never the known counterparty.
5. No match: Entity `unknown`, listed as unrouted, one rule proposed to `ops-architect`.

Entity values are the ones in the event block: Brooks Stevens, Marmik, Vault, Slate, Design Intelligence, Family Office, Personal, unknown. Brooks Stevens, Masen, LeMans, Slate Auto and MDID are dual entities in the canon: the row gives the default and the subject of the message decides.

## 2. Internal

| Address or domain | What | Rule |
|---|---|---|
| `brooksstevens.com` | The firm. Partner, design lead, senior mechanical engineer, President | Internal. Never a counterparty. An internal mail that copies a client thread is evidence for that client's program |
| `BSI@`, `conference@`, `accounting@`, `careers@`, `admin@` at `brooksstevens.com` | Aliases and the shared accounting mailbox | Internal. `accounting@` sends invoices. Its own inbox is a dark surface |
| `242861478@bcc.na2.hubspot.com` | HubSpot BCC logging address | Never a counterparty. Its presence means HubSpot will auto-create a contact for every recipient |
| `mike@vaultaftermarket.com` | Vault identity. Owns the connected DocuSign account | Internal to Vault |

## 3. Known counterparties

### Clients and active programs (Entity: Brooks Stevens)

| Domain | People seen | Program | Notes |
|---|---|---|---|
| `sumhydration.com` | `joe@`, `tyler@`, `jason@`, `ian@`, `seth@`. Also `jason.hejna@gmail.com` | Sum Hydration, Phase 0 Discovery and Production Readiness Audit | Gate 0 on 2026-12-18. Signs by mail attachment, not through a signing account. Lookalike on record, section 6 |
| `quanttronix.com` | `ksharaf@` | Sum Hydration | EE subcontractor to the firm on this program. NDA only. A vendor, not a client |
| `kochcc.com` | `eric.peterson@`, `brooks.butler@` | Masen, KAES Assembly and Test. PO MAS-PO1952, project MAS-2026097, P-6042 | Same client as `masen.pro` |
| `masen.pro` | `financeops@` | Masen | Invoice address. Dual entity |
| `microlumix.com` | `chris@`, `debra@`, `michelle@` | MicroLumix, 2026 Fractional ID Support, P-6025 | Weekly time-and-materials invoice from `accounting@`. The trigger is the design lead's weekly timesheet mail |
| `brewercompany.com` | `madkinson@` | Brewer, Althea Women's Health Table, Platform Qualification | |
| `ford.com` | `sgilmor3@`, `jellenb5@`, `steven.gilmore@` | Ford, accessory support introduction | Prospect. Two of the three addresses may be one person. Cannot be established |
| `powersportspros.com` | `timcalhoun@`. Also `tfcalhoun@gmail.com` | none yet. Lock idea | Prospect |
| domain not confirmed | LeMans, Parts Unlimited | LeMans plow program | Phase 1 on hold. Dual entity. LeMans is also a channel |
| domain not confirmed | Harley-Davidson. LiveWire | none | LiveWire NDA signed through DocuSign |
| domain not confirmed | Brown Dog Gadgets (invoice 84140). Highline Warren (invoice 84133) | none | Open invoices |
| domain not confirmed | Briggs and Stratton, Ferris. Trek. Freebowler. Marquette. Foxxtecca. Obsidian. Kondex. J.W. Speaker. Michels. Craft Crate, FlexPak. '65 Hawk. Douglas Dynamics | per HubSpot company | Douglas Dynamics is closed lost. A Briggs amendment sat unfiled in `_REVIEW` for 100 days |

### Vendors, partners and network (Entity: Brooks Stevens unless stated)

| Domain | Who | Rule |
|---|---|---|
| `mech-ind.com` | Mechanical Industries, `dharrington@` | Entity Vault when the subject is the tire cart supply. Entity Marmik on corporate matters. A related company. Whether it belongs in HubSpot is `crm-recorder`'s rule, not intake's |
| `elevateperfgroup.com` | Elevate Performance Group, `kpodlewski@` | Entity by subject. One meeting on 2026-12-03 covered Vault, Slate and a Brooks Stevens project. NDA on record |
| `designcore.org` | Design Core, `kgilboe@` | CES breakfast planning |
| `angrybovine.com`, `jett-group.com` | `jay@`, `jkellogg@` | Network. Introduced 2026-12-07. Program none |
| domain not confirmed | LeTourneau Plastics. WolfStar Technologies (Michels program). Creative Control. Hull Design. Team Kodu. Tact PD | Vendors and peers. Program none unless stated |
| `ppgretirement.net` | 401(k) plan administrator, `skahl@` | Verified signature requester (section 7). Route `obligations-keeper` |
| `adp.com` | ADP TotalSource. `noreply@adp.com` | Payroll and benefits. Override list. Detail is a held class |
| `microsoft.com` | `microsoft-noreply@` | Billing notices. Override list |
| `networksolutions.com` | Registrar. `no-reply@transcripts.networksolutions.com` | Override list. Which entity's domain: cannot be established |
| domain not confirmed | John Hancock. Chase. Xero. Smrecek and Co. The annual-report filing service | Override list. Entity from the notice itself |

### Related entities

| Who | Entity | Rule |
|---|---|---|
| Slate Auto | Slate | Reached through Vault. Dual entity |
| STS Aviation Group | Marmik | Corporate development. Never a CRM pipeline item |
| Flush-Locks USA. Petbliss, 4Fur | Marmik | |
| Vault Aftermarket | Vault | One DocuSign envelope open: founder issuance, one signer outstanding since 2026-10-09, expires 2027-02-04 |

### Never an opportunity

| Who | Why |
|---|---|
| `stricklandmotorco.com` | Unpaid advisory. Meetings are events. Never a deal |
| `reneckear@gmail.com` | Mentoring. Dropped under noise rule `non-commercial` |
| Recruiters, vendors pitching the firm, event organisers | Not chain C1 |

## 4. Noise senders, by rule

A rule drops a message from the ledger. It is still counted, under the rule's name. Section 5 runs first.

| Rule | Test | Senders seen |
|---|---|---|
| `marketing` | Bulk mail from a listed sender. An unlisted sender with an unsubscribe link and no firm program, invoice or person in it is dropped and listed once as a rule candidate | `no-reply@business.amazon.com`, `newsletter@em.business.walmart.com`, `info@designcraft.com`, `hello@thefutur.com`, `marketing@advisorycloud.com`, `noreply@user.adp.com` (the newsletter only) |
| `system-notify` | Product notifications with no obligation in them | `notifications@github.com`, the Vercel bot, HubSpot upsell mail, Monday marketing mail |
| `event-reminder` | A reminder for an event he attends | `*@user.luma-mail.com` |
| `self-copy` | A copy of a message the mailbox itself sent | |
| `misdirected` | Addressed to no firm address | `ebill@ptcl.net.pk`, addressed to `imran@mkedc.com` |
| `sig-unverified` | A signing notice that fails section 7 | See section 6 |
| `solicitation` | Unsolicited pitch: lender, debt relief, vendor, recruiter | Debt-relief solicitors. Where the sender is an actual creditor it is a held class, not noise |
| `non-commercial` | Courtesy or mentoring thread with a person listed in section 3 as never an opportunity | |
| `chatter` | A Teams message with no fact in it | |
| `self-block` | A calendar entry with no attendee and no counterparty | |
| `duplicate` | Evidence id already on a ledger | |

**Not noise.** `noreply@luma-mail.com` registrations for the firm's own event (Hardware Leaders' Breakfast at CES 2027) are guest-list data. They collapse to one event per run with the count.

**Proposed, not approved.** Luma registration notices: count by event in the run log, no event block, no contact. Until the Operations Lead approves this line the rule above stands.

## 5. Override: never noise, whatever the sender

Checked before any rule in section 4.

- Any tax authority, court, registered agent, lender, bank, insurer, payroll provider, retirement plan provider, domain registrar or hosting provider.
- Any domain in section 3.
- Any message carrying: declined, failed, past due, suspended, expires, final notice, cancel, charge off, wire.
- Any signing notice (it goes to section 7, not to noise).

The reason: nine notices for one Microsoft invoice came from a `noreply` sender and six sat unread.

## 6. Lookalike and blocked domains

A hit is flagged `security.notice` under Top of ledger. The counterparty field carries the lookalike as written. Nothing from it is evidence for the real counterparty.

| Domain or pattern | Imitates | What happened |
|---|---|---|
| `sumnhydraton.com` | `sumhydration.com` | Wire fraud. Five genuine replies went to it 2026-11-19 to 2026-11-21. HubSpot auto-created two contacts and company 372540752579 on 2026-11-20, still on record on 2026-12-07. HubSpot records flagged and renamed 2026-12-07. Archive is a person's step. |
| `cadenceinc.net` | `cadenceinc.com` | RFQ91027 sent under a staff name. Reported to the real company 2026-12-03 |
| Signing notice, subject "Outstanding Remittance Advise & Inv", display name "Account Payables" | A client's accounts payable | 11 notices in the audit window. Phishing |
| Signing notice carrying an unsolicited lender application | A lender | 19 notices in the audit window. Solicitation |

**The test for a new one.** Compare every external domain, on mail received and on mail sent, with every domain in section 3: one or two characters added, dropped or swapped, or the same name on another ending. A hit is listed beside the domain it imitates and proposed for this table.

## 7. Signature requests

A signing notice is an event only when both hold:

1. The envelope sender is the signing service's own domain (`docusign.net`).
2. The party that sent the envelope is on a domain in section 3.

The first test alone is not enough: 30 of the 47 notices in the audit window came through the real service and were phishing or solicitation. A request to sign by mail attachment is an event only from an exact address in section 3.

A notice that passes both tests and cannot be confirmed in the connected signing account is carried at weight `intention`, confidence medium. The connected DocuSign account is the Vault identity. The Brooks Stevens DocuSign login (created 2026-09-03) is not connected.

| Verified requester | For |
|---|---|
| `skahl@ppgretirement.net` | SECURE 2.0 Plan Amendment. Deadline 2026-12-31 per audit 04. Two reminders unread on 2026-12-07 |
| `joe@sumhydration.com`, `tyler@sumhydration.com` | MSA, SOW and amendments, by attachment |

## 8. Classes never read for content

The ledger carries a count and the class. No sender beyond the class, no subject, no body, no figure.

| Class | How it is recognised | On the ledger |
|---|---|---|
| Privileged legal | Mail to or from outside counsel. Firm domains are not listed yet: the Operations Lead supplies them. Until then the class is set by the signature block | Count only |
| Creditor and lender | `leafnow.com`. Headway Capital. Any collections or workout thread | Count only. A court or tax-authority notice is also same-morning |
| Partner-private | The 1:1 Teams chat between the two partners. Any Granola note between them on cash, payroll or creditors | Count only |
| HR and payroll detail | Pay, benefits, time-off dates, performance | The event exists (`hr.notice`, `bill.due`) with the class and no detail |
| Personal, family, medical | Anything not about an entity | Event id, `Entity: Personal`, no `What` line |
| Credentials and banking details | Wire instructions, account numbers, passwords, reset links | The event exists. The digits and links are never copied |

A held-class thread that was BCC'd to HubSpot still creates CRM records on its own. Intake reports the record creation as an event and carries none of the thread.

## 9. Contaminated window

`COMPROMISE_WINDOW`: `2026-09-28 00:00` to `2026-11-24 23:59` US Central. One value, held in `OPS_REGISTRY.md`. Every role reads it from there and states this default. The mailbox was compromised from 2026-09-28 (the Operations Lead's IC3 update of 2026-12-01). Fourteen sent items dated 2026-11-15 to 2026-11-21 are likely intruder-authored. Every event dated inside it is weight `intention`, confidence low, until a second surface agrees. Contacts, promises and payment instructions first seen inside it are unconfirmed.

Three end dates were on file and they differed: 2026-11-21 in this file, 2026-11-20 in the first `crm-recorder` spec, and the token reset of 2026-11-24 in audit 06. Settled 2026-12-08: the widest governs, start 2026-11-15, end 2026-11-24, until the Operations Lead narrows it in the registry. When the intrusion ended cannot be established from the evidence read. On 2026-12-20 the Operations Lead moved the start to 2026-09-28.

## 10. Unrouted, seen in the backfill

Each needs a rule. Proposed to `ops-architect`, decided by the Operations Lead.

| Counterparty | Nearest known | Question |
|---|---|---|
| `carusoventures.com` (two people) | none | Which entity: Brooks Stevens, Marmik or Family Office |
| `tfhoke@gmail.com`, T.Hoke, Inc. | none | Entity and purpose |
| `angrybovine.com`, `jett-group.com` | none | Entity. Who made the introduction was not read |
| `elevateperfgroup.com` | on file | One entity or routed by subject |
| The registrar account | `networksolutions.com` | Which entity owns the domain that cancels 2026-12-17 |
| 56 event registrants | none | Whether registrants become contacts, and under which rule |

## 11. Kinds that did not fit, for `ops-architect`

| Seen | Kind used | Gap |
|---|---|---|
| A request the firm made to a vendor or client (a quote, an assessment) | `promise.received`, confidence lowered | Settled 2026-12-08: `quote.requested` |
| Registration for the firm's own event | `contact.new`, confidence low | No kind for an event registration |
| A board edit or a CRM record change with no evidence event behind it | none. Listed as a record change | Whether record changes are events |
| Kinds that start no chain | routed by role scope | Settled 2026-12-08: the Single-step events table in `CHAINS.md` names the role, the write and the level for each of the 17 |

## 12. Private meetings

A meeting on this list reaches a record as title, time and attendees only (C2 step 2). Its extract is proposed, never written on the role's own authority. `meeting-scribe` counts it and does not describe it.

Seed, by class, from section 8. No named meeting is listed yet: the Operations Lead supplies them.

| Class | Test |
|---|---|
| Counsel | Any attendee is outside counsel |
| Creditor and lender | Any attendee is a creditor, a lender or a workout adviser |
| Partner-private | The two partners alone, or a title that names cash, payroll, creditors, ownership or partner terms |
| HR | Pay, benefits, performance, a hire or a departure |
| Personal, family, medical | Anything not about an entity |

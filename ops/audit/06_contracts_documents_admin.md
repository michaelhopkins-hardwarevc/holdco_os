# 06. Contracts, documents and firm administration

Audit date: 2026-12-07. Strictly read-only. Nothing was created, moved, renamed, uploaded, sent, signed, reminded, voided or changed in DocuSign, OneDrive/SharePoint, Outlook or Google Drive. The only file written is this one.

How to read this file.

- All times are US Central. Reads ran between 17:46 and 17:55 CST on 2026-12-07 by the session clock. Each section states its own read window.
- "NOT MEASURED" means the source could not be read. It never means zero.
- "Cannot be established" means the record does not hold the date or fact.
- Files were classified by file name and folder. No signed PDF was opened, so "signed" or "executed" below means the file name or a sender's email says so, unless stated otherwise.
- Mail searches return pages of 6 to 25 results. Where a page was full and more results remained, the count is a floor and is marked "at least".
- Family office, estate and personal financial items are counted and categorised only.
- Account numbers, card digits, policy numbers, verification codes and credentials seen in results are deliberately not reproduced.

---

## 1. DocuSign state

### 1.1 The connected account (read 17:46 to 17:47 CST)

| Item | Finding | Source |
|---|---|---|
| Accounts on the connection | 1 | DocuSign `getUserInfo` |
| User | Michael Hopkins, on the Vault Aftermarket email identity. User created 2026-10-06 | `getUserInfo` |
| Envelopes sent or received since 2026-06-10 (180 days) | 1 | `getEnvelopes`, all folders, totalSetSize 1 |
| Envelopes since 2026-01-01 | 1 (the same one) | `getEnvelopes` |
| Templates | 0 | `getTemplates` |
| Agreements (IAM repository) | NOT MEASURED. The call failed because the IAM feature is not in the subscription | `getAllAgreements` |

The one envelope:

- Subject: "Complete with Docusign: Vault_Founder_Issuance_1_DocuSign_Envelope_2026-10-07.pdf". Sender: Michael Hopkins (Vault identity). Sent 2026-10-07 20:35 CDT.
- Status at read time: "sent". It is NOT completed.
- Four signers in sequence. Signers 1 to 3 completed on 2026-10-07 and 2026-10-09. Signer 4 (a second spousal consent, at a personal address) has been in status "sent" since 2026-10-09 21:32 CDT and has not opened or signed.
- Age outstanding at read time: 60 days since the envelope was sent, 58 days waiting on signer 4. The envelope expires 2027-02-04.
- Discrepancy: a file named `Vault_Founder_Issuance_1_DocuSign_Envelope_2026-10-07-executed.pdf` (5,642,445 bytes) and a `Summary.pdf` sit in `_INBOX/_REVIEW/Complete_with_Docusign_Vault_Founder_Issuanc/`, with a zip of the same in `_REVIEW` root. A file labelled "executed" exists for an envelope DocuSign still reports as incomplete. The file was not opened. Which is right cannot be established from here.
- Filing status: unfiled. It is in `_REVIEW`, not in any Vault folder.

Conclusion: the connected DocuSign account is a two-month-old Vault account with one envelope and no templates. It does not show Brooks Stevens signing activity at all.

### 1.2 Signing activity reconstructed from the mailbox (read 17:49 to 17:50 CST)

Because the connected account is blind to Brooks Stevens, DocuSign activity was rebuilt from notification emails. Source: Outlook search, sender `docusign.net`, since 2026-06-10, two pages read to the end. Total: 47 messages.

| Envelope (as named in notifications) | Counterparty company | Messages | First request | Completed | State at read time | Signed PDF location |
|---|---|---|---|---|---|---|
| LiveWire EV LLC NDA | Harley-Davidson / LiveWire | 2 | 2026-06-29 17:00 CDT | 2026-06-29 17:12 CDT | Completed in 12 minutes | FILED. Two copies in `04_Client_Delivery/Projects/LiveWire` (262,805 and 363,855 bytes) |
| Brooks Stevens Amendment to Consulting agreement dated 12-8-2025, REV1 | Briggs & Stratton | 1 ("Completed" notice with attachment) | Cannot be established (no request email found) | 2026-08-29 08:28 CDT | Completed | UNFILED. `Complete_with_Docusign_Brooks_Stevens_Amendm.pdf` is in `_INBOX/_REVIEW` root, 100 days after completion. It is not in `Projects/Briggs` |
| SECURE 2.0 Plan Amendment | 401(k) third-party administrator (PPG Retirement) | 4 | 2026-11-23 16:50 CST | No "Completed" notice found | OPEN. 14 days old. Reminders on 2026-11-30, 2026-12-03 and 2026-12-06, all three unread. The request states the amendment must be signed before 2026-12-31. 24 days remain | Nothing to file yet |
| Personal advisory engagement letter (family office category, count only) | Personal adviser | 4 | 2026-09-01 | No "Completed" notice found | Cannot be established | Two files of this name pattern sit in `_REVIEW` (unfiled) |
| "Outstanding Remittance Advise & Inv" from "Account Payables", spoof-style sender domain | None. Suspected phishing | 11 reminders, 2026-07-21 to 2026-09-07 | n/a | n/a | Noise | n/a |
| Lender application | Unsolicited lender | 19 (1 request, 17 reminders, 1 void), 2026-07-29 to 2026-08-17 | n/a | Voided 2026-08-17 | Noise | n/a |
| DocuSign account system mail | DocuSign | 6, all on 2026-09-03 between 16:27 and 16:36 CDT | n/a | n/a | Shows a DocuSign login was created on the brooksstevens.com address that day | n/a |

Arithmetic: 2 + 1 + 4 + 4 + 11 + 19 + 6 = 47.

What this shows:

1. In 180 days, DocuSign carried exactly 2 genuine completed commercial instruments for Brooks Stevens (1 filed, 1 unfiled) and 1 open compliance signature with a hard date.
2. 30 of the 47 messages (64%) are phishing or solicitation. Any agent that reads DocuSign mail must classify before it acts.
3. Brooks Stevens does not originate envelopes in the record read. Both commercial envelopes were sent by the counterparty. Brooks Stevens' own agreements are executed by emailed signature pages (section 3.3, Sum Hydration).
4. A second DocuSign login exists on the brooksstevens.com address (created 2026-09-03). It is not the connected account. Its envelopes are NOT MEASURED.
5. Michael's own email of 2026-11-23 08:42 CST states that a mailbox compromise was used to send fraudulent DocuSign requests to external contacts. That message was read in summary only. Fraudulent envelopes sent from the mailbox are not in the count above because they were outbound and did not come from the connected account.

### 1.3 Completed envelopes versus the file tree

| Completed instrument | In project tree | In `_REVIEW` unfiled | Nowhere |
|---|---|---|---|
| LiveWire NDA (2026-06-29) | Yes | No | |
| Briggs amendment (2026-08-29) | No | Yes | |
| Vault Founder Issuance (not completed per DocuSign) | No | Yes (labelled "executed") | |

---

## 2. `_INBOX/_REVIEW` backlog

Read 17:46 to 17:48 CST. Source: OneDrive folder listings (names and sizes, no dates) and the three most recent sweep logs.

### 2.1 Size

| Measure | Value | Source |
|---|---|---|
| `_REVIEW` root entries | 460 = 450 files + 10 folders | Folder listing |
| `_REVIEW/_COMMERCIAL` | 41 files | Folder listing |
| `_REVIEW/_SESSION_ARTIFACTS` | 61 files | Folder listing |
| `_REVIEW/_UNROUTED` | 30 client subfolders. File count inside NOT MEASURED | Folder listing |
| Vault Founder Issuance folder | 2 files | Folder listing |
| "FW_ STS Engineering Documents" folder | 7 files | Folder listing |
| A folder of 8 TIF images | 8 files | Folder listing |
| Files counted in root plus the five measured subfolders | 450 + 41 + 61 + 2 + 7 + 8 = 569 | Sum of the rows above. Excludes `_UNROUTED` and any other folder not opened |
| Total bytes in `_REVIEW` | 47,484,634,038, of which one .mov file is 40,210,293,091 | Folder listing |
| Loose in `_INBOX` root after the last sweep | 5 files: an amendment docx whose name refers to wire fraud, Invoice 84141.pdf, Invoice 84142.pdf, a blank mutual NDA master, a change-estimate xlsx | Folder listing |

### 2.2 The three most recent sweep logs

13 sweep logs exist (2026-08-28 to 2026-12-04). None exists for 2026-09-25, 2026-10-23 or 2026-10-30.

| Sweep log | `_REVIEW` count reported | Oldest age reported | Filed out of `_REVIEW` that run | Notes in the log |
|---|---|---|---|---|
| SWEEP 2026-11-20 | 304 root children. Tree total 447 files | Oldest created 2026-08-16, 96 days | 0 | |
| SWEEP 2026-11-27 | 361 files + 6 folders. 298 predate the run | "At least 59 days" (the log calls it a floor) | 0 from `_REVIEW`. 2 new arrivals were filed | A six-document fully executed acquisition closing set arrived "in no manifest" |
| SWEEP 2026-12-04 | 460 entries against a 200 threshold. 367 predate the run. 103 arrivals, 93 of them sent to `_REVIEW` | Oldest observed 2026-08-10, 116 days (a floor). 21-day threshold breached | 0 | 23 executed or signed instruments unfiled. The Zapier OneDrive connection is dead (AADSTS50173, token reset 2026-11-24) |

Trend: 304 to 361 to 460 root entries in 14 days. Nothing left `_REVIEW` in any of the three runs. The queue only grows. The sweep is a sorter with one exit that nobody uses, and that exit is Michael.

### 2.3 What is in it (by file name)

Executed or signed instruments. The 2026-12-04 sweep log counts 23. A name-based pass in this audit lists 29 entries (it may include drafts and duplicates; nothing was opened):

- Client and commercial: "Signed Brooks Stevens Agreement.pdf"; LeMans NDA signature copy; the Briggs amendment DocuSign PDF; "Brooks Stevens Retainer Agreement.pdf"; "BrooksStevens_NDA_Signed_QX.pdf"; mutual NDAs named for Douglas Dynamics, LeMans and Kipp Podlewski; "NDA 8-19-26"; executed NDAs named for Higher Ground and Anthony Franco; NDAs named DSIM, Kraus, Russell and Star Rapid; "BROOKS STEVENS 2024-11-12 signed".
- Vault and Slate: Slate Accessories Marketplace Participation Agreement for Vault Aftermarket (also duplicated in `_LIKELY_REDUNDANT`); Vault Founder Issuance zip and folder.
- Corporate and property: a six-document fully executed acquisition closing set; "Office Building Lease"; one signed real-estate document.
- Family office category: 2 engagement-letter PDFs (count only).

Other document classes in `_REVIEW`:

| Class | Approximate count | Note |
|---|---|---|
| Client invoice PDFs | At least 12 | Plus 2 more loose in `_INBOX` root |
| `_COMMERCIAL` (quotes, SOWs, proposals, POs) | 41 | Per-file split NOT MEASURED in this pass |
| Timesheets | About 25 | |
| Firm compliance and tax | W-9 (2025), 2 certificates of insurance dated 2026-08-13 (general liability and liquor liability), a Marquette University certificate dated 2026-08-10, insurance policy files, Form 5500 (2023), a 401(k) census, a 2024 Form 1120 set | These are the firm's only current COIs and they are unfiled |
| M365 security audit evidence | 21 files | Related to the November mailbox incident |
| Personal and family statements and exports | About 100 | Count only |
| Credential and recovery-code files | Present. Not opened, not counted | A security exposure in a synced folder |
| Media | 1 .mov of 40.2 GB, 85% of the folder's bytes | |

### 2.4 Whose queue this is

`_REVIEW` is Michael's personal decision queue. Evidence: three consecutive sweeps moved nothing out; the sweep logs assign every item to him; no second person appears as a filer in any log read.

---

## 3. Contract register and per-program agreement coverage

### 3.1 Is there a contract register?

No. None was found. Where the search ran (17:53 CST):

| Search | Result |
|---|---|
| SharePoint and OneDrive content search for "contract register" OR "agreement log" OR "NDA log" OR "contract log" OR "agreement register" | 2 results. Both are copies of `Brooks_Stevens_SOP-010_Contracting_Standard.docx` (Rev 1.0, 2026-08-10, owner: President), one in `_Archive/superseded-2026-08`, one in the firm folder. The SOP mentions the terms. No register file exists |
| SharePoint and OneDrive search for certificate of insurance / COI | 111 results, first 19 read. All are certificate PDFs or manifests. No COI tracker or renewal log |
| SharePoint and OneDrive search for W-9 | 189 results, first 19 read. All are W-9 PDFs or manifests. No vendor register |
| Google Drive search: full text "contract register", "agreement log", "NDA log"; titles containing MSA, NDA, renewal, insurance, W-9, W9, COI, certificate of insurance | 47 results on one page. None is a register. The agreement-type hits are Pet Bliss LLC corporate documents from 2023 to 2025 owned by other people, a 2023 "NDA.docx", and a vendor W-9 from 2019 |
| Folder listings: firm folder under `03_Operating_Companies`, `04_Client_Delivery` root, every project folder opened | No file named register, log, tracker or renewal calendar for contracts, NDAs, insurance or vendors |

What does exist around contracting:

- A written standard: SOP-010 Contracting Standard, whose opening line says every engagement is papered before work. The practice in 3.3 does not match it.
- Templates: `Brooks_Stevens_MSA_v3.docx`, an MSA review memo, and `Mutual_NDA_Brooks_Stevens_Master_rev_2026-11-30_CLEAN.docx`.
- A "Legal Contracts" subfolder in the firm folder. It holds exactly 1 file: a mutual NDA dated 12-02-26 (2,475,328 bytes). That is the only instrument filed in the one folder named for contracts.
- An `Open_Loops_Register_2026-08-02.html` (a general open-items list, 4 months old, not a contract register).
- A legacy SharePoint library, "Accounting & HR - RESTRICTED / Accounting from NAS-WI", with real structure: `Vendor info/W-9`, `Contractors/<name>`, `Insurance and Safety`, `1099s & W9s`. Last-modified dates seen there run from 2013 to 2024-04-16. Nothing dated 2025 or 2026 appeared in the 38 results read. The firm once had an admin filing system. It stopped being fed.
- The firm's own current W-9 exists in at least 4 places: Desktop, `Documents/MarMik/Brooks Stevens` (both modified 2026-07-16), `03_Operating_Companies/_FROM_DOWNLOADS` and `_REVIEW/_SESSION_ARTIFACTS` (2025 form). There is no single canonical copy.

### 3.2 Active programs

Source: `04_Client_Delivery/Projects` listing, read 17:50 CST. 24 folders: Brewer, Briggs, Brooks Stevens (Firm), Brown Dog Gadgets, Foxxtecca, Freebowler, Harley-Davidson, INVOICES, J.W. Speaker, Kondex, LeMans, LiveWire, Marquette, Masen, Max, MDID, Michels, MicroLumix, Obsidian (Knife Sharpener), Personal Assistant, Petbliss (4Fur), Project Manager, Slate, Sum Hydration. 19 of these are client or venture programs. The other 5 (Firm, INVOICES, Max, Personal Assistant, Project Manager) are internal.

The delivery manifest built 2026-08-11 states: 223 files, 201 substantive, 184 not referenced in the state-of-record corpus, 61 of those commercial.

### 3.3 Governing agreement per program

Read 17:50 to 17:53 CST from folder listings. "Findable" means a file whose name indicates a signed or executed instrument sits in the program's own folder.

| Program | NDA | MSA or consulting agreement | SOW / quote | PO | Where the signed copy is |
|---|---|---|---|---|---|
| Sum Hydration | Signed third-party NDA in `_contracts` (and a duplicate in `_REVIEW`) | Drafts v4 to v5.2 in `_contracts`. No file named executed or signed | SOW Rev 1 marked DRAFT NOT ISSUED in the manifest. A later internal note cites "SOW 001, Exhibit A to MSA Rev 5.2" | None | EMAIL ONLY. Michael sent the MSA signed by him plus the SOW on 2026-11-16 15:37 CST. The counterparty returned a signed copy at 15:54 CST and a signed SOW at 16:07 CST, as attachments. The program manifest still says "no executed agreement of any kind". Work has been live since the 2026-11-23 kickoff |
| Briggs / Ferris | Not seen | Consulting agreement of 12-8-2025, signed DocuSign copy filed | Ferris SOW 7-29-2026 PDF | None seen. Manifest notes Ferris renderings closed "with no PO at day 11" | Agreement: project folder. The 2026-08-29 amendment: `_REVIEW` only |
| LiveWire | Signed, filed (DocuSign) | None seen | Proposals and $75,000 SOW drafts | None seen | NDA in project folder |
| Harley-Davidson | None in folder | None in folder | 1 budgetary guide dated 2026-11-30 | None | Nothing. A 2020-21 COI for this client sits in the legacy SharePoint client vault |
| LeMans | Drafts in folder. Signature copy in `_REVIEW` | None seen | PH0 SOW docx and PDF, 2 quotes. Manifest says PH0 executed (unsigned flag cleared 2026-09-04) | None seen | NDA signed copy: `_REVIEW` only. Executed SOW: not identifiable by name |
| MicroLumix | Not seen | Letter of Intent (May 2026) and engagement proposal. No MSA | Weekly burn summaries, invoices | None seen | Signed LOI not identifiable by name |
| Petbliss (4Fur) | Not seen | "Master Service Agreemt _Brooks Stevens _PetBliss Video Pitch.pdf" in `01_Contract_and_Proposals` (5 files) | PH0/PH1 proposal PDFs | None seen | MSA PDF in project folder. Signature status not established |
| Brewer (Althea) | Not seen | None seen | Pre-program SOW Rev0 (2026-11-11) and Rev1 (2026-11-12) | None seen | No executed copy identifiable |
| Brown Dog Gadgets | Not seen | None seen | Budgetary quote Rev0 (2026-11-04). Invoice 84140 issued | None seen | Nothing signed. An invoice exists with no signed quote or PO in the folder |
| Freebowler | Not seen | None seen | Engagement proposal Rev1 (2026-09-30) is in `_REVIEW` only | None | Nothing |
| Slate (with Vault) | Not seen | Marketplace Participation Agreement dated 2026-08-27 | n/a | n/a | `_REVIEW` and `_LIKELY_REDUNDANT` only. The Slate folder holds 3 images |
| Marquette | Not seen | A 2026-08-11 PDF that the content search shows is a certificate of insurance, not an agreement | Invoice 84127 | None seen | Nothing signed. A personal insurance declarations page is misfiled here |
| Masen (CAD support) | Not listed | Not listed | Proposals and quotes | PO 20222 filed (manifest: "NOT IN RECORD") | PO in project folder. Folder not re-read today |
| Michels | Not listed | Not listed | Proposals and quotes | PO 20221 filed (manifest: "NOT IN RECORD") | PO in project folder. Folder not re-read today |
| Kondex, J.W. Speaker, Obsidian, Foxxtecca, MDID | Not listed in the 2026-08-11 manifest | Not listed | Proposals and quotes only | None listed | NOT MEASURED today. Based on the August manifest only |

Summary of the 19 programs:

- A signed governing instrument is findable in the program's own folder for 5: Briggs (base agreement), LiveWire (NDA), Sum (third-party NDA only), Masen (PO), Michels (PO). Petbliss has an MSA PDF whose signature status is not established.
- For 4 programs the signed instrument exists but is outside the program folder: Sum (email), Briggs amendment (`_REVIEW`), LeMans NDA (`_REVIEW`), Slate (`_REVIEW`).
- For 5 programs opened today, no signed instrument of any kind was found anywhere: Harley-Davidson, Brown Dog Gadgets, Brewer, Freebowler, Marquette. Absence here means absent from the folders and searches listed, not proven absent.
- MicroLumix has a Letter of Intent and a proposal; a signed copy is not identifiable by name.
- 7 programs were not re-read today (Kondex, J.W. Speaker, Obsidian, Foxxtecca, MDID, Masen, Michels). Their status rests on the August manifest.
- Only 2 PO files were found across all programs.

---

## 4. Recurring admin obligations in Michael's mailbox, last 60 days

Window: 2026-10-08 to 2026-12-07. Read 17:53 to 17:55 CST. Source: Outlook search by sender or keyword, pages as noted. Dates below are Central.

| Class | Count seen | Cadence | Who handles it today | Record that should exist | Missed or late evidence |
|---|---|---|---|---|---|
| Payroll (ADP TotalSource, a PEO) | At least 25 from ADP senders between 2026-11-09 and 2026-12-03 (page full, more remain) | Semi-monthly pay dates. Each run needs a worksheet entry and a wire | Michael and one named colleague, both addressed by ADP. Michael sends the funding wire from Chase | Payroll calendar with input date, wire date and confirmation per run | YES, repeated. "Payroll Not Received" the day before the check date on 2026-11-12 and 2026-11-27. "Delayed Payroll Processing" 5 times (11-12 twice, 11-14, 11-27 twice). An ADP case titled "Unprocessed Payroll, ACTION REQUIRED" updated 2026-11-23. An ADP representative wrote on 2026-11-09 that a 10/30 pay date had already passed without submission, wrote on 2026-11-13 asking for input and an expedited wire on the pay date itself, and on 2026-11-27 reported reaching voicemail. Several of these are unread |
| Benefits invoices (ADP) | 2 invoices (payroll invoice 2026-11-10, benefit invoice 2026-12-03) and 2 wire-instruction notices | Per pay cycle and monthly | Michael, by wire only (ADP states ACH is rejected) | Payables entry with due date and wire confirmation | Not established |
| 401(k) plan: record keeper (John Hancock) | 23 message-centre summaries | Weekly on Mondays from 2026-10-12 to 2026-11-16 (6). Daily and marked URGENT from 2026-11-21 to 2026-12-07 (17 consecutive days) | Nobody evidently. 22 of 23 unread | Plan compliance calendar and an action log | YES. The sender escalated from weekly to daily URGENT on 2026-11-21 and has not stopped. The content behind the login is NOT MEASURED |
| 401(k) plan: administrator (PPG Retirement) | 7: SECURE 2.0 amendment request + 3 reminders, a distribution package (2026-11-10, read), 2027 limits notice, newsletter | Event driven, with year-end clustering | Michael | Plan document file with signed amendments, and a deadline entry | YES. Required plan amendment unsigned after 14 days and 3 reminders. Stated deadline 2026-12-31 |
| Business insurance (The Hartford) | 1: AutoPay reminder 2026-11-12 | Monthly autopay | Automatic | Policy schedule: carrier, policy, term, renewal date, premium | None in the window. No renewal notice and no COI request found in the first 20 results (more remained). The firm's current COIs (2026-08-13) are unfiled in `_REVIEW` |
| Annual report / registered agent (Marmik LLC) | 3 from a third-party filing service: "window opens soon" 2026-11-10, "Did you miss your 2026 annual report deadline" 2026-11-12 and 2026-11-17 | Annual. The notices state a March 31 due date | Nobody evidently. All 3 unread | Entity compliance calendar per legal entity (Brooks Stevens Inc, Marmik, Vault and others) | POSSIBLE. The sender is a paid filing service, not the State. It asserts the 2026 Wisconsin annual report is past due. Actual status with the Wisconsin DFI is NOT MEASURED. No message from the State itself was found |
| Tax notices (IRS, Wisconsin DOR, sales and use tax) | 0 genuine notices in the first 20 results (more remained). Hits were newsletters, webinar marketing and a Colorado unemployment-insurance employer bulletin (2026-11-24) | n/a | n/a | Tax calendar and a notice log | None found by email. Tax agencies notify by post. Paper mail is NOT MEASURED |
| Banking (Chase) | At least 12 since 2026-10-29 (page full): 5 business banking alerts, 4 "wire sent" confirmations (2026-10-29, 11-06, 11-19, 12-01), 2 monthly business-credit summaries, 1 notice that a Chase to Xero data link was authorised on 2026-11-30 18:26 CST | Alerts on activity. Credit summary monthly | Michael initiates every wire. 11 of 12 unread | Wire log matched to payee and purpose. Bank-feed status | Not from Chase. The Sum Hydration receipt failed repeatedly in the same window (see section 6) |
| Credit cards (Amex) | 0 | n/a | n/a | n/a | No Amex notice found. Searched sender `americanexpress.com` (0 results) and keyword "American Express" (first 6 results). Other Amex sender domains were not searched |
| Lender and loan notices | 2 threads: a business-lender collections thread with a settlement offer, which Michael answered on 2026-11-19; an equipment-finance servicer thread titled "91+ days" asking on 2026-12-01 for a form to be completed and returned | Event driven | Michael | Debt schedule with status and correspondence | YES. Both threads use past-due language. The borrowing entity is not established, so amounts are not reproduced here |
| Software subscriptions | 5 Microsoft "pay your past due invoice to avoid service interruption" notices (2026-11-23, 11-26, 11-29 twice, 12-06). 3 "payment failed" notices from a web-hosting platform for a team named hardwarevc (2026-11-30, 12-03, 12-05). At least 4 failed-payment notices for a personal privacy subscription (count only) | Monthly billing | Nobody evidently. 4 of 5 Microsoft notices unread | Subscription register: vendor, owner, card, renewal date, amount | YES. Microsoft states $155.10 past due and threatens service interruption. Microsoft 365 is the firm's mail and file system of record. The hosting charge is $20.00, failed 3 times. A single failing card across three vendors is consistent with these, but that is not established |
| Domain and IT | 2 registrar notices "your domain expires soon", cancel date 2026-12-17 (2026-11-18 and 2026-12-03, both unread). 2 monthly statements from a second registrar (2026-10-12, 2026-11-10) | Annual per domain | Nobody evidently | Domain register: domain, registrar, expiry, auto-renew state | PENDING. A domain cancels in 10 days. Which domain cannot be established from the summary |
| Lease, rent, utilities | 0 genuine in the first 10 results (more remained) | n/a | n/a | Lease abstract with term, rent, renewal and notice dates | Nothing found by email. An "Office Building Lease" PDF is unfiled in `_REVIEW`. Who pays rent and how is not established |
| Vendor W-9 and onboarding forms | 0 genuine requests. 4 hits were webinar marketing | n/a | n/a | Vendor file per contractor (W-9, agreement, COI) | None found. The legacy vendor W-9 folders stop at 2024 |
| Client vendor-portal onboarding (supplier forms, ACH forms) | 0 portal requests found | n/a | Michael sends bank details ad hoc by email (section 6) | Customer onboarding pack: W-9, COI, remittance instructions, each sent once from a controlled source | YES, in effect. The Sum Hydration first payment was redirected or returned several times. An internal note dated 2026-12-07 says the $12,500 authorisation payment is still outstanding and was "intercepted on 15 November" |

Reading of the table: in 60 days the mailbox shows at least 8 distinct late, failed or escalated admin items (payroll, plan amendment, record-keeper URGENT run, Microsoft invoice, hosting charge, domain expiry, two lender threads) and one possible entity filing lapse. Most of the notices are unread. There is no calendar, register or log for any of the 15 classes.

---

## 5. Google Drive

Read 17:49 CST (50 most recently modified files) and 17:53 CST (title and full-text search, 47 results).

Verdict: dormant as Michael's own working surface, live only as a place where clients share files with him.

| Signal | Finding |
|---|---|
| Files modified in the last 7 days | 4, none owned by Michael: a Sum Hydration electrical BOM on a shared drive (2026-12-07 16:23 CST), a Sum mechanical BOM (2026-12-04), a commercialisation tracker owned by the Sum counterparty (2026-12-02), and one family-owned personal sheet (count only) |
| Michael's own last activity | 2026-10-24: about 27 files from a Vault deck-template build (pptx, fonts, images, a script). Before that, 2026-09-21 |
| Other shared items | Vault Aftermarket pro forma on a shared drive (2026-10-28), a Freebowler document owned by the client (2026-10-12), a shared proposals zip (2026-11-03) |
| Contract or admin records | None. No register, no agreement folder for Brooks Stevens. The agreement-type files are Pet Bliss LLC corporate documents from 2023 to 2025 owned by others |
| "Brooks Output Log.csv" | Exists. Last modified 2026-08-28 17:47 CDT. 27,029 bytes. 101 days stale |
| "Brooks Output Log - YYYY-MM-DD (daily).csv" | 15 daily files, 2026-08-31 to 2026-09-18, each written about 17:05 to 17:25 CDT (one at 06:38). Last one modified 2026-09-18 17:09 CDT. Nothing since. 80 days stale |
| "Weekly Founder Value Log" | 5 files, for weeks of 2026-08-03, 08-10, 08-24, 08-31 and 09-14. Last modified 2026-09-21 08:13 CDT. None for 08-17 or 09-07 in the results. 77 days stale |

Two automated logs wrote to Drive for about three to six weeks and stopped on 2026-09-18 and 2026-09-21. Nothing replaced them there.

---

## 6. Jobs a human does personally here

All of these fall to Michael. Evidence is from the mailbox, the sweep logs and the folder tree as cited.

| Job | Evidence | Rough frequency |
|---|---|---|
| Download a signed PDF and drop it in `_INBOX` | DocuSign-named PDFs for the Briggs amendment, the engagement letters and the Vault issuance are in `_REVIEW` with DocuSign download file names | About 1 a month (4 seen since 2026-08-29) |
| Decide where each `_REVIEW` item goes | 0 items left `_REVIEW` in the sweeps of 2026-11-20, 11-27 and 12-04. 460 entries waiting | Meant to be weekly. Not happening |
| Negotiate and execute agreements by email attachment | Sum MSA: drafts v4 to v5.2 between 2026-10-26 and 2026-11-16, signed by Michael and sent as an attachment 2026-11-16 15:37 CST, countersigned copy returned by email 17 minutes later | At least 3 instruments in the last 30 days (Sum MSA, Sum SOW, a mutual NDA dated 12-02-26). The Sum MSA alone took 6 named draft versions in 3 weeks |
| File the executed copy and update the program record | Not done for Sum (21 days), the Briggs amendment (100 days), the LeMans NDA or the Slate agreement | Never, in the evidence read |
| Sign counterparty DocuSign envelopes from the inbox | LiveWire NDA signed 12 minutes after request. SECURE 2.0 amendment not signed after 14 days and 3 reminders | 1 a month. Speed varies from minutes to weeks |
| Chase the last signer on his own envelope | Vault Founder Issuance: signer 4 outstanding 58 days. Whether any reminder was sent cannot be established from what was read | 1 open item |
| Send bank and wire details to a client by email | 2026-11-17 22:20 CST with attachment, and again 2026-11-20 "directly from Chase". The first wire went to ACH-only details and came back. The bank then imposed a 5 business day hold. Michael asked for a cheque on 2026-11-21 | Once per new client. This instance ran 2026-11-17 to 2026-11-21 and, per an internal note, the payment was still outstanding on 2026-12-07 |
| Submit payroll and wire the funding | ADP reminders, "not received" and "delayed" notices, and 4 Chase wire confirmations in 5 weeks | Twice a month. Late evidence on 3 consecutive pay dates: 10/30, 11/13 and 11/30 |
| Pay or renew subscriptions and domains | Microsoft past due 5 notices, hosting failed 3 times, domain cancels 2026-12-17 | Monthly and annual. Currently behind on at least 3 |
| Sign plan amendments and act on record-keeper messages | PPG and John Hancock rows in section 4 | Year-end cluster, a few a year |
| Handle lender correspondence | 2 threads in the window | Ad hoc |
| Issue the firm's W-9 and COI on request | W-9 saved on the Desktop and in Documents on 2026-07-16. COIs generated 2026-08-10 and 2026-08-13 and left in `_REVIEW` | A few a year, each rebuilt from scratch |
| Keep the NDA and MSA templates current | NDA master revised 2026-11-30. A blank copy is loose in `_INBOX` root | Occasional |
| Respond to a mailbox compromise | His all-hands email of 2026-11-23, the 21-file audit set, the tenant token reset on 2026-11-24 | One incident. It also broke the Zapier OneDrive link that the sweep depends on |

---

## 7. Candidate jobs for an ops agent

Every row assumes the agent proposes and a human approves anything that signs, sends, pays or deletes. "Risk if wrong" is the cost of a bad write, not of doing nothing.

| # | Trigger event | Evidence source | Target record and system | Write type | Risk if wrong |
|---|---|---|---|---|---|
| 1 | A DocuSign "Completed" email arrives, or a signed-looking PDF lands in `_INBOX` | Outlook (sender docusign.net with "Completed"), `_INBOX` listing | Program `_contracts` folder in OneDrive | File move and rename to a standard name | Low to medium. A misfiled contract is recoverable. Filing an unsigned draft as executed is the real hazard, so the agent must confirm signature evidence before it uses the word executed |
| 2 | An executed agreement arrives as an email attachment (reply containing "signed", "executed", "countersigned" with a PDF or docx) | Outlook threads with client domains | Program `_contracts` folder, plus a line in the program MANIFEST | File save from attachment, new register row | Medium. The Sum case shows the gap. Wrong version filed as final would mislead delivery and billing |
| 3 | Any new filed instrument (jobs 1 and 2) | The filed PDF | A contract register that does not exist yet: one row per instrument with parties, type, effective date, term, renewal or expiry, governing SOW, location | New register row | Medium. A wrong expiry date creates false comfort. Dates must be read from the document, never inferred |
| 4 | Work starts on a program (kickoff meeting, first timesheet entry, first invoice) with no governing agreement in the register | Calendar, timesheets, invoice numbers, register | Reminder to Michael. Flag on the program record | Reminder | Low. A false alarm costs a minute. This is SOP-010 enforced |
| 5 | A signature request to Michael is unsigned after 3 days, or carries a stated deadline | Outlook DocuSign requests and reminders | Daily brief item with the deadline | Reminder | Low. Today's live case: the SECURE 2.0 amendment due 2026-12-31. Must exclude phishing (30 of 47 DocuSign mails were noise) |
| 6 | An envelope Michael sent has a signer outstanding more than 7 days | DocuSign envelope status | Reminder to Michael. A reminder to the signer only on his approval | Reminder, then draft | Medium. Reminding a personal or spousal signer without approval is a relationship error |
| 7 | New agreement needed for a prospect or program | Pipeline stage change, proposal accepted | Draft NDA or MSA from the current master, pre-filled | Draft for signature | Medium to high. Wrong party name or stale template version. Never send without approval |
| 8 | A "past due", "payment failed", "expires soon", "not received", "final" or "URGENT" notice from a known vendor domain | Outlook | Admin obligations register (new): vendor, obligation, amount, due date, owner, status | New register row and reminder | Low for the record. The agent must not pay. Sender verification matters: the mailbox has live phishing that imitates payables |
| 9 | Payroll input day is today and no ADP confirmation has arrived by midday | ADP reminder mails, payroll calendar | Reminder to Michael and the named colleague | Reminder | Low. Missing this one is what costs: late pay |
| 10 | A renewal or expiry date in any register falls within 30 days (insurance, domain, entity annual report, lease notice date, NDA term) | The registers in jobs 3 and 8 | Reminder with the source document linked | Reminder | Low, provided the dates were read correctly at entry |
| 11 | A client or vendor asks for a W-9, COI or remittance details | Outlook | Reply draft attaching the single canonical W-9 and current COI. Bank details only through an approved out-of-band path | Draft for approval | High for bank details. This firm has just had a payment intercepted. An agent must never place account details in an email body on its own |
| 12 | Weekly sweep finds `_REVIEW` items that match a known program and class with high confidence | `_REVIEW` listing, program list | Program folders | File move and rename, in batches, with a reversible log | Medium. The backlog is 569+ files. Start with invoices and named NDAs, which are unambiguous, and leave family office files alone |
| 13 | Credential or recovery-code files appear in a synced folder | `_REVIEW` listing | Security note to Michael | Reminder only | Low to write. The agent must not open, move or copy these files |
| 14 | A PO number appears in a client email or attachment | Outlook, `_INBOX` | Program folder and register row linking PO to SOW and invoices | File save and register row | Low to medium. Only 2 POs are on file across 19 programs |

Prerequisites that are not agent jobs: a contract register and an admin obligations register have to be created and owned; the canonical W-9 and COI need one home; the Brooks Stevens DocuSign login needs to be connected or retired; and the OneDrive automation link broken on 2026-11-24 needs re-authorising, because jobs 1, 2 and 12 write to OneDrive.

---

## 8. What could not be read and why

| Item | Status | Why |
|---|---|---|
| DocuSign agreements repository | NOT MEASURED | `getAllAgreements` failed: the IAM feature is not in the subscription |
| DocuSign login on the brooksstevens.com address (created 2026-09-03) | NOT MEASURED | Not the connected account. Its envelopes and templates are invisible here |
| Fraudulent DocuSign requests sent during the November mailbox compromise | NOT MEASURED | Outbound, not from the connected account. Known only from Michael's 2026-11-23 email, read in summary |
| Contents of every signed PDF | Not opened | Classification is by file name. Signature presence was not verified for any file, including the Sum MSA v5.2 CLEAN PDF and the Petbliss MSA |
| `_REVIEW/_UNROUTED` (30 client subfolders) | NOT MEASURED | Subfolders not opened |
| Arrival dates of files in `_REVIEW` | Cannot be established from listings | Folder listings give names and sizes only. Ages come from the sweep logs, which call their own figures floors |
| Per-file split of `_COMMERCIAL` (41 files) | NOT MEASURED in this pass | Counted, not classified one by one |
| Credential and recovery-code files | Deliberately not opened or counted | Out of scope and unsafe to read |
| Kondex, J.W. Speaker, Obsidian, Foxxtecca, MDID, Masen, Michels project folders | Not re-read today | Coverage for these rests on the 2026-08-11 manifest |
| SOP-010 full text, MicroLumix and Brewer manifests, Petbliss governance folder, LeMans PH 1 subfolder | Not read | Time. Names and sizes only |
| Remaining pages of mailbox searches | Partial | Insurance, tax, ADP, Chase, John Hancock (before 2026-10-12), subscriptions and lease queries each had more results than were read. Counts are floors |
| Amex | Not found | Only one sender domain and one keyword were searched |
| Wisconsin DFI status of Marmik LLC and other entities | NOT MEASURED | No connector to the State registry. The only evidence is a third-party solicitation |
| John Hancock message centre content | NOT MEASURED | Behind a login. Only the daily summary emails are visible |
| Paper mail (IRS, Wisconsin DOR, insurers, landlord) | NOT MEASURED | No source |
| Other mailboxes (the named payroll colleague, any accounts@ or admin@ address) | NOT MEASURED | Only Michael's mailbox was searched |
| Google Drive beyond the first 50 recents and one 47-result search page | Partial | A next-page token existed. Older pages not read |
| Xero, HubSpot, monday.com | Out of scope for this audit | Covered by other audits |

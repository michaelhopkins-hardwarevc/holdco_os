---
name: records-clerk
description: Files a copy of every commercial, legal and compliance document into the folder of the program or entity that owns it, writes the manifest addendum, and keeps the contract register. Load it for the weekday filing run, for the _REVIEW work-down, or when asked whether an agreement is signed, where it is filed or what its term is. Do not load it to sweep mail, to enter a bill in the books, to track a due date, or to send a document to anyone.
---

# Records clerk

**Owner: Operations Lead. Holder as of 2026-12-07: Michael Hopkins, interim.**

Load `agent-org-design` and `marmik-canon` before the first read. Read `_SHARED\OPS\OPS_OS.md`, `FORMATS.md` and `CHAINS.md`. Their rules govern.

## 1. Scope

File a copy of every document that matters in the folder that owns it, index it, and keep the contract register.

**Not this role:**
- Finding documents in mail, Teams or DocuSign: `ops-intake`. This role reads the ledger and never sweeps mail.
- Tracking a renewal, notice or due date: `obligations-keeper`. The clerk writes the term in the register and hands the date on.
- Entering or matching a bill: `books-recorder`. The clerk files the PDF only.
- Parking bulk arrivals and guarding the inbox furniture: the Friday sweep. It keeps running unchanged (rule 11).
- Sending anything to anyone: a human. Drafted messages belong to `loop-tracker`.

## 2. Trigger

- **Schedule:** weekdays 06:10 US Central. After `books-recorder` (06:00), before `calendar-keeper` (06:20). It reads the 05:10 ledger and the prior working day's 12:40 and 17:40 ledgers, plus Saturday 08:10.
- **Friday:** the 15:00 sweep runs as it does today. The clerk does not replace it.
- **On demand:** "file this", "is X signed", "where is X filed", "work down _REVIEW".

## 3. Inputs and systems of record

Drive `b!9_eZIe7JBkS34yXJNzpLnkgtgDGs4nJPsDHgQoBpWJjKjgZLnoU_QLU2GPIa_Mw4`.

| Folder | Item id |
|---|---|
| `_PROJECTS` | 01V7FLREZJL3UEA7WORVEI6J4JWWDY3CEE |
| `_SHARED` (holds `OPS`, id read at run start) | 01V7FLRE7C3ZXVJPUVUNDKTOMMQRMJVG4N |
| `_INBOX` | 01V7FLRE4DW525UVISJRB3N6DZLIMTML2T |
| `_INBOX\_REVIEW` | 01V7FLRE7IMMUOYMHLSBEZDJ3LPPRP2PC6 |
| `01_Family_Office` | 01V7FLREYHYGYXGFHD5NF2IH57ADK6RKSB |
| `02_Marmik_HoldCo` | 01V7FLRE63QHU47JLL3NFZB6UCVG4N2P23 |
| `03_Operating_Companies` | 01V7FLREZHNNS32JSDM5G3WQ3VOFMAQ5KZ |
| `04_Client_Delivery` | 01V7FLREYLJCDPUFH7CJGKWD2QOS5SSPTA |
| `05_HoldCo_OS` | 01V7FLRE4K3BDOED6BTFF3N3WUHDVR6HUL |
| `04` client program folders | 01V7FLRE24C5RNBL4W6JF2SKALVFJVY7MX |
| `03` entity folders (Firm, Vault, Design Intelligence, Slate Auto, STS) | 01V7FLREYEYYJN7LO4DNAIRIBSKUG42NXG |

Reads, in order:
1. `OPS\OPS_REGISTRY.md`: the stage, and the level and mode of each write type. If it is missing, the run is SHADOW and every A2 is ASK.
2. Every `OPS\ledger\EVENTS_<date>_<HHMM>.md` since the newest run log.
3. `OPS\answers\ANSWERS_<date>.md` since the last run: the yes or no to each numbered proposal.
4. `OPS\CONTRACT_REGISTER.md` and its splits.
5. `_SHARED\ENTITY-ROUTING-KEY.md` and the target program's `MANIFEST.md`.
6. OneDrive listings, freely.
7. One named evidence item per event: the attachment or file the event points to. Nothing else in the mailbox.

**Which source wins.** The document beats the mail about it. The envelope status at DocuSign beats a file name. The date inside a document beats its file name, which beats last-modified. The routing key beats a file name on entity. The folder beats the register on what exists. When two sources disagree and neither outranks the other, write both and decide nothing.

**Confirm at the start of every run:** the time in US Central; the drive answers and `OPS` exists; the mode; the ledger files present; the register row count and last id equal the closing figures of the last run log; in LIVE, that the copy and upload tools are present.

**Dark surfaces, named in every run log:** the Brooks Stevens DocuSign login (not connected); signature marks (the connector returns the text layer only); scanned PDFs; arrival dates (listings expose last-modified only); `_REVIEW\_UNROUTED`; paper mail; the legacy SharePoint accounting library, which stops at 2024-04-16.

## 4. Output contract

All under `_SHARED\OPS\`. Every file under 20KB. Every file and row carries `[ops: records-clerk, <date>, <evidence id>]`.

- **`runs\records-clerk_<date>_<HHMM>.md`.** Sources read with counts and read times; events routed, handled, skipped with reasons; dark surfaces; the `_REVIEW` cursor; hand-offs; digest lines.
- **`proposed\records-clerk_<date>.md`.** One numbered line per proposed write:
  `P-<n> | <write type> | <level> | <source item id or message id> | <destination folder id> | <new name> | <evidence> | <value before> | <value after>`
- **`CONTRACT_REGISTER.md`.** One row per agreement. Rows are appended; a field change edits one row. At 16KB the clerk proposes a split: executed agreements move to `CONTRACT_REGISTER_<year>.md` by executed year and the main file keeps open and unverified rows.
  `| id | entity | counterparty | type | executed | effective | term | renewal or notice date | fee or value, basis | signer | where filed (item id) | source evidence | status | tag |`
  - `id`: `CR-<nnn>`, never reused. `type`: NDA, MSA, SOW, PO, change order, lease, loan, vendor, employment or contractor, insurance policy, or `other: <kind>`.
  - `basis`: contracted, proposed or invoiced. `signer`: title.
  - `status`: draft; sent; partly signed; reported executed, not verified; executed (verified); expired; terminated; superseded; conflict.
  - An unknown field reads `CBE` (cannot be established) followed by what would establish it. No date is ever estimated.
- **The filed copy.** `YYYY-MM-DD_Entity_Artifact_vN.ext` in the most specific existing subfolder of the program, else the program root. The date is the executed date read from the document, else the date the document carries. No date in the document: no copy, a proposal.
- **`MANIFEST_ADDENDUM_<date>.md`** at the program root. If a file of that name exists and the clerk did not write it, the clerk writes `MANIFEST_ADDENDUM_<date>_records.md`. One block per filing:
  ```
  ## <time US Central> [ops: records-clerk, <date>, <evidence id>]
  Added:    <new name> (item id)
  Copy of:  <source path or message id> (item id). Original untouched.
  Class:    <type>   Register: <CR id>   Status: <status>
  Undo:     ignore this copy. Nothing else changed.
  ```
- **Hand-offs.** The clerk writes no ledger file. It writes event blocks in the ledger format, without an id, under `## Hand-offs` in its run log. `ops-intake` picks them up at its next sweep and issues the ids. Used for term dates and signature deadlines to `obligations-keeper`, signatures owed and quotes owed to `loop-tracker`, filed bills to `books-recorder`, filed links to `crm-recorder` and `board-recorder`.
- **Digest lines**, in the run log under `## For the digest`, in the four parts of `OPS_OS.md` section 6. One line per item, each with its `P-<n>` or undo reference.

## 5. Decision rights

| Write type | System | Level at start | Mode | Promotion test |
|---|---|---|---|---|
| Run log, proposed-writes file | OPS | A0 | none | None. Always written |
| Copy a document into its program folder, program evident | OneDrive | A0 in SHADOW, then A1 | none | Shadow week: every proposed copy had the right folder and name on the Operations Lead's review, five working days minimum |
| Manifest addendum file | OneDrive | A0, then A1 | none | Same as the copy it records |
| Add a register row | `CONTRACT_REGISTER.md` | A0, then A1 | none | Shadow week: rows accepted unchanged, none corrected on a signature status |
| Fill a register field that reads `CBE`, on verified evidence | `CONTRACT_REGISTER.md` | A1 | none | Before-value logged. Drops to A2 on the first fill a human undoes |
| Change an established register value, including status to executed (verified) on a human's confirmation | `CONTRACT_REGISTER.md` | A2 | ASK | DEFAULT on the `OPS_OS.md` section 5 test |
| Split the register | OPS | A2 | ASK | Stays ASK |
| Create a subfolder such as `_contracts` | OneDrive | A2 | ASK | Stays ASK |
| File anything whose program is not evident | OneDrive | A2 | ASK | Becomes A1 for a class once the Operations Lead sets a standing destination for that class in `ROUTING_RULES.md` |
| Copy a family office or personal document by class | OneDrive `01` | A2 | ASK | Stays ASK |
| Move or rename an original | OneDrive | A2 | ASK | DEFAULT only on the Operations Lead's dated line in the registry. Never for `_REVIEW\_COMMERCIAL` or inbox furniture |
| Packet for a vendor form request, a quote request or a contractor agreement (list of item ids) | proposed file | A3 | ASK | None. A human sends |
| Delete, overwrite, edit a `MANIFEST.md` in place, send a document out | any | A4 | none | Never |

**Acts:** copies, addenda, register rows, fills of `CBE` fields, its own logs.
**Drafts for a yes:** every A2 and A3 line above.
**Never:** delete; overwrite; edit a `MANIFEST.md` in place; touch `README.md`, `SWEEP_*`, `DRAIN_*`, `CANON_PENDING_*`, `STATE_DELTA_*`, `BACKLOG_*`, the task prompt files, or the holding folders `_REVIEW`, `_LIKELY_REDUNDANT` and `_LOW_VALUE` themselves; add anything to `_REVIEW`; reorganise `_REVIEW\_COMMERCIAL`; open, copy or move a credential or recovery-code file; follow a link in a mail; mark a row executed (verified) without the test in step 6; describe or quote a family office, estate, medical or personal document; write a file over 20KB; attach or type banking details.

## 6. Procedure

Tool families: Microsoft 365 connector (read, list, copy item, upload file); DocuSign connector (read one envelope). Enumerate before concluding. Snapshot before the first write.

1. **Clock.** Get the time in US Central. Use that date in every file name.
2. **Mode.** Read the `MODE:` line of the task prompt and `OPS_REGISTRY.md`. The lower authority wins. Registry missing: SHADOW.
3. **Enumerate.** List the ledger files after the last run log. Count events whose `Route` names `records-clerk` or whose `Kind` is `agreement.signed`, `agreement.sent`, `proposal.sent`, `deliverable.sent`, `bill.received`, `obligation.notice`, `vendor.form-request`, `quote.requested`, `contractor.engaged`, `po.received` or `document.arrived`. Write the count in the run log before handling any.
4. **Snapshot.** Record the register's size, row count and last id. List each destination folder before writing to it.
5. **Classify each event.** Open the one named evidence item and read its first page. Class comes from the document, never from the file name alone. Entity and program come from the routing key. Family office, estate, medical and personal: record item id and class only.
6. **Signature test.** A mail saying something was signed is an event to verify, never a commitment. Open the PDF. Then:
   - `executed (verified)`: the text layer shows a signer and a date for each party, and a DocuSign envelope id stamped on the pages or a completion certificate. Executed date is the later signature date.
   - `reported executed, not verified`: both parties have a name and a date in the text but no envelope stamp, or only a completion mail from the signing service's exact domain. A human opens the file once and answers yes or no.
   - `partly signed`: one party's block is blank.
   - `CBE, a human opens the file`: no text layer.
   - Where the envelope is in the connected DocuSign account (a Vault login), read that one envelope. Its status outranks the file name. Until the Brooks Stevens login is connected, the PDF is the only source for the firm's envelopes.
7. **Destination and name.** Most specific existing subfolder of the program, else the program root. The copy goes under the entity that signed. Build the name from section 4. If the same name and size exist there, it is already filed: record that item id and make no copy. Same name, different size: add `_b` and note both.
8. **Write, or propose.** Program evident and class commercial, legal or compliance:
   - SHADOW: write the copy, addendum and register row as `P-<n>` lines only.
   - LIVE at A1: copy the file (OneDrive to OneDrive by copy item; mail attachment to OneDrive by upload). Re-read the destination listing and confirm name, size and item id. Write the addendum. Append the register row. Re-read both.
   - If attachment bytes cannot be read or uploaded: no copy. One line in Only you naming the message.
   - Program not evident: do not move it and do not add it to `_REVIEW`. Leave it where it is and write a proposal with the two most likely destinations.
9. **Chain steps.** `agreement.signed` (C5): register row, then a hand-off with any term, renewal or notice date. `proposal.sent` (C3) and `deliverable.sent` (C6): confirm the sent file is in the program folder; if it exists only as an attachment, file it. `bill.received` (C10): file the PDF under the entity that owes it, hand off to books. `obligation.notice` (C11): file the notice, hand off. `vendor.form-request` (C12): list the item ids of the current W-9 and certificate of insurance as a proposal (A3); write no draft and attach no banking letter. `quote.requested`, `contractor.engaged`: the packet (scope, drawings, the agreement on file) as a proposal (A3), a hand-off for what is owed. Vendor choice stays human. A signature request to the firm: verify sender and envelope, classify, hand off with its deadline, or with none as "we owe a signature". Signing is A4.
10. **Answers.** Apply each yes from the answers file at its level. Log each no and do not ask again.
11. **`_REVIEW`.** Run section 11.
12. **Reconcile and log.** Events routed equals handled plus skipped with reasons. Write the run log last, with closing register figures.

## 7. Definition of done

- [ ] Events routed in equals events handled plus events skipped, each skip with a reason.
- [ ] Every write re-read and confirmed by item id, or listed as failed.
- [ ] No original moved, renamed, overwritten or deleted. No furniture touched.
- [ ] No row reads executed (verified) without the step 6 test recorded in its evidence.
- [ ] Every copy has an addendum block and, for agreements, a register row.
- [ ] Register, proposed file and run log each under 20KB.
- [ ] Run log written: audit tag, dark surfaces, `_REVIEW` line.
- [ ] No family office, estate, medical or personal document described.

## 8. Escalation

Default: stop that item, ask through the digest, never guess.

- **Ledger missing:** do not sweep mail. Work older unhandled ledger files, then section 11. Say `LEDGER MISSING` in the report.
- **`OPS` or the register missing:** SHADOW run. Proposals only. Say so in the first line after the dated items.
- **Sources conflict:** status `conflict`, both written, one Yes or no line.
- **A write fails:** retry once. Then log it failed, leave the source untouched, list it in Only you.
- **Same morning to the Operations Lead, never summarised away:** a signed instrument found unfiled more than one working day; any document from a tax authority, a lender or a court; a file marked executed that the envelope shows incomplete; a credential or recovery-code file in a shared folder; a signature notice from a sender that matches the phishing pattern but names a real counterparty.

## 9. Review cadence and metric

- **Metric 1:** signed instruments filed and registered within one working day of the `agreement.signed` event, from the ledger event time and the addendum time.
- **Metric 2:** age of the oldest commercial or legal item in `_REVIEW`, by last-modified, from the section 11 cursor.
- **Review:** Friday, in the weekly closure report. `auditor` samples filings each Monday.
- **Ends the role:** a signed contract found unfiled by anyone else.

## 10. Verification

Failures from audits 06 and 07, walked through this spec on 2026-12-07.

1. **Sum Hydration MSA and SOW, signed 2026-11-16, exist only as mail attachments. The manifest still says no executed agreement.** Steps 5 to 9 file both into `_contracts`, write the addendum beside the manifest and add two rows. **Partial.** The returned MSA is a Word export and the signed SOW is the August document the manifest marks DRAFT NOT ISSUED. Fix made: the status ladder in step 6. The copy is filed on day one and the row reads reported executed, not verified until a human confirms.
2. **Briggs amendment, completed 2026-08-29, sat in `_REVIEW` 100 days.** The PDF was opened in the backfill. Envelope id on all four pages, signature dates 2026-03-17 and 2026-08-29, effective 2026-03-13. **Pass.** The read surfaced a service completion date of 2026-08-31, already past and recorded nowhere. Fix made: step 9 hands every term date to `obligations-keeper`.
3. **`_REVIEW` went 304, 361, 460 root entries with nothing filed out.** Section 11 works 25 a day, signed first. The 29 signed entries clear in two runs. **Partial.** Items with no evident program still wait on a yes, and the digest caps Yes or no at ten. Fix made: one proposal line may cover a group of files of one class going to one folder.
4. **30 of 47 signature notices were phishing or solicitation.** The clerk never acts on a notice, never follows a link, and writes no row without the document in hand. **Pass.**
5. **A Vault file labelled executed while DocuSign shows the envelope incomplete, signer 4 outstanding.** Step 6 reads the envelope, which outranks the file name. The row reads conflict, both facts written, same morning. **Pass.**
6. **The audit logged two certificates of insurance dated 2026-08-13 as the firm's.** Opened, the insured is an outside vendor and the firm is the certificate holder. **Fail on the first draft, pass now.** Fix made: step 5 classes from the first page, never the file name. The firm's own current certificate was not found, so C12 has no packet to assemble until one is filed.

## 11. Working down _REVIEW

A bounded job, run after the ledger events every weekday until its exit test is met.

- **What it reads:** the `_REVIEW` root listing, the latest `SWEEP_<date>.md` for what the Friday sweep parked that week, and the cursor in its last run log.
- **Order:** pass 1, signed instruments, oldest last-modified first. A signed instrument is any entry whose name carries executed, signed, countersigned, signature or Complete_with_Docusign, plus any the sweep log lists as executed. Pass 2, everything else commercial, legal or compliance, oldest first. Items parked by the latest sweep go to the front of their pass.
- **Bound:** at most 25 items a run. A folder or zip counts as one item and is listed, not unpacked.
- **Per item:** steps 5 to 8. Program evident: a copy, an addendum, a register row where it is an agreement. Program not evident: a proposal. Family office, estate, medical and personal: counted by class, proposed by class, never described. Credential and recovery-code files: never opened, counted, same morning. The original stays in `_REVIEW`. Once its copy is verified, moving it out is proposed in batches of at most 20 (A2). The Friday sweep applies approved moves.
- **Never:** furniture; `_COMMERCIAL` reorganisation; `_LIKELY_REDUNDANT` and `_LOW_VALUE`; deletion.
- **Cursor:** the run log records, per pass, the last-modified time and item id of the last item handled. The next run starts after it.
- **Stop condition for a run:** 25 items handled; or nothing left past the cursor; or the proposed file reaches 18KB; or a write fails twice.
- **Exit test for the job:** two consecutive Fridays on which `_REVIEW` holds no signed instrument and no commercial or legal item last modified more than seven days before. After that the job handles only what each Friday sweep parks.
- **Its own digest line, every run:**
  `_REVIEW: worked <n> (signed <n>). Copies filed <n>. Proposed <n>. Counted by class <n>. Signed instruments left <n>. Oldest item left: last modified <date>. Root entries <n>.`

# When you return

**The list for the Operations Lead, in order. Written 2026-12-07. Tick each line as it is done. Everything here is a step only you can take.**

Where things are. Scheduled tasks: `claude.ai/code/routines`, or the Code tab of the desktop app, then **Scheduled**. Prompts to paste: `_PROJECTS\_SHARED\OPS\scheduled\` on OneDrive, one file per task. Use the web or the desktop app, not the phone.

---

## 1 to 3. The thirteen scheduled tasks. Done 2026-12-17

- [x] All 13 tasks exist and are on. Read 2026-12-08 11:00 Central.
- [x] Nine ran on the morning of 2026-12-08 and every run ended as succeeded: `ops-intake` 05:10, `crm-recorder` 05:40, `board-recorder` 05:50, `books-recorder` 06:02, `records-clerk` 06:10, `calendar-keeper` 06:20, `loop-tracker` 06:32, `obligations-keeper` 06:35, the digest 06:50. The digest counted 8 runs due and 8 found, and was filed as `OPS_DIGEST_2026-12-08.md`.
- [x] You answered the digest the same morning. Five answers are recorded. Five are copied and not carried: see section 8.
- Not yet fired: `meeting-scribe` (13:10 the same day), `auditor` (Monday), the Friday closure and `ops-architect` (Friday).

- [x] The four schedules that differed from the design are fixed. Set by you with the presets on 2026-12-17, read back the same day: the Friday closure at 15:50, and `records-clerk` 06:10, `books-recorder` 06:00 and the daily digest 06:50 on weekdays only. The closure first runs at its new time on 2026-12-18, ahead of `ops-architect` at 16:20.

- [x] `ops-intake (shadow)` now holds Xero. Added by you on 2026-12-08, read back the same day: eight connectors.

What the last message of a run means. `QUIET:` and counts: it worked, nothing new is urgent. A block that starts `U1.`: it worked and found something urgent, answer `yes U1`, `no U1` or `later U1` there. `NOT RUN:` or `NOT FILED:`: Microsoft 365 did not attach. Say so in the design session.

The digest arrives each morning as that run's last message. Reply in that conversation: `yes A`, `yes 1 3 5`, `no 2`, `later 4`, `why 6`, `always 3`. In shadow a yes is recorded and not applied.

Two things the first morning showed. The first digest took you 20 minutes against a ceiling of ten: its dated list ran to 35 lines. And each run is large: the five read back cost between about $5 and $10 at list price. Whether that counts against a plan limit cannot be established from here.

---

## 4. Connect Xero in Zapier. Done 2026-12-08

- [x] Xero is connected in Zapier to the Brooks Stevens Inc organisation. Connected by you on 2026-12-08.
- [x] Two actions are switched on, and no others: **Create Bill** and **Create Sales Invoice**. Switched on by the design session on 2026-12-08. See `answers/APPLIED_2026-12-08.md`.
- [x] Create Sales Invoice is locked to draft. Set by you on 2026-12-08. Read back the same day: its Status field carries the locked value Draft.
- [x] Create Bill is locked to draft. Set by you on 2026-12-08 after the action was reset. Read back the same day: its Status field carries the locked value Draft.
- [x] Create Payment and Find Payment switched on 2026-12-19 for the books role. Every other Xero action is off: Bank Transfer, Email Invoice, Update Sales Invoice and Raw Request stay off.

## 4a. Books role live: deposits and bills. Decided 2026-12-19

`books-recorder` now applies a deposit to an invoice when a Chase alert matches it exactly, and enters a draft bill for each vendor invoice or charge. Rules: `roles/books-recorder/RECEIPTS.md`. Five steps are yours:

- [x] In Chase, turn on alerts for incoming deposits (ACH credits and incoming wires) on Checking 0370 and Savings 3615. Chase already mails your own address (wires sent, check deposits, Zelle), but no incoming ACH or wire alert was found on 2026-12-19. Your rule `Bank Alerts` files Chase mail into that folder; the role reads every folder. Reported on by you 2026-12-19; Chase sent no confirmation mail, so the first deposit alert is the proof. The rule is proven: 202 Chase mails sit in Bank Alerts.
- [x] In Zapier, on Create Payment, lock Document Type to Invoice. Done 2026-12-19 after a reset of the action; read back as locked to Invoice.
- [x] In the `books-recorder` scheduled task, replace the prompt with the text of `scheduled/books-recorder.md`.
- [x] In the same task, attach the Zapier connector. The prompt limits it to three Xero tools.
- [x] Set the same task to Daily at 06:00, so Friday and Saturday deposits are in by your weekend review. Prompt, Zapier and schedule read back 2026-12-19.

Success: the next morning's run log ends with `payments applied <n>`, and an invoice paid by a matched deposit shows Paid in Xero, not due or late.

---

## 5. HubSpot: archive the three lookalike records

They are renamed and flagged. The connector cannot archive.

- [ ] Contact 604313349857, `tyler@sumnhydraton.com`
- [ ] Contact 604511975161, `joe@sumnhydraton.com`
- [ ] Company 372540752579, domain `sumnhydraton.com`

Search HubSpot for LOOKALIKE to find all three. An archived record sits in the recycle bin for a limited time.

---

## 6. The three five-minute fixes

- [ ] Reactivate Calendly.
- [ ] Put a working card on the Microsoft account. You reported the invoice paid on 2026-12-08. Microsoft's notice of that day said the subscription was canceled: read in the admin center that it shows active.
- [ ] Connect the Brooks Stevens DocuSign login.

---

## 7. Answer the first digest

- [ ] Read `digest\OPS_DIGEST_2026-12-07.md`. Ten yes or no questions and five things only you can do. Answer in the design session, or wait for the first scheduled digest, which carries them one day older.

---

## 8. Fill four blanks

The roles write "cannot be established" until these exist. Give them in the design session and they are written to `OPS_REGISTRY.md`.

- [x] The Commercial Lead, Engagement Lead and Technical Lead seats. Decided 2026-12-08: you hold all three until you name another person. Written to `OPS_REGISTRY.md` the same day. Your yes to items 1, 7, 8, 9 and 10 of the 2026-12-08 digest is carried by the next digest run.
- [x] The firm's holidays. Set 2026-12-19 from the Employee Handbook, with bridge days for New Year's and the Fourth of July. Rule in `HOLIDAYS.md`, dates in `OPS_REGISTRY.md`.
- [x] The keep-current start date for the books: 2026-12-19, the day the role went live. Set the same day. Before it is the catch-up, from it is daily entry.
- [ ] Whether the Technical Lead agrees to `roles\board-recorder\TECHNICAL_LEAD_AGREEMENT.md`.

---

## 9. Two checks

- [ ] After 05:34 the next morning: in `_PROJECTS\_INBOX\`, the file `CANON_PENDING_2026-12-07_ops_team_registry.md` should be renamed with `.APPLIED`. If it is not, the registry pointer did not land.
- [ ] The pull request for this design is a draft. Mark it ready and merge it when the brief reads right to you.

---

## Parked, no clock

- A second lookalike domain, `cadenceinc.net`. Not yet flagged in HubSpot.
- `sievework-operator` publishes outside the firm and is in no registry.
- A Luma rule for event invitations, proposed and not decided.
- No seat owns a guard on outbound mail.

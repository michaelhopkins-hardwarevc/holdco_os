# When you return

**The list for the Operations Lead, in order. Written 2026-12-07. Tick each line as it is done. Everything here is a step only you can take.**

Where things are. Scheduled tasks: `claude.ai/code/routines`, or the Code tab of the desktop app, then **Scheduled**. Prompts to paste: `_PROJECTS\_SHARED\OPS\scheduled\` on OneDrive, one file per task. Use the web or the desktop app, not the phone.

---

## 1 to 3. The thirteen scheduled tasks. Done 2026-12-08, five fixes left

- [x] All 13 tasks exist and are on. Read 2026-12-08 11:00 Central.
- [x] Nine ran on the morning of 2026-12-08 and every run ended as succeeded: `ops-intake` 05:10, `crm-recorder` 05:40, `board-recorder` 05:50, `books-recorder` 06:02, `records-clerk` 06:10, `calendar-keeper` 06:20, `loop-tracker` 06:32, `obligations-keeper` 06:35, the digest 06:50. The digest counted 8 runs due and 8 found, and was filed as `OPS_DIGEST_2026-12-08.md`.
- [x] You answered the digest the same morning. Five answers are recorded. Five are copied and not carried: see section 8.
- Not yet fired: `meeting-scribe` (13:10 the same day), `auditor` (Monday), the Friday closure and `ops-architect` (Friday).

Four schedules differ from the design. The design session cannot change a task you created in the app, so each is yours: open the task, **Edit**, set the frequency to **Custom**, paste the line, save.

| Done | Task | Is | Paste this |
|---|---|---|---|
| [ ] | `ops-lead Friday closure (shadow)` | Friday 17:50 | `CRON_TZ=America/Chicago 50 15 * * 5` |
| [ ] | `records-clerk (shadow)` | Every day 06:10 | `CRON_TZ=America/Chicago 10 6 * * 1-5` |
| [ ] | `books-recorder (shadow)` | Every day 06:00 | `CRON_TZ=America/Chicago 0 6 * * 1-5` |
| [ ] | `ops-lead daily digest (shadow)` | Every day 06:50 | `CRON_TZ=America/Chicago 50 6 * * 1-5` |

The closure matters most: `ops-architect` reads it at 16:20 on Friday. A weekend run of the other three writes a short log and stops.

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
- [ ] Leave every other Xero action off. Payment, Bank Transfer, Email Invoice, Update Sales Invoice and Raw Request are the ones that pay, send or approve.

Nothing uses the two actions yet. `books-recorder` runs in shadow and writes a packet for you to key. It enters drafts only after a dated line in `OPS_REGISTRY.md` says Zapier Xero is connected, and it never approves, pays or reconciles. Do not attach the Zapier connector to its scheduled task in the shadow week: that connector also carries every HubSpot and OneDrive action switched on in Zapier.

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
- [ ] The firm's holidays for the next twelve months.
- [ ] The keep-current start date for the books. Before it is the catch-up, after it is daily entry.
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

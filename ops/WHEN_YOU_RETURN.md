# When you return

**The list for the Operations Lead, in order. Written 2026-12-07. Tick each line as it is done. Everything here is a step only you can take.**

Where things are. Scheduled tasks: `claude.ai/code/routines`, or the Code tab of the desktop app, then **Scheduled**. Prompts to paste: `_PROJECTS\_SHARED\OPS\scheduled\` on OneDrive, one file per task. Use the web or the desktop app, not the phone.

---

## 1. Switch on the four tasks that exist. About five minutes

They are paused and hold no connectors. For each one: open it, open the menu beside its name, **Edit**, add the connectors in its row and remove any others, **Save changes**, turn the switch on.

| Done | Task | Connectors |
|---|---|---|
| [ ] | `obligations-keeper (shadow)` | Microsoft 365 |
| [ ] | `ops-intake (shadow)` | Microsoft 365, Granola, HubSpot, monday.com, Xero, DocuSign, Calendly, Miro |
| [ ] | `meeting-scribe (shadow)` | Microsoft 365, Granola |
| [ ] | `auditor Monday 09:10` | Microsoft 365, HubSpot, Xero, monday.com, Granola |

- [ ] Test one. On `obligations-keeper (shadow)` click **Run now** and open the run when it ends.

What the last message of a run means. `QUIET:` and counts: it worked, nothing new is urgent. A block that starts `U1.`: it worked and found something urgent, answer `yes U1`, `no U1` or `later U1` there. `NOT RUN:` or `NOT FILED:`: Microsoft 365 did not attach. Say so in the design session.

If **Edit** has nowhere to add a connector: delete the task and make it again by the steps in section 2, with the prompt of the same name.

---

## 2. Create the digest task. About three minutes

Approved 2026-12-07. Not created for you: the design session's permission check refused it. A task made in the app carries your connectors from the start, so this is the cleaner route.

Steps for any new task: **New scheduled task**. Type the name. Set the schedule, US Central. Open the prompt file on OneDrive, copy all of it, paste it as the prompt. Under **Connectors** remove every connector not in the row. Save. Leave it on.

| Done | Name | When, US Central | Prompt file | Connectors |
|---|---|---|---|---|
| [ ] | `ops-lead daily digest (shadow)` | Weekdays 06:50 | `ops-lead.md` | Microsoft 365 |
| [ ] | `ops-lead Friday closure (shadow)` | Friday 15:50 | `ops-lead-closure.md` | Microsoft 365 |

The digest arrives each weekday morning as that run's last message. Reply in that conversation: `yes A`, `yes 1 3 5`, `no 2`, `later 4`, `why 6`, `always 3`. In shadow a yes is recorded and not applied.

---

## 3. Create the other seven. About fifteen minutes

Same steps as section 2. All run in shadow: each reads, then writes only its own files in `_SHARED\OPS\`. The design puts them all on schedule in week one. Do them the same day as section 1, or after `ops-intake` has had one clean run.

| Done | Name | When, US Central | Prompt file | Connectors |
|---|---|---|---|---|
| [ ] | `crm-recorder (shadow)` | Weekdays 05:40 and 18:40 | `crm-recorder.md` | Microsoft 365, HubSpot |
| [ ] | `board-recorder (shadow)` | Weekdays 05:50 and 18:50 | `board-recorder.md` | Microsoft 365, monday.com |
| [ ] | `books-recorder (shadow)` | Weekdays 06:00 | `books-recorder.md` | Microsoft 365, Xero, HubSpot |
| [ ] | `records-clerk (shadow)` | Weekdays 06:10 | `records-clerk.md` | Microsoft 365, DocuSign |
| [ ] | `calendar-keeper (shadow)` | Weekdays 06:20 and 13:20 | `calendar-keeper.md` | Microsoft 365, Calendly, Granola, HubSpot |
| [ ] | `loop-tracker (shadow)` | Weekdays 06:30 | `loop-tracker.md` | Microsoft 365, HubSpot, Xero |
| [ ] | `ops-architect (shadow)` | Friday 16:20 | `ops-architect.md` | Microsoft 365 |

If the schedule box takes one time only, make two tasks for a role with two times, same prompt, and add "am" or "pm" to the name.

Why so few connectors each. A run holds every tool of every connector attached to it. Fewer connectors means fewer ways a hostile message can do harm.

---

## 4. Connect Xero in Zapier

- [ ] In Zapier, connect the Xero app to the Brooks Stevens Inc organisation and enable its draft bill and draft invoice actions.

Until then `books-recorder` writes a packet for you to key. After it, the role enters drafts and you approve them. It never approves, pays or reconciles.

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
- [ ] Put a working card on the Microsoft account.
- [ ] Connect the Brooks Stevens DocuSign login.

---

## 7. Answer the first digest

- [ ] Read `digest\OPS_DIGEST_2026-12-07.md`. Ten yes or no questions and five things only you can do. Answer in the design session, or wait for the first scheduled digest, which carries them one day older.

---

## 8. Fill four blanks

The roles write "cannot be established" until these exist. Give them in the design session and they are written to `OPS_REGISTRY.md`.

- [ ] Who holds the Commercial Lead, Delivery Lead and Technical Lead seats.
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

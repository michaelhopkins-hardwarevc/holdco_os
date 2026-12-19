# Seat: IT provider

**Draft, 2026-12-19. Not in effect.** Vacant today. The work falls to the Operations Lead by default, which `ROLES.md` says should not happen. This page says what the seat takes on. It takes effect when the Operations Lead names a holder and the registry seat line is changed on that word.

## Why the seat exists

No agent may change a password, a card, a DNS record, a mail rule or an account. After the November mailbox compromise (`COMPROMISE_WINDOW`, 2026-11-15 to 2026-11-24 by default) cards and logins were reset and nothing listed what had to be reconnected. Calendly stayed off, the Microsoft 365 card kept declining, and a DNS change notice sat unread (`CHAINS_B.md` C17). Security notices are routed today to a seat with no one in it.

## What the seat decides and does

- **Security response:** reads every sign-in, security health and compromise notice the team routes, and acts. Keeps one incident record per event: what, when, who was told, what was reset.
- **Accounts:** creates, changes and removes staff accounts; resets passwords; sets up two-step sign-in; sets up devices.
- **Microsoft 365 administration:** licences, billing card, mailbox rules, admin roles, sign-in policy, the connector consents the team relies on.
- **Domains and DNS:** registrar, renewals, DNS records, mail authentication.
- **Reconnects:** works the reconnect checklist `obligations-keeper` opens after a reset, line by line, until each service is confirmed.
- **Runbook:** writes every change into one IT runbook, so the next reset does not start from memory. None exists today.
- **Moves the end of `COMPROMISE_WINDOW`** on evidence, with the Operations Lead.

## What reaches the seat from the team

| From | What | When |
|---|---|---|
| `ops-intake` | Security and sign-in notices, top weight, through `ops-lead` | Each sweep, weekdays 05:10, 12:10, 17:10 |
| `obligations-keeper` | Reconnect checklist; renewals for domains, hosting and software; failed card payments | As they fall due |
| `records-clerk` | Where incident evidence and the runbook are filed | When evidence arrives |
| `ops-lead` | IT items in the digest, every day until each is closed | Weekdays 06:50 |

Volume seen: 6 sent mails and about 45 Teams messages of account, password and device work in 21 days, all by the Operations Lead (`jobs/05_admin_obligations.md` J-ADM-20). 2 security notices on 2026-11-21. 1 incident, evidence unfiled.

## Open on day one

From `OPS_REGISTRY.md` section 5 and `WHEN_YOU_RETURN.md` section 6:

1. Confirm the Microsoft 365 subscription shows active and the card on it works. The invoice was reported paid 2026-12-08; Microsoft's notice that day said canceled.
2. Reactivate Calendly. Deactivated since 2026-11-23.
3. Connect the Brooks Stevens DocuSign login. Only Vault's is connected.
4. Re-authorise Zapier OneDrive.
5. Confirm or move the end of `COMPROMISE_WINDOW`.
6. Teams channels and transcripts refuse the connector (403). Decide whether to grant them.
7. Start the runbook and the incident record for November.
8. **Spoofed mail as the firm's own address.** On 2026-10-02 and 10-06 two "Remittance Receipt" emails arrived from "Printer" and "E-Remittance" <michael.hopkins@brooksstevens.com>, with buttons that send the reader through login.microsoft.com to outside apps `ebe678e2-e1c9-4e86-8ebf-eb4035d1b2c5` and `c26c0812-c69a-4de3-94d3-6c4064ce5299`. The pattern fits Microsoft 365 Direct Send abuse. Work these four, in order:
   a. In Microsoft Entra, Enterprise applications: look for either app id; revoke any consent. Review sign-ins for 2026-10-02 to 10-07, and set them beside the November compromise.
   b. In Exchange Online, turn on the setting that rejects Direct Send, so outsiders cannot send as @brooksstevens.com through the tenant.
   c. Set SPF for brooksstevens.com to end in `-all` and publish DMARC at quarantine or reject, after listing every service that sends as the domain.
   d. Read the `Authentication-Results` header of both emails (Outlook, View message source) and record the result in the incident record.
   Detail: `proposed/BOOKS_AUDIT_2026-12-19.md` section E.

## What the seat never hands to an agent

Every change above. Agents route, list and remind. They never reset, reconnect, grant or change a record in an admin console.

## Access the holder needs

- Microsoft 365: a named admin account for the holder, not a shared login, with two-step sign-in.
- The domain registrar and DNS host.
- Billing access for Microsoft and the software the firm pays for, or a contact who has it.
- OneDrive: read `_SHARED\OPS\`, write the runbook and the incident record where `records-clerk` files them.

## Who can hold it

1. **A managed IT provider on a monthly retainer.** Best fit: response time on security does not depend on one person's week.
2. **A named staff member, with an outside provider as backup** for incidents.
3. **The Operations Lead**, as today. Not recommended: the work competes with every other seat.

## What changes on handover

1. A dated line in `OPS_REGISTRY.md` section 8 and the seat line in section 2 change to the holder's title.
2. `ops-lead` gives IT items their own lines in the digest, or the holder is sent them directly. Which one: the Operations Lead decides at handover.
3. Nothing else. Every role names the seat by title.

## First thirty days

1. Week 1: admin access set up under a named account. The eight open items above worked, item 8 first, each closed with a line in the runbook.
2. Week 1: the November incident record written from the evidence on file.
3. Week 2: every staff account checked for two-step sign-in and every admin role listed.
4. Weeks 2 to 4: renewals for the next twelve months listed with `obligations-keeper`.
5. Day 30: the runbook covers accounts, the domain, Microsoft 365 and the reconnect list.

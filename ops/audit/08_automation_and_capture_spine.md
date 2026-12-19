# 08. Automation plumbing and the HoldCo OS capture spine

Audit date: 2026-12-07. Read-only. Nothing was created, enabled, disabled, run, published or deleted in any external system. No database was queried and no script or test was run. The only file written is this one.

How to read the numbers. Every count names its source. "STATE doc" means `docs/STATE-2026-10-31.md`, whose figures were read from production on 2026-10-31 by its author and were not re-measured here. "NOT MEASURED" means the source could not be read in this audit. It never means zero.

---

## Part A. Zapier and tool-level automations

### A1. Workflows (zaps)

| Item | Finding | Source |
|---|---|---|
| Next Gen workflows in the account | 0 | `list_workflows`, called twice on 2026-12-07, both returned an empty list |
| Classic Zaps | NOT MEASURED | `list_workflows` states that Classic Zaps are not included. No tool available here lists them |
| Workflow drafts | NOT MEASURED | `list_workflow_drafts` needs a workflow id and there is no workflow to ask about |
| Run history, last run, success or failure | Nothing to report | No workflow exists, so `list_workflow_runs` has no subject |

Conclusion: no trigger-driven automation is visible in Zapier. Zapier is being used only as an action gateway for an agent (the MCP actions in A3).

### A2. One saved Zapier skill, which describes a zap rather than being one

`list_zapier_skills` returned 6 built-in skills and 1 user skill.

- User skill: `pd-calculator-hubspot-contact-note`. It is a written recipe. Trigger: Webhooks by Zapier, Catch Hook, fed by `ZAPIER_WEBHOOK_URL` in `budget-calculator.html`. Steps: HubSpot create or update contact, find contact, create a NOTE engagement, optional notification email. Its activation checklist still shows a placeholder hook path to be replaced. A saved skill does not run by itself.
- Whether a Classic Zap implements it: NOT MEASURED (see A1).
- Indirect evidence that it has never fired: HubSpot contact properties `calc_*` exist (described as written by the PD Budget Calculator, with `calc_last_run` described as set by "the Toolkit workflow"), but a HubSpot contact search for `calc_last_run` set, or `calc_product_name` set, or `lead_source_detail` equal to "PD Budget Calculator" returned total 0 (HubSpot connector, 2026-12-07).

### A3. Enabled MCP actions

Source: `inspect_zapier_actions`, 2026-12-07.

| App | Enabled actions | Connections reported by inspect | Connections reported by `list_zapier_connections` | State |
|---|---|---|---|---|
| HubSpot | 86 | 1, no default set | 1 (title "HubSpot", created 2026-05-05, `is_stale` false, `is_expired` false) | Healthy. A read succeeded today |
| OneDrive | 19 (6 search, 1 raw GET, 12 write) | 1, default "michael.hopkins@brooksstevens.com" | 0 | Broken. See A4 |
| Google Drive | 22 | 0 | 0 | Enabled but unusable. No account is connected |

Total enabled actions: 127 (86 + 19 + 22).

Destructive or unbounded actions are enabled and worth knowing before any agent is given this server: HubSpot "Delete CRM Object" and "Make API Mutating Request"; OneDrive "Delete File or Folder" and "Make API Mutating Request"; Google Drive "Delete File (Permanent)" and "Make API Mutating Request".

Apps that have no Zapier connection at all (`list_zapier_connections`, own and shared, each returned 0): Microsoft Outlook, DocuSign, Xero, monday.com, Calendly, Granola, Google Drive.

### A4. The task limit and the OneDrive failure

- September note: every Zapier OneDrive call returned "account has reached its task limit for the current billing period".
- Today, one read (`OneDrive, Find Folder`) returned a different error: "The default connection set for OneDrive is stale and needs reconnecting", with a reconnect link (`https://mcp.zapier.com/api/v1/connect-auth/OneDriveCLIAPI?accountId=11730287&connectionId=65630971`). So OneDrive through Zapier is still unusable, for a different reason: the connection must be re-authorised by Michael.
- The account is not blocked by a task limit today. Two HubSpot reads through Zapier succeeded on 2026-12-07 (`Get Owner by Email`, run `run_08dc0336`; `Make API GET Request`, run `run_02c1ca51`).
- Plan size, tasks used this period and the reset date: NOT MEASURED. No tool exposes them. `execute_zapier_read_action` states that each run may use tasks, so the September limit can recur. The three reads made for this audit may have consumed tasks.
- Inconsistency to note: inspect lists one OneDrive connection as the default while the connection list returns none. Read together with the stale error, the default points at a dead connection.

### A5. Trigger families Zapier offers (from `search_triggers`, nothing created)

| Wanted event | Zapier trigger that fits | Fit | Zapier connection today |
|---|---|---|---|
| HubSpot deal stage change | `updated_deal_stage` (deal enters a specified stage, one stage per trigger). `deal_property_change_resthook` on `dealstage` covers any stage change in one trigger | Good | Yes, healthy |
| New HubSpot deal, engagement, form submission, contact, company | `new_deal_resthook_v2`, `engagement`, `form_submission_resthook_v3`, `contactList`, `created_or_updated_crm_contact`, `created_or_updated_crm_company` | Good | Yes |
| New Outlook email matching a search | `new_email_search` (New Email Matching Search). Also `new_email_personal`, `new_email_shared`, `new_message_in_folder`, `new_flagged_email`, `new_attachment` | Good for inbound. No trigger is named for sent mail; `new_message_in_folder` pointed at Sent Items is the candidate and is untested | No |
| Calendar event ended | None. Available: `new_calendar_event`, `updated_calendar_event`, `cancelled_calendar_event`, `calendar_event_start` (fires a set time before start) | Gap. "Ended" has to be approximated by a schedule or by the meeting note arriving | No |
| DocuSign envelope completed | `envelope_completed`. Also `new_envelope` (status updated), `envelope_sent`, `envelope_declined`, `envelope_voided`, `recipient_completed`, `docusign_connect_event` | Good | No |
| Xero invoice paid | No trigger of that name. Nearest: `payment` (New Payment), `reconciled_payment` (first reconciliation), `updated_invoice_v2` (Updated Sales Invoice), `overdue_sales_invoice` | Workable through New Payment | No |
| monday item changed | `column_value_changed_in_board`, `specific_column_value_changed_in_board`, `item_created_in_board`, `item_moved_to_group`, `update_created_in_board`, plus subitem versions | Works, but every one is scoped to one selected board. The account has 33 workspaces (A6), so coverage means one trigger per board | No |
| Calendly invitee created | `invitee_created` (created or rescheduled). Also `invitee_canceled`, `invitee_no_show_created`, `routing_form_submission`, `meeting_recap_created` (paid Calendly plan) | Good | No |
| Granola note ready (checked as an extra) | `new_meeting` (note added to a folder), `new_meeting_note_shared`, `new_note_created` (API key) | Good | No |
| OneDrive file arrives (checked as an extra) | `new_file`, `new_folder`, `new_or_updated_file` (selected folder, personal drive) | Partial. Wording says personal drive; SharePoint project libraries NOT MEASURED | Stale |

Two facts decide whether these are usable. First, only HubSpot is connected, so six of the seven wanted families need an account connected to Zapier first. Second, a trigger needs somewhere to deliver. HoldCo OS has no inbound webhook route (B6), and no workflow exists that delivers anywhere.

### A6. monday.com automations (cheap check only)

- Workspaces: 33 (`list_workspaces`, one page, limit 50).
- Automations: sampled 3 boards out of an unmeasured total. Boards 18412772819, 18416874184 and 18413735998 (ids from `scripts/wis-master-sync.mjs:29`, `:36`, `:30`; these are the LeMans, MicroLumix and Masen CAD boards per that script). Each returned 0 workflows and 0 older-style automations.
- All other boards: NOT MEASURED. Board count: NOT MEASURED.

### A7. HubSpot workflows (cheap check only)

- One read of HubSpot's automation flows list through the Zapier HubSpot connection returned 1 workflow: "Send a follow-up email after form submission", id 4473647859, contact-based, `isEnabled` false, created and last updated 2026-06-29.
- So no HubSpot workflow is running, as far as this connection's permissions can see. Workflows outside its scope: NOT MEASURED.
- The contact property `calc_last_run` says it is "set by the Toolkit workflow". No workflow of that name was returned.

### A8. Part A in one paragraph

Working: the HubSpot connection in Zapier, with 86 actions an agent can call. Broken: OneDrive (stale connection, needs re-authorisation) and Google Drive (never connected). Absent: any running workflow in Zapier (Next Gen), any running HubSpot workflow, any automation on the three sampled monday boards, and any Zapier connection for Outlook, DocuSign, Xero, monday, Calendly or Granola. There is no event-driven plumbing in the tools today. The only scheduled, unattended data movement found anywhere is the HoldCo OS nightly capture job (Part B).

---

## Part B. The HoldCo OS repository

Repository state read: `main` at `166718f` (merge of PR 19, 2026-12-05). Working tree clean apart from the untracked `ops/` folder.

### B1. What the capture spine ingests today

**Sources (five fetchers behind one interface).** Interface `CaptureSource` at `src/lib/integrations/capture.ts:29`. Assembly at `src/lib/capture-sync.ts:101`.

| Source | File | What it reads | Limits in the code |
|---|---|---|---|
| Microsoft sent mail | `src/lib/integrations/graph-mail.ts:52` | Sent Items only, fields subject, sentDateTime, toRecipients (`:60`). Event type `email_sent`, hard | `$top` 100, no paging (`:61`). Received mail is not read. No body |
| Microsoft calendar | `src/lib/integrations/graph-calendar.ts:34`, `src/lib/integrations/outlook.ts:126` | calendarView: subject, start, end, isAllDay, showAs, attendee count, iCalUId. Event type `calendar_meeting`, hard | `$top` 100, no paging (`outlook.ts:131`). All-day, free, out-of-office and working-elsewhere events are dropped (`graph-calendar.ts:15-16`). Attendee identities are discarded; only a count is kept (`outlook.ts:153`) |
| HubSpot | `src/lib/integrations/hubspot.ts:52` | Notes, calls and meetings (`:13-17`), with `hs_timestamp`, owner id (`:92`) and the first associated deal id (`:109-139`). Event types `hubspot_note`, `hubspot_call`, `hubspot_meeting`, hard | 100 per kind, no paging (`:93`). Emails excluded for lack of scope (`:9-12`). No subject, no body, no contact, no company, no deal stage, no tasks |
| monday | `src/lib/integrations/monday.ts:90` | Board activity logs across the account, filtered to our people's user ids (`:104-108`). `update_column_value` becomes `monday_status` (hard), everything else `monday_update` (soft) (`:36-38`, `:116-118`) | 50 boards a page, 8 pages, so at most 400 most recently used boards (`:53-54`). No item name, no column, no value in the normalised event. `activity_logs` is called without a limit argument (`:66`); monday's default page size applies, NOT MEASURED here |
| Miro | `src/lib/integrations/miro.ts:214` | Which board, which person, which minute. Event type `miro_edit`; a minute in which something was created is hard, otherwise soft (`:123`, mapping at `:139-156`) | 30 boards a sync, 150 second budget (`:25`, `:32`). No board content is ever stored |

Not ingested: received mail, Teams, Granola, DocuSign, Calendly, OneDrive or SharePoint files (the resolver accepts a `sharepointFolder` hint at `src/lib/crosswalk-map.ts:115` but no source produces one), Xero, bank feed, HubSpot emails, tasks, deals, stage changes and form submissions. Google is an enum value (`src/db/schema/_shared.ts:104`) with no source behind it.

**Fields stored per event.** Table `activity_event`, `src/db/schema/activity.ts:31-84`:

- Identity and scope: `id`, `organization_id`, `entity_id` (`:34-40`).
- Who: `person_id`, the resolved internal resource, nullable (`:42`).
- What and when: `source_system`, `source_event_id`, `event_type`, `occurred_at`, `ended_at`, `hardness` (`:43-50`).
- Evidence: `raw_payload` jsonb, `subject`, `counterparty` (an external email domain or a name, `:51-54`), `source_ref` (one token such as `monday_board:123`, `hubspot_deal:456`, `miro_board:x`, `email_domain:acme.com`, `:59`).
- Consumption: `signal_id`, the drafted time block the event was folded into (`:62`).
- Resolution: `resolved_project_id`, `resolved_client_id`, `resolved_indirect_code_id`, `resolution_confidence`, `matched_by` (`:64-73`).
- Audit columns: `created_at`, `updated_at`, `created_by`, `updated_by`, `deleted_at` (`src/db/schema/_shared.ts:129`).
- Idempotency: unique on entity, source system, source event id (`activity.ts:78-82`); upsert at `src/lib/capture-db.ts:240-288`.

What `raw_payload` actually holds: for sent mail, the Graph message as selected, which includes full recipient addresses (`graph-mail.ts:44`); for calendar, the normalised event without attendee identities; for HubSpot, the record with timestamp, owner and deal id; for monday, log id, time, user and board; for Miro, board id, board name, minute and two counts.

**How often.** One Vercel cron, `vercel.json:3-6`: path `/api/capture/sync`, schedule `0 6 * * *` (06:00 UTC daily, midnight US Central in winter). The route is `src/app/api/capture/sync/route.ts:13`, allowed 300 seconds (`:11`). It loops every live entity in sequence (`src/lib/capture-service.ts:135`). Each run looks back 7 days (`capture-service.ts:41`), Miro 2 days (`:47`), then drafts time blocks over the same window (`:118-122`). On demand: "Sync now" for managers (`src/lib/actions/capture.ts:14`) and a per-user "Refresh from Outlook" (`src/lib/actions/connections.ts:24`).

**For whom.** The code sets no cap on mailboxes: one mail fetcher and one calendar fetcher per `source_connection` row with provider `outlook` and status `connected` (`capture-service.ts:80-96`, `capture-sync.ts:138-158`). The table allows one such row per entity, user and provider (`src/db/schema/signals.ts:51-57`). The limit is practical: a mailbox can only be connected by a person with an app login, by their own delegated consent (`src/app/api/connections/outlook/start/route.ts:8`), and the STATE doc reports 1 of 5 resources has a login. Mailboxes connected in production today: NOT MEASURED. monday and Miro are read with one account-level token each and filtered to people matched in `crosswalk_person` (`capture-service.ts:63-77`). HubSpot is read with one service key and is not filtered by person.

**Volume, as last measured.** 837 events, 734 Microsoft and 103 HubSpot, 2026-08-07 to 2026-10-30 (STATE doc). monday events at that date: none listed in that row. Miro capture merged 2026-12-05; Miro event count: NOT MEASURED. Events since 2026-10-30 and whether the cron has run since: NOT MEASURED.

### B2. How an event is resolved to a project or client

Order of resolution, all in `captureActivities`, `src/lib/capture-db.ts:86`:

1. **Person**, independently of the charge: exact match of source system and source user id in `crosswalk_person` (`src/lib/crosswalk-map.ts:82-92`). Connected mailboxes are added as fallback identities (`capture-db.ts:28`, `:103-106`).
2. **Explicit rule, wins over everything**: `source_ref_rule` looked up by the event's `source_ref` (`capture-db.ts:154-163`, `:185-204`). Table at `src/db/schema/crosswalks.ts:19-36`, one rule per entity and ref (`:35`). Three kinds (`:7-11`):
   - `project`: charge to that project, confidence high, `matched_by` `rule_project`.
   - `indirect`: charge to an indirect code (business development, admin and so on), never billable, `matched_by` `rule_indirect`.
   - `ignore`: no charge, `matched_by` `ignored`, and the event is never drafted (`src/lib/draft-db.ts:65-71`). The row and its subject are still stored.
3. **Structural crosswalk** (`crosswalk-map.ts:96-137`): monday board id, HubSpot deal id or Miro board id in `crosswalk_project` gives a project at high confidence; an exact SharePoint folder is high and a sub-folder is medium.
4. **Client only** (`crosswalk-map.ts:141-173`): email domain in `crosswalk_party` gives a client at medium; a name variant gives a client at low.
5. **Subject match** for titled events with a known person: subject against project codes and names and the person's learned `signal_rule` rows (`capture-db.ts:209-221`).
6. **Single-project client**: a client with exactly one active project charges to it at medium (`capture-db.ts:225-232`).
7. Otherwise unresolved, `matched_by` `none`, confidence null.

`source_ref` is built by `sourceRefOf` (`src/lib/source-ref.ts:27-40`), strongest hint first: monday board, HubSpot deal, Miro board, SharePoint folder, email domain. A calendar meeting carries no hint, so it has no `source_ref` and can only resolve by subject.

**The learning loop** (`src/lib/learn-db.ts`). A person's answer, given at confirm time (`src/lib/signals-db.ts:223`) or in the Queue (`src/lib/actions/crosswalks.ts:54`, manager roles at `:22`), writes the `source_ref_rule` (`learn-db.ts:125`), adds a structural crosswalk row when the slot is free and never overwrites an existing mapping (`:48`, `:100-103`), re-resolves every still-unplaced event carrying that ref (`:173`), and writes one `audit_log` row with action `learn` (`:254-264`). Miro boards are excluded from learning on a single confirmation (`source-ref.ts:59-61`).

**The human queue.** `/queue` lists distinct unplaced refs with counts (`src/lib/queries.ts:602`) and open drafted blocks with no charge, capped at 200 (`queries.ts:644`, `:668`). It answers one question only: which project or indirect code gets this time.

**Measured resolution rate.** 71 of 837 events resolved to a project, 8 percent (STATE doc, 2026-10-31). 21 learned `source_ref_rule` rows, 19 indirect and 2 project (STATE doc). Share of events placed by an indirect or ignore rule: NOT MEASURED. Rate after the December Xero project sync and Miro capture: NOT MEASURED. The STATE doc's reading of the low rate is that capture sees the real founder day (a law firm, a university, ADP, personal mail, prospects), not that the resolver is defective.

One thing read in the code and not tested: the upsert's conflict branch does not set `resolved_indirect_code_id` (`capture-db.ts:271-287`; the insert branch does at `:259`). A re-synced row can therefore keep a stale indirect code after its rule is deleted.

### B3. Outbound write paths, complete list

Every non-GET call to a third-party API in `src/` and `scripts/` was enumerated by search. Three write a business record. All three go to Xero.

| # | Target | File and function | What it writes | Guards |
|---|---|---|---|---|
| 1 | Xero invoices | `src/lib/integrations/xero.ts:96` `createDraftInvoice`, called only by `src/lib/xero-export-db.ts:34` `exportInvoiceToXero` (`:128`) | One accounts-receivable invoice, status hard-coded `DRAFT` (`xero.ts:24`, `:37`), with the project tracking option on each line (`:46-48`) and project number and name in `Reference` | Manager, admin or owner only (`src/lib/actions/invoices.ts:155` `pushInvoiceToXero`, role check `:37-40`, `:158`). Refuses a second push of the same invoice (`xero-export-db.ts:47-49`). Refuses a void invoice (`:50-51`) and an invoice with no lines (`:66`). Reconciliation: built total must equal stored subtotal or it aborts (`:123-126`). Records the Xero id and writes `audit_log` action `xero_export` (`:132-151`). Also reachable from `scripts/xero-push-invoice.ts:313`, dry run unless `--apply` (`:304`) |
| 2 | Xero tracking options, create | `scripts/xero-create-tracking-options.ts:199-206`, `main` | Adds missing options to the `Project` tracking category | Command line only. Dry run unless `--apply` (`:189`). No audit_log entry |
| 3 | Xero tracking options, rename | `scripts/xero-rename-tracking-options.ts:284-287`, `main` | Renames options by id, then re-points `crosswalk_project.xero_tracking_option` (`:308-321`) | Command line only. Dry run unless `--apply` (`:270`). No audit_log entry |

Other outbound traffic, none of which changes a business record elsewhere:

- OAuth token exchange and refresh: Microsoft (`src/lib/integrations/outlook.ts:39`), Xero (`src/lib/integrations/xero-oauth.ts:28`).
- Reads sent as POST: HubSpot search and association batch read (`hubspot.ts:72`, `:110`), monday GraphQL query (`monday.ts:68`).
- Supabase Auth invitation email (`src/lib/actions/members.ts:81`) and password reset (`src/app/login/login-form.tsx:65`), sent by Supabase's built-in mailer.
- Supabase Storage uploads of invoice PDFs (`src/lib/invoice-pdf.ts:181`) and bucket creation (`scripts/setup-storage.ts:17`).

Tracking category sync runs inbound only. `listTrackingOptions` (`xero.ts:124`) reads Xero; `applyProjectSync` (`src/lib/project-sync-db.ts:69`) writes local projects, clients, phases and crosswalk rows, behind a preview that is recomputed at apply time and a manager role check (`src/lib/actions/project-sync.ts:13-23`), with an `audit_log` row (`project-sync-db.ts:92`). It is a button and a script (`scripts/xero-sync-projects.ts`, dry run unless `--apply` at `:138`), not a schedule (`docs/DECISIONS.md:88`).

There is no write to HubSpot, monday, Microsoft 365 or Miro anywhere in the code. The tokens are read-only by design (`.env.example:72`, `:80`, `:85`). No email is sent by the app: Resend is not a dependency and no code reads `RESEND_API_KEY`. The stated posture for any future write is in `docs/DECISIONS.md:218-244`: the app may author only what it is master of (time); everything outward is a draft a human approves.

### B4. Adapter interfaces

| Interface | Where | Methods | Implementations | State |
|---|---|---|---|---|
| `AccountingProvider` | `src/lib/integrations/accounting.ts:30` | `createDraftInvoice`, `listTrackingOptions` | `xeroProvider` (`xero.ts:90`) | Live. No QuickBooks implementation; `qbo_connection` table (`src/db/schema/later.ts:23`), `invoice.qbo_id` and four `QBO_*` env keys are placeholders |
| `CaptureSource` | `src/lib/integrations/capture.ts:29` | `fetch(token, start, end)` returning normalised `RawActivity` | Graph mail, Graph calendar, HubSpot, monday, Miro | Live, read-only. Adding a source is one file plus one block in `assembleFetchers` |
| `CalendarProvider` | `src/lib/integrations/calendar.ts:26` | `authUrl`, `exchangeCode`, `refresh`, `getAccount`, `listEvents` | `outlookProvider` (`outlook.ts:78`) | Live. No Google implementation |
| `SpvProvider` | Named in `CLAUDE.md:34` and `HoldCo_OS_Product_Spec.md:119` | None | None | Does not exist in code. Only the `spv_connection` table scaffold (`later.ts:241`) |
| `CapTableProvider` | Named in `CLAUDE.md:34` | None | None | Does not exist in code |
| `PmProvider` | Named in `HoldCo_OS_Spec_Addendum_Intake_Intelligence.md:68` | None | None | Does not exist in code |

Xero OAuth is a plain object, not behind an interface (`xero-oauth.ts:58`). No vendor SDK is installed; every integration uses `fetch` (`package.json:29-45`).

### B5. What the schema models for an ops team, and what it does not

**Already modelled.**

| Need | Table | Reference | Note |
|---|---|---|---|
| Event log | `activity_event` | `src/db/schema/activity.ts:31` | Idempotent, entity-scoped, keeps source ids and evidence, not copies of records |
| Audit trail | `audit_log` | `src/db/schema/core.ts:77-90` | table, record id, action, actor, before, after, time. Written by confirm, learn, Xero export, project sync, timesheet, invoicing, assignments, Miro mapping |
| Proposal awaiting a person | `signal` | `src/db/schema/signals.ts:61-110` | State open, accepted or dismissed, with evidence, confidence and learn hints. It can only express proposed hours against a project or indirect code |
| Routing rules a human taught | `source_ref_rule`, `crosswalk_person`, `crosswalk_party`, `crosswalk_project`, `signal_rule` | `src/db/schema/crosswalks.ts:19`, `:55`, `:85`, `:117`; `signals.ts:115` | Source to project, client, indirect code or ignore. External ids for monday board, HubSpot deal, HubSpot company, Miro board, SharePoint folder, Xero tracking option |
| Connections and tokens | `source_connection` | `signals.ts:30-58` | Encrypted tokens, server role only (`src/db/migrations/0004_lock_source_tokens.sql`) |
| Entity boundary | `organization`, `entity`, `membership` | `core.ts:16`, `:38`, `:56` | Every row carries `entity_id`; RLS by membership (`src/db/migrations/0013_activity_event_rls.sql`) |
| Masters | `client`, `contact`, `project`, `phase`, `resource`, `indirect_code` | `src/db/schema/phase1.ts:34`, `:50`, `:68`, `:96`, `:121`, `:159` | `contact` exists (name, email, phone, role, client) but nothing links an event to a contact |
| Plan and actuals | `assignment`, `time_entry`, `expense`, `invoice`, `invoice_line`, `payment` | `src/db/schema/assignments.ts:29`; `phase1.ts:178`, `:229`, `:260`, `:296`, `:321` | Time is the one fact this app owns |
| Scaffolds, no UI and no writers | `sync_map` (local id to external id), `deal`, `deal_activity`, `integration_task`, `commitment`, others | `later.ts:38`, `:85`, `:102`, `:141`, `:177` | Names mislead: `deal` is an acquisition target and `commitment` is an investor's capital commitment. Neither is a sales deal or a promise |

**Not modelled.**

- **A generic proposed write awaiting approval.** Nothing can hold "change field X on record Y in system Z from A to B, evidence E, approved by P, applied at T". `signal` is time only. The Xero draft push is the only outbound approval path and its record is one `audit_log` row plus `invoice.xero_invoice_id`.
- **Entity routing per event.** An event takes the `entity_id` of the sync that fetched it (`capture-db.ts:244`). Nothing classifies an event as Brooks Stevens, Marmik, Vault or personal. One live entity exists (STATE doc). Routing to Xero organisations is listed as blocked and unbuilt (STATE doc, tier two item 6).
- **Sales deals, pipeline stage, next step.** HubSpot is referenced by deal id and company id only.
- **Meetings as records.** A meeting is an event row with a subject and a duration. No attendees, no note, no transcript, no link to Granola. `meeting_note` and `extracted_insight` are specified (`HoldCo_OS_Spec_Addendum_Intake_Intelligence.md:96-97`) and not built.
- **Commitments, tasks, action items, open loops, recurring obligations.** None.
- **Documents and executed agreements.** No file, envelope or contract table. `proposal` is specified (`Addendum:51`) and not built.
- **Event kind and weight.** `event_type` is a source-shaped label (`email_sent`, `hubspot_note`). There is no business kind (signature completed, bill arrived) and no intention versus commitment.
- **The external person.** `counterparty` is a domain or a name string.
- **Consumer bookkeeping.** `signal_id` records one consumer, the time drafter. There is no cursor or per-consumer "processed" mark.
- **A capture run log.** The sync result (sources run, counts, errors) is returned as JSON to the caller (`route.ts:19-21`) and stored nowhere.
- **A non-human actor.** `created_by` is a user id or null. There is no service identity for an agent.

### B6. Deployment facts relevant to triggers

- **Scheduled jobs:** exactly one, the Vercel cron in `vercel.json`. Daily. No queue, no worker, no second job. The project sync from Xero is manual.
- **Cron authentication:** bearer `CRON_SECRET`; the route denies everything when the variable is unset (`route.ts:14-17`). The path is exempt from session auth (`src/lib/supabase/middleware.ts:8`). History: the cron never ran before 2026-09-06 because middleware redirected it to login (`docs/DECISIONS.md:137-139`).
- **Webhook endpoints:** none. The route handlers are: capture sync, Outlook OAuth start and callback, Xero OAuth start and callback, CSV export, health, three report routes, and the auth callback and signout. The only unauthenticated prefixes are `/login`, `/auth`, `/api/health`, `/api/capture/sync`. The word "webhook" appears in the spec addendum only.
- **A read API for events:** none. `/api/export` serves clients, projects, resources, indirect codes, expenses, invoices, time entries and the weekly time file (`src/app/api/export/route.ts:29-37`), all behind a signed-in session. Events, signals, crosswalks and rules are reachable only through the web pages or a database connection.
- **Failure visibility:** none. Sentry keys exist in `.env.example` and no code reads them; a failed nightly run is silent (STATE doc, tier three item 8).
- **Vercel plan, cron execution history, production env values, Supabase backup posture:** NOT MEASURED.
- **Env keys in `.env.example` (names only):** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_APP_URL`, `RESEND_API_KEY`, `EMAIL_FROM`, `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN`, `MICROSOFT_CLIENT_ID`, `MICROSOFT_CLIENT_SECRET`, `MICROSOFT_TENANT`, `TOKEN_ENCRYPTION_KEY`, `MONDAY_API_TOKEN`, `HUBSPOT_SERVICE_KEY`, `MIRO_API_TOKEN`, `CRON_SECRET`, `XERO_CLIENT_ID`, `XERO_CLIENT_SECRET`, `XERO_TRACKING_CATEGORY`, `QBO_CLIENT_ID`, `QBO_CLIENT_SECRET`, `QBO_ENVIRONMENT`, `QBO_REDIRECT_URI`. 27 keys. Read by no code: the two Resend keys, the four Sentry keys and the four QBO keys.
- **Stale statements in the repo:** `README.md:12-13` still says no features are built. `.env.example:72-74` says capture will not pull until scheduled sync is built; it has been built. `docs/STATE-2026-10-31.md:10` cites `docs/SCOPE-2026-10-30-morning-read.md`, which is not in the repository.

### B7. Judgement (opinion, clearly labelled as such)

**Could the capture spine be the shared event feed, one enumeration with many consumers?** In shape, yes. In reach, not yet. Do not build a second structured event store; do not point the ops agents at this one this month either.

What it already gets right, and what the ops team should copy rather than reinvent:

- One idempotent, entity-scoped log keyed by source id, storing references and evidence instead of copies.
- A rule table where a human answers once per source (project, indirect, ignore) and the answer re-files history. This is `ROUTING_RULES.md` already working in production with 21 rules (STATE doc).
- A proposal object with evidence, confidence and an accept or dismiss state.
- A proven outbound pattern: role check, idempotency by external id, reconciliation before sending, draft only, audit row after.
- A written privacy contract (subjects and timestamps, never bodies or board content).

Why it cannot serve the recorders as it stands:

1. **It was built to answer "whose hours go to which project", and it captures only what answers that.** Sent mail but not received. Subjects but not people. HubSpot activity with no subject, contact, company or stage. Meetings with no attendees or notes. No DocuSign, Calendly, Granola, Teams, bank or files. A CRM, books or records recorder would find almost none of its events here.
2. **One mailbox.** Capture is per consenting user, and one person has a login.
3. **Silent truncation.** 100 sent messages, 100 calendar events and 100 HubSpot records per kind per run, with no paging and no warning when the cap is hit.
4. **No way for an agent to read it.** No API route, no service identity. Row-level security admits signed-in members only.
5. **Single consumer.** The only "consumed" mark is the time drafter's.
6. **Daily and unmonitored.** No webhook receiver, no run log, no alert.
7. **A conflict with the ops rule on personal items.** Personal mail subjects are stored. The `ignore` rule stops drafting; it does not stop storage. `OPS_OS.md` says personal events are counted and never described.

What would have to be added for the table to become the feed, smallest first:

1. A `capture_run` row per sync (start, end, per-source counts, errors) and error reporting. Without it nobody can tell a quiet day from a dead job.
2. Paging in the three capped fetchers, with a warning when a cap is reached (the Miro source already does this through `onWarning`).
3. A read route for events since a cursor, bearer-secret protected like the cron route, plus a per-consumer cursor table.
4. Wider capture as new `CaptureSource` files: received-mail headers, calendar attendees, HubSpot deals with stage and associations, then DocuSign, Calendly and Granola. Each widens the privacy contract and needs the operator's explicit yes.
5. Columns or a side table for business kind, weight, counterparty person and per-event entity.
6. A generic `proposed_write` table (target system, record id, field, before, after, evidence event ids, authority level, status, approver, applied time) and the `/today` screen to answer it. This is the ops approval queue in structured form and it generalises `signal`.
7. Webhook receiver routes with signature checks, if event triggers are wanted. The public-prefix list must be extended for each.
8. Logins for the other four people so their mailboxes can be connected.

Each of items 3 to 7 is a milestone under `CLAUDE.md` (one milestone, one branch, tests first, operator approval for scope and for any new dependency). None is the app's current milestone, which is the morning read. They are proposals for the operator, not work to start.

What should stay outside the app as agent prompts:

- Interpretation: reading a meeting note, a thread or a document and deciding what happened, what kind of event it is and whether it is an intention or a commitment.
- The recorders' compare-and-propose logic for HubSpot, monday, OneDrive, calendar, open loops and obligations, at least through the shadow and add stages. The write ladder is still being measured and prompts change in minutes where a migration takes a milestone. The app holds read-only tokens for these systems on purpose.
- Narrative and judgement files: `STATE.md`, decisions, the digest wording, the "only you" list.
- Anything the app's non-goals exclude: ledger entries, payroll, cap table.

What should stay inside the app and not be duplicated by an agent: hours and their approval, the Xero draft invoice push, the project list sync from Xero, and the source-to-project rules.

Recommended interim, which matches `OPS_OS.md` section 9: `ops-intake` writes the ledger files from its own sweep using the connectors agents already hold. The app keeps capturing for time. Treat the app's learned rules and crosswalks as the seed for `ROUTING_RULES.md`; today that means a person exporting them from `/crosswalks` by hand, because no export route covers them. Revisit convergence when items 1 to 3 above exist and intake has ten clean days, so the two enumerations can be compared on the same week before one is retired.

On Zapier specifically: agents in this workspace already hold direct connectors for HubSpot, Microsoft 365, DocuSign, Xero, monday, Calendly, Granola and Miro. Zapier's actions duplicate those. Its only distinct value is push triggers, and using them needs six account connections, a destination to deliver to, and an answer on task limits. Until those exist, scheduled sweeps are the only trigger that works, and the September task-limit failure is a reason not to put a system-of-record write path through Zapier.

---

## What could not be read and why

| Item | Why |
|---|---|
| Classic Zaps (the standard kind built in the Zapier editor) | `list_workflows` covers Next Gen workflows only. No available tool lists Classic Zaps |
| Zapier plan, tasks used, task limit, reset date | No tool exposes account usage. Inferred only that reads succeed today |
| Zapier workflow drafts | The tool requires a workflow id; none exists |
| Whether OneDrive would hit the task limit once reconnected | The stale connection fails before any task accounting is reached |
| monday automations beyond 3 sampled boards; total board count | `list_automations` works one board at a time; a full pass over 33 workspaces was outside "only if cheap" |
| HubSpot workflows outside the Zapier connection's scope; HubSpot sequences | Only the automation flows list was read, once |
| Live production data: current event counts, events since 2026-10-30, Miro events, connected mailboxes, current resolution rate, rule counts today | No database access was used, by instruction. Figures are from the STATE doc of 2026-10-31 |
| Whether the nightly cron is running now, its run history and failures | Vercel is not readable from this session and the app stores no run log |
| Vercel plan and cron limits, production environment variable values, Supabase backup posture | Not in the repository |
| Test and build status today | Tests, typecheck and build were not run. 45 test files exist under `src/` (file count); the STATE doc reported 261 tests in 39 files on 2026-10-31 |
| `docs/SCOPE-2026-10-30-morning-read.md` | Cited by the STATE doc, absent from the repository |
| monday `activity_logs` default page size | An API default, not visible in the code |
| Xero itself (draft invoices present, tracking options live) | Not queried. The Xero facts above are from `docs/DECISIONS.md` and the STATE doc |

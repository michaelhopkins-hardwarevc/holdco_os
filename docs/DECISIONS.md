# Engineering decisions

Short notes on non-obvious choices. Newest first.

## 2026-12-03: The database enforces the money rule (migration 0022)

Operator approval, December 3, 2026: column grants plus owner-only money views
("A plus C"). This closes the gap the entry below left open.

- **Why the app rule was not enough.** Every login is the same Postgres role
  (`authenticated`), and migration 0001 granted it SELECT on whole tables. Row
  policies filter rows, not columns. A member with their own session token and
  the public API key could read `resource.bill_rate` from the Supabase REST API.
  The browser never does this (it uses Supabase for sign-in and file storage
  only), but nothing stopped it.
- **Shared tables: column grants.** On `resource`, `time_entry`, `assignment`,
  `project` and `phase` the login role keeps SELECT on every column except the
  rates and dollar amounts. Selecting one of those, or `select *`, is refused
  for every login, owners included.
- **Money is read through five views.** `resource_money`, `time_entry_money`,
  `assignment_money`, `project_money`, `phase_money`. Each returns a row only
  where the caller is owner or admin of the row's entity
  (`app_money_entity_ids()`). Loaders left-join the view on `id`, so a
  non-admin gets the row with null money and the page still loads. The views
  are read-only for logins and closed to visitors who are not signed in.
- **One loader, two connections.** The views also return every row to a caller
  who could read the column directly, which is the server's own connection.
  Without that, a loader shared by a page and a server job would silently
  return blanks on the server side.
- **Money-only tables: role-aware row policy.** `invoice`, `invoice_line`,
  `payment`, `expense` and `rate_override` are readable by owners and admins of
  the entity only. A staff member cannot read an expense row, their own
  included. The app already answers 404 on those pages for them.
- **The rule is per entity.** Admin in one entity and staff in another sees
  money for the first only.
- **New columns are closed by default.** A column added to one of the five
  shared tables is not readable by a login until a migration grants it.
  `db/money-privacy.test.ts` fails with the table and column name when a grant
  is missing, and when the database's role list drifts from `MONEY_ROLE_NAMES`.
- **Rule for new reads.** Never select a rate or dollar column of those five
  tables from the base table in a read. Join the money view
  (`db/schema/money.ts`; the column sets at the top of `lib/queries.ts` show
  the pattern). Writes run on the server's connection and are unaffected.
- **Dollar sums are 0, not an error, for a non-admin.** `projectProfitability`,
  `firmDashboard`, `openWipByClient` and `computeWip` still run for any member:
  hours are real, dollar sums are 0, contract values and dollar budgets are
  null. Pages hide those figures already.
- **Dashboard burn is in hours for non-admins.** Percent of fee is made of
  dollars, so a manager or staff dashboard can no longer compute it. Their burn
  panel and "needs attention" list now show percent of budgeted hours
  (`projectBurn` in `lib/dashboard-view.ts`). Owners and admins still see
  percent of fee. On the Projects list, a project with no hour budget shows a
  dash for a non-admin instead of a fee percentage.
- **"Security definer view" warnings are expected.** Supabase's advisor will
  flag the five views. They are meant to read with their owner's rights: the
  login role cannot read the columns itself, so the view's WHERE clause is the
  only door. They are `security_barrier` views.
- **Not verified from here: production grants.** Supabase can also grant new
  tables to the logged-out role (`anon`) by default. The migration revokes
  from `anon` as well as `authenticated`. Check
  `information_schema.role_table_grants` for the five tables before and after
  applying it.
- **Ship the code and the migration together.** The old loaders are refused
  once the grants are revoked, and the new loaders need the views. Apply the
  migration as the new build goes live, at a quiet hour. Pages that read the
  five shared tables fail during any gap between the two.
- **Not changed.** INSERT, UPDATE and DELETE privileges. Row-level security
  already blocks them for logins (there are no write policies), and all writes
  go through role-checked server actions.

## 2026-12-03: Only owners and admins see rates or dollars

- **One rule, one place.** `lib/access.ts` holds `canSeeMoney(role)`: owner and
  admin, nobody else. Operator instruction, December 3, 2026: "non-admin views,
  no one should see rates or $." Managers are non-admins, so a manager now works
  in hours too. Changing who sees money is a one-line edit to `MONEY_ROLE_NAMES`.
- **What a staff or manager login no longer gets.** Their own bill and cost rate
  on the dashboard; the Bill and Cost columns on Resources; contract value and
  budget amounts on Projects; open WIP on Clients; value columns on
  Assignments; the firm dashboard and profitability report (Reports sends them
  to utilization, which is hours only); Invoices and Expenses (404, and gone
  from the sidebar); every CSV that carries a rate or amount (403).
- **Hidden means not sent.** The timesheet grid is a client component, so its
  rows used to carry `billRate` and `costRate` to every browser. They are now
  left out of the page data unless the viewer may see money. The save action
  drops any rate a non-admin sends (`withoutRates`), and `applyTimesheet` keeps
  the rate already on an entry when a cell carries none, so an admin's per-row
  override survives the person's next save.
- **Managers keep the Billable checkbox.** Billable is not a dollar figure, and
  setting it is a manager job. Only the rate inputs moved behind the money rule.
- **The database was closed the same day.** This change alone left rates and
  amounts readable straight from the database by any entity member. Migration
  0022 closes that. See the entry above.
- **A guard test.** `lib/money-gate.test.ts` scans every screen file: one that
  formats money without asking the gate fails the suite.
- **Project names lead.** `lib/labels.ts` renders a project as
  `Name (P-6025)` on the timesheet: grid rows, signals, charge pickers, daily
  notes. The number alone meant nothing to the people logging time.
- **Dropdowns showed internal ids.** The Base UI `Select` shows the raw value
  unless it is given `items`. The timesheet pickers and the entity switcher now
  pass them. Other admin screens still have this and are not changed here.
- **White-on-white lists.** The app is dark only but never said so to the
  browser, so native `<select>` lists drew white under near-white text.
  `color-scheme: dark` on `:root` fixes every native control at once.

## 2026-12-03: Miro board edits become proposed time

Ryan Hahn manages work on Miro boards. Michael chose (December 3, 2026) that
edits there become Signals on the timesheet to confirm, the same way Outlook
does. He approved three things with it: migration `0021_miro_source`, a new
line on "What is not tracked", and matching Miro people in Crosswalks.

- **Built as one more capture source** (`integrations/miro.ts`) feeding the
  existing capture, draft and signal pipeline. No new tables. Migration 0021
  adds `miro` to the `source_system` enum and `crosswalk_project.miro_board_id`.
- **What is kept:** board id, board name, person, and the minute. Nothing
  written or drawn on a board is stored, not even in `raw_payload`. A test
  fails if item content ever reaches the captured events.
- **One event per person, board and minute.** Pasting 200 items is one moment
  of work, not 200. The minute is also the event's id, so a re-sync refreshes
  the same row. A minute in which something new was made is a hard signal;
  moving or changing things is soft. The evidence line counts minutes
  ("14 minutes of Miro edits"), and Draft turns the first-to-last span into
  proposed hours.
- **Limits that come from Miro, not from us** (checked against the live
  account). Miro keeps only the LAST change to each item, so repeat edits to
  one item collapse, and hours are a coarse estimate that the person corrects
  when confirming. There is no "changed since" filter and no newest-first
  order, so a board edited in the window is read whole. The real project
  boards hold 4,483 and 6,616 items; a full read is about 90 seconds. Full
  edit history is Enterprise-only.
- **So Miro looks back 2 days, not 7,** and the sync routes allow 300 seconds.
  If a board cannot be read in time, the sync says so beside its errors
  (the items missed would be the newest ones, so silence would hide the very
  edits we want).
- **A person confirming a block does NOT bind a Miro board to that project.**
  Every other source learns from one confirmation ("tap once, never asks
  twice"). A Miro board can hold several projects ("sprint planning" has a
  frame per sprint, not per project), and one confirmation would have bound it
  for everyone, for good. A manager maps a board on purpose instead, on
  Crosswalks or in the Queue. Unmapped boards still arrive; the person picks
  the project each time.
- **Crosswalks matches by name.** The Miro panel lists the people and the 50
  most recently edited boards by the names Miro shows, so nobody pastes an id.
  Its "match board" action sets only the Miro board. The older project form
  rewrites every column, which would blank a project's Xero link.
- **Not done:** the timesheet's own intro sentence still lists only mail,
  calendar, Monday and HubSpot (that file is being changed in another open
  PR). The contract page is correct.

## 2026-12-02 — Xero is the master list of projects

Operator decision, December 2: the options on the Xero `Project` tracking
category are the project list. Until now the app kept its own seven projects
under its own numbers and pointed at Xero through a crosswalk.

- **Xero owns the number and the name.** Both are read from the option name
  (`P-6031 LeMans - Plow Platform`). The app owns client, type, status,
  contract value, phases and budgets, and a sync never touches those on an
  existing project.
- **Projects are no longer created in the app.** The New Project form is gone.
  A project is added in Xero and brought in with Sync from Xero
  (`/projects/sync`), which shows every change before it is applied.
- **The link is the Xero option id** (`crosswalk_project.xero_tracking_option_id`,
  migration 0020), so a rename in Xero renames the project here instead of
  orphaning it. First-time linking falls back to the stored option name, then
  to the number.
- **Existing projects are renumbered in place.** P-6055 becomes P-6031 and so
  on. The row keeps its id, so time, phases, assignments and invoices stay
  attached. This settles the two-numbering-schemes problem from October.
- **A new option arrives as an active project with one `General` phase** and
  no hour budget, so it can be planned the same day. The one-time backfill
  (`npm run xero:projects -- --active ...`) is the exception: of the 29
  projects it creates, only the current ones arrive active and the rest arrive
  closed.
- **Closed projects stay out of the pickers.** Timesheet, Assignments and Queue
  list open projects only. Lists, reports and exports still show all of them.
- **The client is a guess from the name.** Text before the first ` - ` is
  matched to a client loosely (case, hyphens) or becomes a new client. A name
  with no client lands under `Unassigned` for a person to move on the project
  page. New projects default to time and materials for the same reason: Xero
  does not say how a job is billed.
- **An option archived in Xero closes the project.** An option that is simply
  gone is reported and left alone, as is an app project Xero never had.
- **Also fixed here:** saving the project edit form used to blank the project
  manager, dates and notes, because the form does not carry them. It now only
  writes the fields it carries. The sync sends people to that form to set the
  client, so the bug had to go first.
- **Not done:** the sync is a button, not a schedule. `xero:crosswalk` and its
  code map are superseded by the sync and left in place.

## 2026-12-01 — Time tracker MVP: plan, actual, one weekly file

Operator scope, December 1: launch a cut-down time tracker this week beside
manual timesheets. Inputs person, date, program, phase, hours, billable. One
weekly CSV out. No approvals, timers, invoicing links or dashboards. The longer
aim is a log of work normalized from hours to value, which other modules read.

- **Most of the inputs already existed.** The timesheet has captured all six
  since §7.3. The missing half was the expectation, so the build is one table
  (`assignment`, migrations 0018 and 0019), not a new tracker.
- **An assignment is person, program phase, week, expected hours.** A phase is
  required, because `time-and-margin` budgets and flags by phase. The scope or
  plan line it came from is free text (`scope_ref`), not a link, until there is
  a scope record to link to.
- **Value is fixed when the plan is written.** `bill_rate` is a snapshot and
  `expected_value` is hours times that rate, for billable and non-billable
  lines alike. A later rate change does not rewrite a past week. Copying a plan
  forward reads the rate fresh.
- **The person validates on the timesheet they already use.** Planned lines
  appear as rows before any time exists, with the plan and the variance beside
  them. "Fill as planned" spreads the expected hours over Monday to Friday on
  screen only. Nothing is logged until the person saves.
- **One file, two row types.** `actual` rows are time entries and `expected`
  rows are assignments, so plan and actual never get summed together by
  accident. Contract in `docs/WEEKLY-TIME-EXPORT.md`.
- **No approval gate.** The export counts time at any status. Approvals,
  invoicing and the dashboards are untouched and simply not required.
- **Staff see hours, managers see dollars.** Same rule the timesheet already
  follows for rates. The weekly file is manager and above for the same reason.
- **Not done here:** indirect time cannot be planned, assignments ignore
  `rate_override`, and no browser test walks the flow.

## 2026-09-06 — Going live: entity consolidation, cron fix, and source rules

Applied against production after Supabase was restored (migrations 0015 to
0017). What the first live sync taught us, and what changed because of it:

- **Two entities, one real.** The 9 Aug master-data sync had written every
  client, project, phase and crosswalk into the seed entity ("Brooks Stevens
  Design Associates", members owner@/manager@/staff@example.com), while the
  live entity ("Brooks Stevens", the real logins, Outlook, Xero, all captured
  activity) had none. `scripts/wis-consolidate-entity.mjs` moved the masters,
  merged the duplicate Ryan Hahn (the seed copy's "login" was
  manager@example.com; detached), retired the seed entity, and audited every
  step. Ten July sample time entries and INV-0001 (a Xero draft built from
  sample time) were removed/voided in the app; the Xero draft is voided by hand.
- **The nightly cron never ran.** The auth middleware redirected
  `/api/capture/sync` to /login before its bearer check. Exempted; the route
  still requires `CRON_SECRET`.
- **`source_ref_rule`: the explicit per-source answer** (project, indirect, or
  ignore), checked before the crosswalks. Crosswalks can say "this board is
  this project" but not "marquette.edu is business development" or "ignore
  gmail.com", and a founder's week is half of that. The queue offers all three
  answers; confirm-time corrections to an indirect code write the same rule;
  /crosswalks lists and forgets rules. Ignored events are never drafted;
  indirect ones draft as indirect blocks (never billable).
- **Single-project clients.** An event that reaches a client but no project
  charges to the client's only active project (medium confidence). With LeMans
  on one project, "16 emails to parts-unltd.com" now lands pre-charged instead
  of asking.
- **First live result:** 150 events captured in the 7-day window, 28 to a client
  by domain, 19 blocks drafted for Michael with real evidence lines. The queue's
  top unplaced sources were parts-unltd.com, marquette.edu, slate.auto,
  gmail.com, basco.com; the rules above are what make each a one-tap answer.

## 2026-09-05 — Re-plan: the app is the time-and-effort ledger between the work and the books

Full review of the record and the code (State of Record 11 Aug, Rev 2, the WIS
design, the cutover runbook) against the operator objective: minimise dual
entry by using the master records (where the work is done and communicated) as
the indicator of value, translated into time and then invoicing. WIS is that
architecture; Phase 1 left a second, manual product alongside it and nobody had
said which one the firm uses. Operator decisions, recorded here:

- **Xero owns the invoice.** The app assembles confirmed billable time into a
  draft and pushes it to Xero. Approval, sending, payments and AR aging happen
  in Xero. The app's PDF, mark-sent, payments and AR screens are removed from
  the UI (code and tables kept; nothing deleted). A successful push sets the
  app invoice to `sent` (handed to the books) and stamps the date.
- **The weekly Signals panel stays the confirm surface** (not a daily card).
- **Confirmed = approved.** Accepting a drafted block writes an `approved`
  time_entry and an audit `confirm`. A week is locked only by `submitted` or
  `invoiced` time; approved time never locks it, and a grid save never deletes
  approved cells. Approvals became the manager's exception review: submitted
  weeks always, confirmed weeks only when a rule fires (under 40h, over 45h,
  gap day, low utilization). Send-back reopens approved time too.
- **The value/delegation model stays out of the app for now.**

Engineering changes that make the loop real (Phase A):

- **Microsoft identities resolve without hand-loaded ids.** Root cause of
  "Outlook pulls nothing": crosswalk_person had Monday/HubSpot ids only, so
  every Graph event had no person and was never drafted. Now the Outlook
  callback writes the Entra id into crosswalk_person, and capture also falls
  back to any connected mailbox (`outlookPersonFallbacks`). Sent mail keeps its
  subject; calendar keeps its real end (`activity_event.ended_at`).
- **Every event carries a `source_ref`** ("monday_board:123",
  "hubspot_deal:456", "sharepoint:/x", "email_domain:acme.com"), the strongest
  hint it had. Draft rolls a block's refs into `signal.learn_hints`.
- **Tap once, never asks twice** (the WIS queue, finally built). `learn-db.ts`
  turns a confirm-time correction or a queue mapping into a crosswalk row and
  re-resolves every unresolved event carrying that ref. Existing mappings are
  never overwritten silently (the row is skipped and stays reviewable on
  /crosswalks). Activity drafts no longer write subject rules (they collapsed
  into one junk rule per person); titled single-source signals still do.
- **Draft guardrails.** Real meeting duration; a 12h/day ceiling with
  proportional scale-down; a plain-language evidence line ("2 emails to
  acme.com · 1 Monday update · "Handlebar drawings v3""); every event linked to
  its block (`activity_event.signal_id`); events already in a confirmed or
  dismissed block are never re-drafted, so re-syncs cannot double count or
  resurrect a skip; unresolved blocks key on their strongest hint so several
  can coexist in a day.
- **Sync covers every entity and looks back 7 days** (idempotent capture plus
  the re-draft guard make a wide window free). The cron reports per-entity
  outcomes; one failure never blocks the others.
- **Screens:** /queue (unmapped sources with one-tap mapping, blocks waiting
  for a charge), /crosswalks (review and manual edit), Connections gains a
  source-health table (Monday, HubSpot, Microsoft 365: connected?, events,
  unresolved, last captured). The sample-signals demo is gone; Import is off
  the nav (still reachable, one-time tool).
- **Backfill of the undocumented milestones (M2, M3, M4):** M2 Draft landed
  9 Aug (clustering, boundary rule, hours, persisted as signals inside the
  sync). There was no M3 commit because the Signals confirm loop from 2 to 3 Aug
  already served as Confirm; this re-plan makes that explicit and finishes it.
  M4 Xero export landed 9 to 10 Aug (adapter, reconciliation, OAuth, scope
  fixes).

## 2026-08-09 — Integration write-back posture (future phase, not built yet)

Recorded now so the boundary is deliberate when we get there. Today every
integration is read-only except Xero, which writes DRAFT invoices only. Writing
back to Monday, HubSpot, and others is feasible and the expensive groundwork is
already done; it is intentionally deferred past the MVP (M0-M4).

- **Why it's cheap to add later.** Two existing decisions carry it: (1) every
  integration lives behind an adapter interface (`AccountingProvider`,
  `CaptureSource`), and the app never imports a vendor SDK outside its adapter,
  so a write is a new method on an adapter, not a rewiring; (2) we reference
  external records by their own id (`crosswalk_*`, `activity_event.source_event_id`),
  so "write back to the right record" is already a solved data-model problem.
- **Governance is the real gate, not plumbing.** Principle 2 (one home per fact):
  HubSpot masters customers, Monday masters projects, Xero masters money, this app
  masters time and effort. The app may author only what it is the master of.
  Everything outward-facing is a **proposal / draft a human approves, never a
  silent overwrite** (the shape Xero export already uses). This also prevents
  sync loops: auto-writing a value we then re-capture as a signal.
- **What each write feature will need** (its own small milestone, normal DoD):
  broaden that integration's token scopes (read-only today by design); add the
  write method to the adapter; call it through a role-checked server action
  (manager/admin/owner); write an `audit_log` before/after entry; make it
  idempotent via the external id.
- **Open decision for build time.** Field by field, which facts the app is
  allowed to author vs. only propose. That is a business call and must be settled
  before any outward-facing write is coded.

## 2026-08-09 — WIS Day-One M1: Capture (additive activity_event)

Adds the raw capture landing table and pipeline on top of M0's crosswalks.

- **Additive, not a rewrite.** The shipping calendar→signal path is untouched.
  `activity_event` is a new raw store for the other hard signals (Graph sent
  mail, Monday, HubSpot). Unifying everything through it is M2's job (Draft), not
  M1's. This keeps the working Signals feature stable and the diff small.
- **Resolution at capture.** `capture-db.ts` runs each event through the M0
  resolver and stores `resolved_project_id` / `resolved_client_id` /
  `resolution_confidence` / `matched_by` alongside the raw payload. Confidence is
  stored only when something resolved; a fully unresolved event is
  `matched_by: "none"` with null confidence (it's the queue in M2).
- **Idempotent by `(entity, source_system, source_event_id)`** via
  `onConflictDoUpdate`, so re-syncs refresh resolution in place rather than
  duplicating (WIS plan "idempotent re-syncs").
- **Hardness rules (§2 principle 3).** Sent email = hard (a delivery timestamp);
  Monday status change = hard, plain update/comment = soft; HubSpot
  note/call/email/meeting = hard, task = soft.
- **Adapters** (`integrations/{graph-mail,monday,hubspot}.ts`): each is a pure
  mapper (fixture-tested) plus a thin fetch wrapper in the existing
  CalendarProvider style. `RawActivity` is a superset of the resolver's
  `WorkEvent`, so a captured event resolves without a translation layer.
- **Actor vs counterparty.** The actor (person) is resolved per source: Graph
  uses the connection owner's Entra id; Monday uses the log's `creator_id`;
  HubSpot uses the engagement `ownerId`. The counterparty (for client match) is
  the email recipient domain (skipping internal domains), the Monday board, or
  the HubSpot deal.
- **Live tokens deferred** (operator's sequencing choice): pipeline + all three
  adapters built and tested against fixtures now; Monday/HubSpot connectors get
  authorized later, then wired in. Graph mail reuses the existing Outlook app
  registration (needs the `Mail.Read` scope added).

## 2026-08-08 — WIS Day-One M0: crosswalk layer (extend, don't fork)

The WIS Day-One Activity Layer plan reads work signal from Microsoft 365,
Monday, and HubSpot, drafts time, confirms it, and pushes billable time to
**Xero**. Its plan assumes a greenfield repo. We chose to **build it inside this
HoldCo OS repo** instead, because this repo already ships the overlapping half:
`resource` (the plan's `person`), `signal_rule` (its `correction_rule`),
`resource.billRate`/`rate_override` (its `rate`), `invoice_line`, a Signals
confirm-loop, and an Outlook/Graph connector. Rebuilding those was wasteful.

- **Vocabulary mapping.** The plan's `person`→`resource`, `party`→`client`,
  `project`→`project`. Crosswalk columns keep the repo's names (`resource_id`,
  `client_id`, `project_id`) with comments back to the plan's terms.
- **M0 scope = crosswalks only.** Because the app is already scaffolded and
  deployed, the plan's "M0 scaffold" collapses to the three crosswalk tables
  (`crosswalk_person`/`_party`/`_project`), a pure strongest-first resolver
  (`crosswalk-map.ts`), a thin entity-scoped loader (`crosswalk-db.ts`), and
  seed crosswalks on the sample entity.
- **Resolver order (confidence everywhere).** Monday board id or HubSpot deal id
  → project, High. Exact SharePoint folder → project, High; a sub-folder prefix
  → Med. No project → reach a client via email domain (Med) or name variant
  (Low). Person is resolved independently of the charge. No match → unresolved
  (`matchedBy: "none"`), destined for the queue in M1.
- **Xero, not QuickBooks.** Operator chose Xero as the invoice write target, so
  `crosswalk_project` carries `xero_tracking_option`. The existing
  `invoice.qbo_id` column is left untouched; the Xero export field/adapter lands
  in M4 alongside it rather than replacing it.
- **Placeholder external ids.** Seeds use real names but stand-in Monday/
  HubSpot/SharePoint/Entra ids (`monday-board-6041`, `hs-deal-6055`, …). Real
  ids get swapped in once those systems are connected (auth-gated).
- **RLS.** Crosswalks are reference data (no money): membership-scoped read
  policies only (migration `0011`, hand-written like `0003`/`0006`); writes go
  through service-role server actions.

## 2026-08-01 — Fix: dashboard 500 after login (production)

Two bugs caused a server-side exception on the first authenticated page load in
production (they didn't surface in tests, which use PGlite directly, or in the
build):

- **DB client recreated per access in production.** `src/db/index.ts` only
  cached the Postgres client when `NODE_ENV !== "production"`, and its Proxy
  built a fresh drizzle instance (with unbound methods) on every property
  access. In production that opened a new pool per use and broke
  `db.transaction`'s `this`. Fixed: memoize the client *and* the drizzle
  instance on `globalThis` in all environments, and bind methods to the
  instance.
- **Concurrent first-sign-in insert race.** The `(app)` layout and the page both
  call `getContext()`, so on a brand-new user's first load two `ensureAppUser`
  inserts raced and one hit `user_email_unique` → 500. Fixed by wrapping
  `getContext` in React `cache()` (runs once per request) and making the user
  create an idempotent `onConflictDoUpdate` upsert by email.

Verified by reproducing the exact flow against a local production build with a
real Supabase login (dashboard now renders; create-entity → owner-scoped detail
works).

## 2026-08-01 — §7.1 Entities, users, roles

- **Auth via `@supabase/ssr`.** Cookie-based sessions for the App Router:
  browser client, server client, a service-role admin client (invites), and
  middleware that refreshes the session and redirects unauthenticated users to
  `/login`. Email/password and Google are both wired; Google also needs its
  provider configured in the Supabase + Google dashboards to function.
- **RLS is enforced on reads via a role switch, not the service role.** The app
  connects as `postgres` (which bypasses RLS). To actually enforce policies,
  `runWithUser()` opens a transaction, runs `set local role authenticated` and
  sets `request.jwt.claims.sub`, so `auth.uid()` resolves and every read on that
  transaction is filtered by the SELECT policies. Verified against real Supabase.
- **Two identity ids.** Supabase Auth users (`auth.users.id`, what `auth.uid()`
  returns) are distinct from our `public.user.id`. `public.user.auth_id` links
  them; the `app_current_user_id()` SECURITY DEFINER function maps one to the
  other so policies read naturally.
- **Writes go through the service role behind authorized server actions.**
  Config actions (create/edit entity, invite, change role) check the caller's
  role with `assertEntityRole()` (spec §9: authorize every action by role) then
  write via the service-role connection. Read *scoping/isolation* is enforced by
  RLS (the tested AC); write *authorization* is enforced in the action layer.
- **Bootstrap: any signed-in user can create an entity** and becomes its owner
  (there is no entity to be an admin of yet). Within an entity, only owner/admin
  can invite or change roles. Open email/password sign-up is enabled for the
  same bootstrap reason; a production build would restrict sign-up to invites.
- **Invites are membership-first.** `inviteMember` always records the
  `membership` (so the role assignment is immediately visible) and sends the
  Supabase email invite best-effort. When the invitee later signs in with that
  email, `ensureAppUser` links their auth account to the existing membership.
- **RLS tests emulate Supabase locally.** `createTestDb()` creates the
  `anon`/`authenticated`/`service_role` roles and an `auth.uid()` that reads the
  JWT claim, then applies the same migrations, so the policy behaviour is proven
  against a real Postgres engine (PGlite) with no Supabase connection.

## 2026-08-01 — Database schema + seed (spec §6)

- **Tests run against PGlite, not Supabase.** `@electric-sql/pglite` is a real
  Postgres compiled to WASM that runs in-process. Tests apply the generated
  migration and load the seed against it, so "migrations apply cleanly and the
  seed loads" is proven with zero external setup and no secrets. The same seed
  function also runs against real Supabase via `npm run db:seed`.
- **RLS = enable, no policies (default-deny).** Every table gets
  `ENABLE ROW LEVEL SECURITY`. With no permissive policies, non-owner roles
  (Supabase's `anon` / `authenticated`) are denied by default — exactly the
  posture we want now. The membership-based *grant* policies come with auth in
  §7.1. The app/seed connect as the table owner, which bypasses RLS, so seeding
  works; the security boundary applies to the API roles.
- **`entity_id` on child tables too.** The spec lists `entity_id` on top-level
  tables; we also put `organization_id` + `entity_id` on child tables (contact,
  phase, invoice_line, payment, rate_override). It's a small denormalization
  that lets every RLS policy scope uniformly by entity without a join.
- **`audit_log` created now.** It isn't in the §6.1–6.4 lists, but CLAUDE.md
  requires an audit trail before any financial write, so the table is laid down
  with the schema to avoid a later migration. No rows are written until the
  features that mutate financial records exist.
- **Money is integer cents; hours/percent are `numeric`.** Rates are
  cents-per-hour. `numeric` columns (hours, budgets, utilization, markup) are
  exact decimals, never floats.
- **Enums via `pgEnum`** for the well-defined value sets (entity type, role,
  project/invoice/time statuses, indirect category, ...). Generic statuses
  (client/resource/entity/expense) are `text` with defaults to stay flexible.
- **Invoiced-immutability trigger deferred to §7.5.** CLAUDE.md says invoiced
  time is "protected from re-billing at the DB level." That protection only
  bites once invoicing exists, so the DB trigger lands with the invoicing
  milestone. The `time_entry.status` enum (incl. `invoiced`) and the
  exactly-one-charge / indirect-not-billable / phase-requires-project /
  hours-nonneg check constraints are in place now.
- **UUID v4 defaults** via `gen_random_uuid()` (core Postgres, supported by both
  Supabase and PGlite).

## 2026-08-01 — Scaffold

- **Next.js pinned to 15, not 16.** `create-next-app@latest` now installs
  Next.js 16, but the spec and `CLAUDE.md` fix the stack at Next.js 15
  ("do not substitute without explicit approval"). We scaffolded with
  `create-next-app@15` so the framework and all its config (ESLint, Tailwind)
  are internally consistent at version 15. Revisit only if the owner approves
  moving to 16.
- **React 19** as specified (19.1.0, the version Next 15.5 ships with).
- **Tailwind CSS v4** (the current default from `create-next-app@15`) with
  **shadcn/ui** on top. shadcn fully supports Tailwind v4; configuration lives
  in `src/app/globals.css` rather than a `tailwind.config.js`.
- **`next build` uses the stable (webpack) builder**, not `--turbopack`.
  Turbopack production builds are still beta in 15.5; the dev server still uses
  Turbopack (`next dev --turbopack`) for speed. Revisit once Turbopack build is
  stable.
- **Drizzle DB client is lazy** (`src/db/index.ts`). It only connects when first
  used, so importing it during tests or the build never requires a live
  `DATABASE_URL`. The Postgres client is cached on `globalThis` in development
  to survive hot reloads.
- **`postgres` driver with `{ prepare: false }`** because Supabase's transaction
  pooler (pgbouncer, port 6543) does not support prepared statements.
- **`.env.example` is committed** (via a `!.env.example` negation in
  `.gitignore`); all other `.env*` files stay ignored so real secrets are never
  committed.
- **Known audit advisories.** `npm audit` reports high-severity issues in
  `postcss` and `sharp` that are transitive dependencies **bundled inside
  Next.js 15.5.22 itself**. npm's suggested "fix" is to downgrade to next@9,
  which is wrong. These clear when Next ships a patch release; no action for the
  scaffold and they do not affect the placeholder deploy.

## §7.5 Invoicing, WIP & AR

- **Reconciliation is the anchor.** `invoicing-db.test.ts` proves invoice total
  == sum(lines) == sum(invoiced time billable_amount) + sum(billable expense
  values), that WIP drops to 0 when everything is invoiced and returns on void,
  and that AR aging + payments tie out. This is the "numbers tie out" test the
  spec requires.
- **Double-billing is blocked two ways.** (1) `generateDraftInvoice` only pulls
  time with `status='approved'` and `invoice_id IS NULL`, then flips it to
  `invoiced` + links the invoice id; the same records can never be pulled twice.
  (2) A DB trigger (`guard_invoiced_time_entry`, migration 0008) rejects any
  UPDATE that changes billing fields on an already-`invoiced` row. Voiding is
  still allowed because it sets status back to `approved` first.
- **Time/expense lines are derived, not editable.** Only `manual`/`fixed` lines
  can be edited or removed on a draft. To change billed time you void the
  invoice (which releases the records back to WIP) and regenerate. This keeps
  the invoice reconcilable to its underlying records at all times.
- **pdf-lib for the branded PDF.** Chosen over a headless-browser renderer
  (Puppeteer/Playwright) because it is pure JS with no native binaries, so it
  runs unchanged on Vercel's serverless runtime and needs no extra buildpack.
  PDFs are stored in a private `invoices` Storage bucket and served via
  short-lived signed URLs (same pattern as receipts).
- **WIP/AR computed on read, not stored.** No denormalized balances to drift;
  both are pure aggregates over the underlying records, matching the
  reconciliation test.

## §7.6 Reporting & dashboards

- **Reconciliation is the anchor (again).** `reports-db.test.ts` proves the firm
  dashboard's billable/cost/hours equal raw sums straight from `time_entry`,
  that per-phase profitability sums to the project total, that per-resource
  utilization hours sum to the firm totals, and that the sum of per-project WIP
  equals the labor leg of `computeWip` before and after invoicing. AR ties to
  `computeArAging`.
- **Actuals = all logged time (any status).** Profitability and utilization
  count every non-deleted time entry (draft through invoiced) so the numbers
  reflect real logged work. WIP is the narrower "approved, billable, not yet
  invoiced" slice, matching §7.5.
- **Profitability is labor-based.** Billable value, cost, and margin come from
  time only; expenses are pass-through (billed at cost + markup) and are not
  margin drivers. The firm-dashboard WIP figure still includes billable
  expenses (`wip`), while `wipTime` is the labor-only number that reconciles to
  the project reports.
- **Firm billable == sum of project billable, structurally.** These are equal
  because indirect time can never be billable (enforced by a DB check
  constraint), so all billable value is project time. The test asserts this
  invariant.
- **"Filter by entity" = the existing entity switcher.** Reports are RLS-scoped
  to the active entity; the top-bar switcher changes it. Date range is a plain
  GET form (`?from=&to=`); WIP and AR are point-in-time balances, not
  range-filtered. Default window is year-to-date.
- **CSV export via authorized GET routes** under `/api/reports/*`. Any entity
  member may read reports; the route checks membership, runs the same
  `reports-db` functions through RLS, and streams `text/csv`. CSV shaping lives
  in `report-csv.ts`; escaping is RFC-4180 (`toCsv`).

## §7.7 Data import/export

- **Header detection over fixed positions.** The interim workbook tabs carry two
  title/instruction rows above the real header, so the importer locates the
  header row by matching known column labels (with synonyms) rather than
  assuming row 1. Normalization keeps `$`/`%`/`#` as words so "Billable?" and
  "Billable $" don't collide.
- **Validation report, not all-or-nothing.** Each importer returns
  {imported, updated, skipped, errors[]}; a bad row is skipped with a plain
  reason and does not block the rest. Verified against the real workbook: the
  greyed "example" rows are the only skips, each with a clear message.
- **Idempotent by natural key.** Employees (name), projects (code), clients
  (name), and indirect codes (code) are matched and updated in place on
  re-import, so loading a corrected file does not duplicate. Time entries are
  appended (no natural key), so a period should be imported once.
- **Time rows reference by human labels.** The workbook's Time tab names the
  employee and project by name (dropdowns), so the importer resolves project by
  name-or-code and employee by name, and reports "not found, import X first"
  when a dependency is missing. Import order is Employees, Indirect codes,
  Projects, then Time.
- **Imported time is `approved`.** Historical time is finalized work, so it
  lands approved (shows in reports immediately; managers can adjust). Amounts
  are recomputed from hours x rate for internal consistency with the schema
  checks rather than trusting the sheet's Billable $/Cost $ columns.
- **CSV parser is hand-rolled (no dependency).** A small RFC-4180 parser in
  `import.ts` (quotes, doubled quotes, CR/LF/CRLF, BOM) covers Excel exports;
  `toCsv` in `reports.ts` handles the export side. Export columns mirror the
  workbook so an export round-trips back through the importer.
- **One export route.** `/api/export?type=...&entityId=...` covers clients,
  projects, resources, indirect codes, expenses, invoices, and time entries;
  every list page has an Export CSV button. Same membership gate as the report
  routes.

## Signals step 3: consistency nudge

- **Shared meeting id via Outlook `iCalUId`.** A new `signal.shared_id` holds the
  calendar's shared event id, which is identical across every attendee's copy of
  the meeting. That's how we tell that several resources were in the same event
  without any cross-user calendar access.
- **Nudge, not enforcement.** `consistencyNudge` fires only when a strict
  majority of teammates (at least two) who logged the same meeting agree on a
  charge that differs from yours. Mixed charging on one meeting is legitimate,
  so it's a one-click suggestion ("3 of 4 logged this to P1 — Use their
  charge"), never a block.
- **Peers = accepted signals.** We compare against teammates who actually logged
  the meeting (accepted signals with the same shared_id, excluding your own),
  not open proposals. Using their charge reuses the normal accept path, so it
  also teaches the learned rule (step 2).
- **hookTimeout raised to 30s.** DB tests bootstrap a fresh PGlite and run all
  migrations in beforeEach; with the suite now at 20 files the default 10s hook
  timeout flaked under parallel load. The setup genuinely needs the time; this
  is not masking a logic failure.

## Marmik reskin (dark theme + sidebar shell)

- **Dark-only, token-driven.** `globals.css` replaces the shadcn light/dark
  blocks with the Marmik palette in `:root` (carbon/graphite/steel/line, acid/
  cyan/blaze, bone/alum). The raw palette is also exposed as Tailwind colors
  (`bg-carbon`, `text-acid`, `border-line`) so screens compose without inline
  styles. `<html class="dark">` keeps any `dark:` utilities resolving. Body
  carries the 34px blueprint grid wash.
- **Fonts** via `next/font/google`: Space Grotesk (display/buttons/headings),
  Inter (body), JetBrains Mono (technical). Base `h1/h2/h3` are Space Grotesk;
  `Label`/`CardTitle`/table headers are mono uppercase.
- **Primitives restyled** (button/card/input/table/select/label): 1px `--line`
  borders, no shadows, no `active:translate`, 160ms color-only transitions,
  disabled 40%. This reskins every existing screen with no per-screen work.
- **Shell** replaces the top bar: 244px sticky sidebar (logo lockup, entity
  switcher reusing `selectEntity`, nav with a reticle-tick marker, user footer)
  + sticky header (breadcrumb + ⌘K). The command palette (`command-palette.tsx`)
  binds ⌘K and covers navigation + entity switching.
- **Brand building blocks** in `brand.tsx` (PageHeader/Eyebrow/StatTile/Panel/
  SpecCard/BurnRow) keep screens consistent. Dashboard is role-aware
  (staff/manager/principal) off `membership.role`, composed from the existing
  `reports-db` functions. Approvals is a selectable table with exception tags
  (`approvals.ts`, tested) and bulk approve (`approveWeeks`).
- **Derived columns** reuse `reports-db`: project burn (profitability), client
  open WIP (`openWipByClient`), resource 4-week utilization, indirect 4-week
  hours (`hoursByIndirectCode`) — the last two added with tests.
- **Missing brand assets.** The real Marmik `logo.svg` and the eight icon SVGs
  are NOT in the handoff bundle (referenced via an external design-system
  module). Per the handoff's own rule ("no new glyphs; use a mono text label"),
  nav uses text labels + a tick marker and the logo is a placeholder reticle.
  Drop `public/brand/logo.svg` + `public/brand/icons/*.svg` in to upgrade.

## Xero tracking crosswalk backfill (2026-10-30)

- **Tracking categories, not Xero Projects.** Project P&L in Xero comes from a
  free tracking category named `Project` whose options are our project codes.
  Xero Projects (the paid add-on) is deliberately NOT used: it carries its own
  time entry, budgets and cost rates, which would duplicate this app and leave
  two systems of record for hours.
- **The export already attaches tracking** (`buildXeroPayload` in
  `integrations/xero.ts`, category name from `XERO_TRACKING_CATEGORY`). What was
  missing was data: `crosswalk_project.xero_tracking_option` was unpopulated,
  and the Xero org had no tracking category at all, so the `TrackingName1`
  columns on the 2025-26 invoice import were silently dropped.
- **Planning is pure, writing is thin.** `lib/xero-crosswalk.ts` decides what
  should change and why; `scripts/backfill-xero-crosswalk.ts` reads and writes.
  The dry run and the real run share one code path, so what you review is what
  executes. Tested without a database.
- **Two refusals are deliberate.** The script will not write an option Xero does
  not have (that silent drop is what cost us the 2025-26 project data), and it
  will not overwrite an option a human already set without `--force`. Both are
  reported rather than fixed.
- **No audit_log entry.** Crosswalks are reference data, not financial records,
  per the comment on the table. `created_by`/`updated_by` are left null because
  the script runs outside a user session.
- **The app and Ajera number the same engagement differently**, so code equality
  is the fallback, not the rule. App P-7001 is Xero P-6025 (MicroLumix), P-6202
  is P-6026 (Masen build sprint), P-6055 is P-6031 (LeMans plow). The pairing
  lives in `xero-project-code-map.csv` next to the option list, one row per
  engagement with a note explaining it, rather than hard-coded in the script.
  Confirmed by MH 2026-10-30: use the Ajera number wherever one exists.
- **The option-list guard is only as good as the list.** It validates against a
  CSV, not against live Xero. Until the `Project` tracking category actually
  exists in the org, every option in that file is aspirational, so create the
  category in Xero BEFORE running `--apply`. A later improvement is to read the
  options from the Xero API through the existing OAuth connection.
- **Creating the Xero options is scripted too** (`scripts/xero-create-tracking-options.ts`,
  `npm run xero:options`), same dry-run-by-default shape. It uses the app's own
  stored OAuth connection, which already carries `accounting.settings`. Applied
  2026-10-30: all 34 options created on the `Project` category
  (`6139e113-4bde-4d34-a501-35a97bc310cb`), and the crosswalk backfilled for
  all 7 projects. It briefly looked blocked because `TOKEN_ENCRYPTION_KEY` had
  changed since the token was saved; reconnecting in the app fixed it. That key
  must stay byte-identical between Vercel and `.env.local`, or locally run
  scripts cannot read tokens the deployed app stored.
- **Pushing one invoice is scripted too** (`scripts/xero-push-invoice.ts`,
  `npm run xero:invoice`), dry run by default, and it calls the app's own
  `exportInvoiceToXero` rather than re-implementing it, so the reconciliation
  guard and the audit entry are exercised on the real path. After a push it
  reads the invoice back out of Xero, because Xero drops an unknown tracking
  option silently: the only proof the tag landed is what Xero hands back.
  Verified 2026-10-30 on INV-0002 (LeMans, $250), which came back as
  `ACCREC / DRAFT` carrying `Project=P-6031`. The earlier INV-0001 push, made
  before the category existed, reads back with no tracking at all. That is the
  before-and-after.
- **Xero numbers the invoice, we do not.** The payload sends the app's number as
  `Reference` and no `InvoiceNumber`, so Xero assigns one from its own sequence.
  The LeMans draft came back as `INV-84128` while a manually raised MicroLumix
  invoice already sits at `84128`. Same digits, different prefix, two different
  invoices. Worth deciding before volume: either send the app's number as
  `InvoiceNumber`, or move Xero's sequence clear of the manual one.
- **The tracking options carry the project name, not just the code.** Renamed
  2026-10-30 from bare codes to "code + Ajera project description", e.g.
  `P-6031 LeMans - Plow Platform`. Code first, so the Xero dropdown still sorts
  by number and the crosswalk still matches on a leading-code prefix. Xero caps
  an option name at 50 characters and several Ajera descriptions run past 70, so
  long ones are cut at a word boundary by `lib/xero-option-name.ts` (pure and
  tested, so the exact strings are reviewable before anything is renamed live).
- **Renaming is safe for history, dangerous for the crosswalk.** Xero renames by
  option id, so every transaction already tagged follows the rename and nothing
  breaks. But `crosswalk_project` stores the option NAME, so
  `scripts/xero-rename-tracking-options.ts` re-points those rows in the same
  run. Leaving them stale would make the next push send an option Xero no longer
  has, and Xero drops an unknown option silently, which is the original bug.
- **The descriptions have one source of record**,
  `ajera-project-descriptions.csv`, with a `Source` column per row. 29 came from
  `ACTIVE PROJECTS.xlsx`; four were recovered from 2025-26 invoice and GL
  history (P-5620-L, P-5998, P-5999, P-6000); P-6031 has no Ajera record at all
  and is named per MH. The Ajera typo "Soultions" (P-6027) is corrected in the
  Xero option, because that string now reaches clients through the Reference.

## Ops team design lives in `ops/` (2026-12-07)

A documents-only addition. No app code, schema or dependency changed.

- **What it is.** The design for an AI operations team that records what
  happened in the business into the systems of record (HubSpot, Xero,
  monday.com, OneDrive, Outlook calendar). Eight audits of how the work is
  done today (`ops/audit/`), the operating model (`ops/OPS_OS.md`), the chains
  each event sets off (`ops/CHAINS.md`), the roster (`ops/ROLES.md`), a job
  catalog (`ops/JOBS.md`, `ops/jobs/`) and one buildable spec per role
  (`ops/roles/<name>/`).
- **Why it sits in this repo.** It is the same job the capture spine does
  (`activity_event`), reached from the other side. Two pairs are held open on
  purpose until one proves better: the agent-written event ledger against the
  `activity_event` table, and the daily ops digest against the `/today`
  morning read. Neither is decided here.
- **Nothing was written to any outside system.** Every audit and every first
  run was read-only. No scheduled task was created. Role prompts start in
  `MODE: SHADOW`.
- **Write authority is a ladder, not a queue.** The first draft sent every
  proposal to one person. The audit of the existing agents showed that is the
  pattern that already failed (observers flag, one approver never answers), so
  proposals route to the Lead who owns the record, the digest is capped, and
  the team pauses itself when answers stop coming.
- **The firm's canon is the home of record for these files**, not this repo.
  They are drafted here so they are versioned and reviewable. Copying them to
  `_PROJECTS\_SHARED\OPS\` and updating `AGENT_REGISTRY.md` is a separate,
  approved step.

## Ops team: the operator's seven answers applied (2026-12-07, docs only)

- **What changed.** The operator answered the seven decisions in
  `ops/DECISIONS_FOR_YOU.md`. The design files now say what was decided, and
  `ops/answers/APPLIED_2026-12-07.md` lists every write made outside the repo
  with before, after and how to undo it. No app code changed.
- **Apply-when-nobody-says-no stays off.** `ops/QUICK_ACCEPT.md` replaces it:
  an urgent lane (one item, one change, raised once), one daily reply, and
  `always` per write type. A write type stops asking only because the operator
  said so, never because time passed.
- **The operator holds the Bookkeeper seat for the catch-up.** `books-recorder`
  does the data entry as Xero drafts only, once a write path is connected. It
  never approves, sends, pays, voids or reconciles.
- **Scheduled tasks are created but paused.** A task created from a cloud
  session carries no connectors in this organization, so the operator attaches
  them in the app. Their prompts are in `ops/scheduled/`. The prompt carries
  the hard limits; the role's steps are read from the OneDrive copy.
- **The OneDrive copy at `_PROJECTS\_SHARED\OPS\` is now the working copy.**
  This repo keeps the design history.

## Ops team: prompts for every scheduled role, created by the operator (2026-12-07, docs only)

- `ops/scheduled/` now holds a prompt for every role. Only the first four tasks exist. The session's permission check refused creating more, and that refusal was left in place rather than worked around.
- The operator creates the remaining tasks in the app from those prompts. A task made in the app carries connectors from the start, which a task made from a cloud session cannot.
- The digest role's scheduled prompt forbids rewriting `OPS_REGISTRY.md`. An `always` reply is recorded in the answers file and the registry line is printed for a person to apply. The registry sits close to its size limit and the connector replaces whole files.
- `ops/WHEN_YOU_RETURN.md` is the operator's ordered list of steps.

## Ops team: the presentation of the design (2026-12-08, docs only)

- `ops/presentation/index.html` is a 25-slide deck of the design in one file: why it was built, what it does, when it runs, the workflows, what the first pass found, and what the operator is asked to do. It opens in any browser. `ops/presentation/deck/` holds the slide sources it is built from.
- Every figure on a slide comes from a file under `ops/` and each chart names its source. Nothing new was measured for the deck.
- Charts use one color for the thing the headline is about and grays for the rest, with every mark labelled. The brand blue-to-cyan ramp did not pass the palette check for telling series apart, so color carries emphasis only.
- The deck states the current state plainly: nothing runs on a schedule yet, and no prompt has fired as a scheduled run.

## Ops team: first scheduled morning, and what it changed (2026-12-08, docs only)

- The operator created and switched on all 13 scheduled tasks. Nine ran on the morning of 2026-12-08 and the digest was filed and answered. The team is in shadow: nothing was written to an outside system.
- The digest role's files told it to write the registry's `always` list and to apply an urgent yes. Its scheduled prompt forbids both, and the prompt is the later decision. `ops/roles/ops-lead/SKILL.md`, `ops/roles/ops-lead/TASK.md` and `ops/QUICK_ACCEPT.md` now say the same as the prompt: the digest role prints the registry line for a person to apply, and carries a yes to the role that owns the write.
- Two Xero actions are on in Zapier, Create Bill and Create Sales Invoice, each with Status locked to Draft. No role uses them until a dated registry line says so. `ops/answers/APPLIED_2026-12-08.md` has the detail.
- Found, not yet changed: four schedules differ from the design, `ops-intake` has no Xero connector, the first digest took 20 minutes against a ceiling of ten, and three Lead seats have no holder.

## Ops team: registry brought up to date, and what the first two weeks showed (2026-12-17, docs only)

- `ops/OPS_REGISTRY.md` had grown past its 20,000 byte limit on OneDrive and still described every task as paused or not scheduled. It now states what was read from the scheduled tasks: rows 1 to 12 on from 2026-12-08, the auditor's third run filed on 2026-12-14, the four schedules corrected on 2026-12-17. It is 19,922 bytes. The repo copy now carries the three `meeting-archive` lines another session added on 2026-12-16.
- The Zapier Xero line states the two draft-only actions exist and that no role may use them. A dated line in the registry is still what connects them. That decision stays with the operator.
- Friday 2026-12-11: the digest, `obligations-keeper` and the 12:10 intake sweep did not run, and two other runs filed six to seven hours late. The cause cannot be established from the team's files.
- The auditor's run of 2026-12-14 graded 4,329 claims in the team's files: 136 contradicted, 276 unresolvable. That one run cost about $92 at list price.
- The operator confirmed on 2026-12-17 that the HubSpot, monday and Xero changes the auditor could not attribute were his own. `ops/answers/ATTRIBUTION_2026-12-17.md` records what was asked and what was not.
- As of the digest of 2026-12-17 the team is paused by its own rule: no digest has been answered since 2026-12-08. It still reads and files. It asks nothing new.
- Decided by the operator on 2026-12-17: every scheduled task keeps running through his break of 2026-12-19 to 2027-01-01. The narrower team recommended by the design session was declined. `HOLIDAYS` stays unset and the registry says why. The team stays paused, by its own rule, until digests are answered.
- The operator accepted the clearance list of 2026-12-17 as written (`ops/digest/CLEARANCE_2026-12-17.md`). Recorded for the team in `ops/answers/ANSWERS_2026-12-17.md`: the word that lifts the pause and an answer to each of the nine held questions. On OneDrive the urgent list was split: thirteen overtaken lines moved to a closed file, with a copy of the list as it stood kept in `runs/`. In shadow every yes is recorded and not applied.

## Ops team: the firm's holidays (2026-12-19, docs only)

- The operator pointed to the Employee Handbook (v4.0, 2021, page 20) as the holiday list: New Year's Eve and Day, Good Friday, Memorial Day, Independence Day, Labor Day, Thanksgiving and the Friday after, Christmas Eve and Day. Weekend holidays move to the nearest weekday. He added bridge days for New Year's and the Fourth of July.
- He first described the list as the government holidays. The handbook differs: it has Good Friday and none of MLK Day, Presidents' Day, Juneteenth, Columbus Day or Veterans Day. The handbook is used because it is the written policy he pointed to.
- The roles read only the dates in `ops/OPS_REGISTRY.md`. `ops/HOLIDAYS.md` holds the rule, so next year's dates can be added the same way. This partly supersedes the note of 2026-12-17: the roles now skip 24, 25 and 31 December and 1 January, and run the other weekdays of the break.
- To keep the registry under its size limit, its section 9 now points to `ops/answers/APPLIED_2026-12-07.md` instead of repeating the seven answers.
- The same day he decided that when Christmas Day or New Year's Day falls on a Saturday, the Thursday before is off too, since the Friday is already Christmas Eve or New Year's Eve. 2027-12-23 and 2027-12-30 are added.

## Ops team: the digest capped to fit ten minutes (2026-12-19, docs only)

- The operator asked for the digest's lists to be capped so it fits ten minutes. The digest of 2026-12-18 ran to about 17,000 bytes, with 59 dated lines, most of them repeated unchanged from day to day.
- New caps: 1,000 words header to reply line; three urgent lines; ten dated lines; ten yes-or-no items of at most 40 words; three only-you items of at most 50 words; part 2 as one count per system. Everything past a cap goes to the day's held file, counted. Nothing is dropped.
- An unchanged dated item is no longer repeated in full. The same-morning classes (failed payments, lender, tax and court notices, security notices, lookalikes) are shown in full when new or changed, and named on one "Still open, unchanged" line every day until they close.
- The overflow goes to the held file because the digest role's scheduled prompt allows it to write only the digest and the held file.
- Changed: `ops/roles/ops-lead/TASK.md`, `SKILL.md`, `DIGEST_TEMPLATE.md` and `ops/QUICK_ACCEPT.md`.

## Ops team: books role live for deposits and bills (2026-12-19, docs only)

- The operator narrowed the bank reconciliation ask to two things: a deposit marks its invoice received, and a bill is drafted when we are invoiced or charged. No connector reads Xero's bank-feed lines, and the Zapier raw API test failed on authentication, so Chase deposit alerts by email are the proof of a deposit.
- He chose automatic application from day one. The guard is narrow instead: exact amount to the cent, one open invoice only, payer evidence, Chase sender checked, only the two Chase bank accounts (the look-alike 111xx accounts are never used), Find Payment first, never a part payment, an overpayment or a bill. A reversal drops the write to listed-only.
- Applying a payment records it in Xero. It moves no money. Bills stay drafts and are never marked paid.
- He kept Zapier's HubSpot and OneDrive actions on. The scheduled prompt limits the role to Create Bill, Create Payment and Find Payment.
- The role runs daily, weekends included, and makes one Outlook search a run for Chase alerts, because `ops-intake` does not run at weekends.
- Changed: `ops/roles/books-recorder/RECEIPTS.md` (new), `SKILL.md`, `TASK.md`, `ops/scheduled/books-recorder.md`, `ops/OPS_REGISTRY.md`, `ops/ROLES.md`, `ops/CHAINS_B.md`, `ops/WHEN_YOU_RETURN.md`.
- Same day: the operator chose to keep Chase alerts in his own mailbox, not `accounting@` (which already receives Chase mail and is readable by the connector). The role searches every folder of his mailbox, so a rule moving alerts to a folder does not hide them. The sender check now accepts `chase.com` and its subdomains, since Chase sends from `alertsp.chase.com` too.
- Same day: the first live-prompt run (10:18, a Saturday) stopped at TASK.md step 2 because there was no ledger file dated today, leaving six Friday-afternoon files unread. Step 2 now works every unread ledger file whatever its date, and on a day with none still runs the Chase deposit check. Found by the role itself and raised in its run log.

## Ops team: books keep-current start date (2026-12-19, docs only)

- Set to 2026-12-19, the day `books-recorder` went live, on the operator's word. Everything dated 2026-08-04 to 2026-12-18 is catch-up, entered as draft batches on the Bookkeeper's word; the shadow packets of 12-08 to 12-18 are its first batch. 2026-12-08, the day the task was first scheduled, was not used because nothing was entered in Xero between 12-08 and 12-18.

## Ops team: Bookkeeper and IT provider seats drafted (2026-12-19, docs only)

- At the operator's request, `ops/seats/BOOKKEEPER.md` and `ops/seats/IT_PROVIDER.md` say what each seat would hand to another person: decisions, what reaches it from the team, what it supplies, access, who can hold it, the handover, the first thirty days. Drafts, not in effect: a seat changes only by the registry seat line on the Operations Lead's word.
- Both pages give the volume the team has seen instead of an hours estimate. The registry's open list drops `KEEP_CURRENT_START` (set) and points to the drafts.
- 2026-12-19, later: two spoofed "Remittance Receipt" emails (2026-10-02 and 10-06) sent as the operator's own address were added to the IT provider seat's day-one list as item 8, worked first: check app consent and sign-ins, reject Direct Send, SPF and DMARC, record the headers. Found by the books mail audit.
- 2026-12-19, later: the operator decided card and PayPal charges go through the card account in Xero, never as bills. The books role lists them as `CARD_CHARGE` and enters nothing; bank auto-debits from Chase 0370 or 3615 (Xero subscription, The Hartford) still become draft bills. The monday.com December 2025 draft entered earlier the same day ($339, card ending 5706) predates the decision and should be deleted.

## Ops team: books Chase alert search reads the Bank Alerts folder (2026-12-21, docs only)

- The weekend books runs reported 0 results twice from a search of sender `chase.com` across all folders, and flagged that a domain fragment may not match in the search index. On the 2026-12-21 run the role switched on its own to the full address `no.reply.alerts@chase.com`, which leaves out the second sending address, `no-reply@alertsp.chase.com`.
- At the operator's request, `RECEIPTS.md` now names one search, the `Bank Alerts` folder with sender `chase.com`. Inside a folder the connector matches any part of the address, so both Chase addresses match without going through the index. The operator's Outlook rule files every Chase message there. If that returns 0, a second search on `Inbox` covers a rule that did not fire, so there are at most two searches a run. `TASK.md` and the scheduled prompt say the same.
- Checked the same day: the folder search returned the $2,500.00 alert of 2026-12-21 and five earlier Chase messages, and `Inbox` held none. There was no Chase mail from 2026-12-15 to 2026-12-20, so the weekend 0s were correct and no deposit was missed.
- `TASK.md` in the repo is brought level with the OneDrive working copy, which had moved the `COMPROMISE_WINDOW` default start to 2026-09-28 on 2026-12-20. The repo's `OPS_REGISTRY.md` still shows 2026-11-15; the OneDrive registry is the working copy.

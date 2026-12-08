# HoldCo OS

Back-office operating system for a multi-entity holding company,
professional-services firm, product company, and venture studio.

- **What this is:** the operating layer that sits on top of regulated systems
  (QuickBooks, Carta, payroll). It is **not** the book of legal record.
- **Full requirements:** [`HoldCo_OS_Product_Spec.md`](./HoldCo_OS_Product_Spec.md)
- **Engineering guardrails (read before changing code):** [`CLAUDE.md`](./CLAUDE.md)
- **Build order:** one milestone at a time, Phase 1 first (spec §4, §7).

This repository is currently at the **scaffold** stage: the app, tooling, and
deploy pipeline are set up, but no features are built yet.

---

## Tech stack

| Layer      | Choice                                            |
| ---------- | ------------------------------------------------- |
| Language   | TypeScript (strict)                               |
| Framework  | Next.js 15 (App Router) + React 19                |
| UI         | Tailwind CSS v4 + shadcn/ui                        |
| Database   | PostgreSQL on Supabase, via Drizzle ORM           |
| Auth       | Supabase Auth (email + Microsoft)                 |
| Unit tests | Vitest + Testing Library                          |
| E2E tests  | Playwright                                         |
| Formatting | Prettier + ESLint                                 |
| Hosting    | Vercel (app) + Supabase (data)                    |

---

## For the non-technical owner: what you need to do

You do **not** need to write code. You need to create a few free accounts and
paste values into one file. Everything is numbered below. Do the sections in
order. If a step's "success looks like" doesn't match what you see, stop and
send me what you see.

### A. Create the free accounts (one-time)

1. Go to <https://github.com> and create an account (or sign in).
2. Go to <https://vercel.com/signup> and sign up **with your GitHub account**
   (click "Continue with GitHub").
3. Go to <https://supabase.com/dashboard/sign-up> and sign up (GitHub login is
   fine).

You can skip Resend and Sentry for now — they are only needed in later phases.

**Success looks like:** you can log in to github.com, vercel.com, and
supabase.com.

### B. Create the Supabase project and get its keys

1. In the Supabase dashboard, click **New project**.
2. Name it `holdco-os`. Choose a strong database password and **save it** in
   your password manager — you'll need it in a moment.
3. Pick the region closest to Milwaukee (e.g. **East US**). Click
   **Create new project** and wait ~2 minutes for it to finish provisioning.
4. In the left sidebar open **Project Settings → API**. Copy these two values:
   - **Project URL** → this is `NEXT_PUBLIC_SUPABASE_URL`
   - **Project API keys → `anon` `public`** → this is
     `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Project API keys → `service_role` `secret`** (click "reveal") → this is
     `SUPABASE_SERVICE_ROLE_KEY`
5. In the left sidebar open **Project Settings → Database → Connection string**
   and choose the **URI** tab:
   - The **Transaction pooler** string (port `6543`) → `DATABASE_URL`
   - The **Direct connection** string (port `5432`) → `DIRECT_URL`
   - In both strings, replace `[YOUR-PASSWORD]` with the database password from
     step 2.

**Success looks like:** you have five values copied somewhere safe.

### C. Put the keys into the project

1. In the project folder, copy `.env.example` to a new file named `.env.local`.
2. Paste each value next to its key. Save the file.

`.env.local` is git-ignored, so these secrets never leave your machine.

**Success looks like:** `.env.local` exists with the Supabase values filled in.

### D. Get the code onto GitHub, then deploy on Vercel

The exact click-path for GitHub + Vercel is in the "Deploy" section I'll hand
you in chat (it depends on choices only you can make in the browser, like the
repository name). At a high level:

1. Create an empty GitHub repository named `holdco-os`.
2. Push this project to it (I give you the exact commands).
3. In Vercel, **Add New → Project**, import `holdco-os`, add the environment
   variables from `.env.local`, and click **Deploy**.

**Success looks like:** Vercel shows "Ready" and gives you a live URL that opens
the HoldCo OS placeholder page.

---

## For a developer: local commands

```bash
npm install            # install dependencies
cp .env.example .env.local   # then fill in values (see above)

npm run dev            # start the dev server at http://localhost:3000
npm run lint           # ESLint
npm run typecheck      # TypeScript, no emit
npm run format         # Prettier (write)
npm test               # Vitest unit tests
npm run e2e:install    # one-time: download the Playwright browser
npm run e2e            # Playwright end-to-end tests
npm run build          # production build
```

### Database (Drizzle)

Drizzle is configured against Supabase Postgres. No tables exist yet; they are
added in the schema milestone. All schema changes go through generated
migrations — never hand-edit the database.

```bash
npm run db:generate    # create a migration from the schema (no DB needed)
npm run db:migrate     # apply migrations to the database in DATABASE_URL
npm run db:seed        # load the sample design-firm data (safe: skips if present)
npm run db:studio      # browse data
npm run setup:storage  # one-time: create the private "receipts" bucket (expenses)
```

The schema lives in `src/db/schema/` (core identity, Phase 1, and later-phase
scaffolding). Migrations are generated into `src/db/migrations/` and committed.
The schema and seed are verified by `npm test` against an in-process Postgres
(PGlite) — no database connection required to run the tests.

### Authentication & access control

- Login uses Supabase Auth via `@supabase/ssr`: "Continue with Microsoft"
  (the company Microsoft 365 account) or email and password as the fallback.
  Microsoft needs the one-time setup below. Until it is done, the button
  shows "provider is not enabled" and email sign-in still works.
- Row-level security scopes every read by `membership`: a user only sees rows
  for entities they belong to. Reads run through `runWithUser()`, which enforces
  RLS; privileged writes run behind role-checked server actions.
- Rates and dollar amounts are readable by owners and admins of an entity
  only, and the database enforces it (migration 0022). A read that needs money
  joins a `<table>_money` view. See `docs/DECISIONS.md`, December 3, 2026.
- To run locally with real auth: fill `.env.local` (see above), then
  `npm run dev` and open http://localhost:3000. You'll be redirected to
  `/login`.

### Sign in with Microsoft (one-time setup)

Two places, about ten minutes. No code or environment variable changes.

**1. Azure Portal → Microsoft Entra ID → App registrations.** Open the app
already registered for Outlook (or make a new one, "My organization only").

- **Authentication → Add a platform → Web.** Add this redirect URI, where
  `<project-ref>` is the first part of `NEXT_PUBLIC_SUPABASE_URL`:
  `https://<project-ref>.supabase.co/auth/v1/callback`
- **Certificates & secrets → New client secret.** Copy the **Value** (not the
  Secret ID). Note the expiry date: sign-in stops the day it lapses.
- **Manifest → `optionalClaims`.** Add `email` and `xms_edov` to `idToken`, and
  `xms_edov` to `accessToken`, each with `"essential": false`. This lets
  Supabase confirm the email address is verified.
- From **Overview**, copy the **Application (client) ID** and the
  **Directory (tenant) ID**.

**2. Supabase dashboard → Authentication → Providers → Azure.** Turn it on and
paste the client ID and the secret value. Set **Azure Tenant URL** to
`https://login.microsoftonline.com/<tenant-id>`. That limits sign-in to this
one company tenant. Leaving the default (`/common`) would accept any
Microsoft account.

**Who gets in.** Signing in creates a user, but a user sees nothing until an
admin adds them to an entity (Entities → Members). A person already in the app
is matched by email address, so their timesheet and role carry over.

### Deploying (Vercel)

Set the same variables from `.env.local` in the Vercel project's **Environment
Variables** (Settings → Environment Variables), then redeploy. The app reads
them at runtime; the build itself does not need them.

### Signals: connect Outlook (Microsoft 365)

Signals pre-populate the timesheet from each person's own Outlook calendar.
Access is read-only, per user, and nothing posts to a timesheet without the
person accepting it. Setup is a one-time Azure app registration by a Microsoft
365 / Entra admin.

**1. Register the app** (Azure Portal → Microsoft Entra ID → App registrations →
New registration):

- Name: `HoldCo OS`
- Supported account types: **Accounts in this organizational directory only**
- Redirect URI: platform **Web**, value
  `https://holdco-os.vercel.app/api/connections/outlook/callback`
  (add `http://localhost:3000/api/connections/outlook/callback` too for local
  testing, under Authentication)

**2. Collect three values:**

- **Application (client) ID** → `MICROSOFT_CLIENT_ID`
- **Directory (tenant) ID** → `MICROSOFT_TENANT`
- **Certificates & secrets → New client secret → Value** → `MICROSOFT_CLIENT_SECRET`

**3. Permissions:** API permissions → Microsoft Graph → **Delegated** → add
`Calendars.Read` and `User.Read`, then **Grant admin consent**.

**4. Token encryption key** (`TOKEN_ENCRYPTION_KEY`), used to encrypt stored
OAuth tokens at rest — generate one:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**5.** Add all four vars to Vercel (Production) and `.env.local`, redeploy, then
in the app go to **Connections → Connect Outlook**, and on the **Timesheet** use
**Refresh from Outlook**. A person can disconnect at any time, which also drops
their still-open signals.

Tokens live only in `source_connection`, which is readable by the server-role
connection only (never through the API), and are AES-256-GCM encrypted with
`TOKEN_ENCRYPTION_KEY`.

### Signals: connect Miro (one-time setup)

Board edits by our people become proposed time on their timesheets. The app
reads which board, who, and when. It never keeps what is on a board.

**1.** In Vercel, open the project, then **Settings → Environment Variables**.
Add `MIRO_API_TOKEN` with the same value that is in `.env.local`, for
Production and Preview. Redeploy.

**2.** In the app, open **Crosswalks**. In the **Miro** panel, pick each person
under "Person in Miro", pick who they are here, and press **Match person**.
Only matched people are read.

**3.** In the same panel, pick a board, pick its project, and press **Match
board**. Leave a board that several projects share (a sprint board) unmatched:
its edits still arrive, and each person picks the project when confirming.

**4.** Open **Connections** and press **Sync now**. With Miro connected this can
take up to two minutes, because Miro has no "changed since" filter and each
edited board is read whole. The nightly run does the same thing by itself.

Success looks like: the Sources table on Connections shows Miro as connected
with a count of events, and the matched person sees a line such as
`14 minutes of Miro edits · "MicroLumix"` in Signals on their timesheet.

## Project layout

```
src/
  app/(app)/       # authed screens (timesheet, approvals, projects, ...)
  app/api/         # route handlers (health, connections/outlook OAuth)
  components/      # entity switcher, timesheet grid, shadcn/ui
  db/              # Drizzle client + schema + migrations
  lib/
    actions/       # server actions (writes), grouped by feature
    integrations/  # calendar adapter interface + Outlook (Graph) provider
    *-db.ts        # testable DB logic (timesheet, signals)
    queries.ts     # entity-scoped reads (run through runWithUser)
e2e/               # Playwright specs
docs/DECISIONS.md  # short notes on non-obvious choices
```

## Decisions

Non-obvious engineering choices are logged in
[`docs/DECISIONS.md`](./docs/DECISIONS.md).

## Where projects come from (Dec 2026)

Xero is the master list of projects. Each option on the Xero `Project`
tracking category is one project, named `P-6042 Client - Job name`.

- **To add a project:** add the option in Xero (Accounting, Advanced, Tracking
  categories, Project). Then open Projects, click **Sync from Xero**, read the
  preview, and click **Apply**.
- **To rename or renumber one:** change the option in Xero and sync again.
- **To retire one:** archive the option in Xero and sync. The project closes
  here and keeps its history.
- The number and name are read-only in the app. Client, type, status, contract
  value, phases and budgets are edited on the project page.
- Closed projects stay on the Projects list and out of the Timesheet,
  Assignments and Queue pickers.

A developer can run the same sync from the command line: `npm run
xero:projects` (dry run) and `npm run xero:projects -- --apply`.

## How time reaches Xero now (Sept 2026 re-plan)

HoldCo OS is the time-and-effort ledger between the systems where work happens
and the books. It reads the master records, proposes, a person confirms, and
confirmed billable time becomes a draft invoice in Xero.

1. **Capture** runs nightly for every entity (`/api/capture/sync`, Vercel cron)
   and on demand from Connections → Sync now. Sources: each connected Microsoft
   365 mailbox (sent mail + calendar), Monday (`MONDAY_API_TOKEN`), HubSpot
   (`HUBSPOT_SERVICE_KEY`) and Miro (`MIRO_API_TOKEN`). Read-only. Looks back
   7 days (Miro 2 days); re-syncs are safe.
2. **Resolve** attributes each event to a person and a project via the
   crosswalks (`/crosswalks`). Connecting Outlook registers your Microsoft
   identity automatically. Anything the crosswalks cannot place shows up in the
   **Queue** (`/queue`): map it to a project once and every event carrying that
   source re-files itself, now and in future syncs.
3. **Draft** turns a person's day into blocks with hours, confidence and an
   evidence line (never message bodies). A day never drafts past 12 hours, and
   events already confirmed are never drafted again.
4. **Confirm** on the weekly Timesheet Signals panel: Log it, or pick another
   charge, or Skip. Confirming is the approval: the time lands `approved` and is
   billable at once. Managers review exceptions weekly on Approvals (under 40h,
   over 45h, a gap day, low utilization) and can send a week back.
5. **Bill**: Invoices → Generate draft pulls confirmed billable time and
   expenses for a project and period; Push to Xero sends it as a draft. Approve,
   send, record payment and age receivables in Xero.

Admin notes:

- The Azure app registration needs `Mail.Read` in addition to `Calendars.Read`.
  Each person reconnects Outlook once after that permission is added.
- Migration `0015` adds the columns this loop relies on (`activity_event`
  ended_at / subject / counterparty / source_ref / signal_id, `signal`
  learn_hints). Run `npm run db:migrate` against production before deploying.
- Import (`/import`) is off the nav but still available for one-time loads.

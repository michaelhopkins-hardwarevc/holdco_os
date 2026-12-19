-- Money privacy at the database (operator ruling, December 3, 2026): only an
-- owner or admin of an entity can read that entity's rates and dollar amounts.
--
-- Until now the rule lived in the app alone. Every login shares the one
-- Postgres role `authenticated`, and 0001 granted it SELECT on whole tables,
-- so any member could read a rate straight from the Supabase REST API with
-- their own session token. Row-level security filters rows, not columns.
--
-- Three parts:
--   1. app_money_entity_ids(): the entities where the caller is owner or admin.
--   2. Shared tables (hours and names next to rates and dollars): the login
--      role loses the money columns. Money is read through "<table>_money"
--      views that only return rows for the caller's money entities.
--   3. Money-only tables: the read policy moves from "member" to "owner or
--      admin".
--
-- The role list below must match MONEY_ROLE_NAMES in src/lib/access.ts.
-- src/db/money-privacy.test.ts fails if the two drift.

create or replace function public.app_money_entity_ids()
returns setof uuid
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select entity_id from public.membership
  where user_id = public.app_current_user_id()
    and deleted_at is null
    and role in ('owner', 'admin')
$$;
--> statement-breakpoint

-- 2. Shared tables ------------------------------------------------------------
--
-- Column grants are an allow list: a column added later is NOT readable by a
-- login until a migration grants it. That is deliberate. The same test fails
-- with the table and column name when a grant is missing.
--
-- `anon` is revoked too. Supabase's default privileges can hand new tables to
-- it, and it should never have had these.

revoke select on public.resource from anon, authenticated;
--> statement-breakpoint
grant select (
  id, organization_id, entity_id, user_id, name, title, target_utilization,
  status, created_at, updated_at, created_by, updated_by, deleted_at
) on public.resource to authenticated;
--> statement-breakpoint

revoke select on public.time_entry from anon, authenticated;
--> statement-breakpoint
grant select (
  id, organization_id, entity_id, resource_id, work_date, charge_type,
  project_id, phase_id, indirect_code_id, hours, billable, notes, status,
  invoice_id, created_at, updated_at, created_by, updated_by, deleted_at
) on public.time_entry to authenticated;
--> statement-breakpoint

revoke select on public.assignment from anon, authenticated;
--> statement-breakpoint
grant select (
  id, organization_id, entity_id, resource_id, project_id, phase_id,
  week_start, expected_hours, billable, scope_ref, created_at, updated_at,
  created_by, updated_by, deleted_at
) on public.assignment to authenticated;
--> statement-breakpoint

revoke select on public.project from anon, authenticated;
--> statement-breakpoint
grant select (
  id, organization_id, entity_id, client_id, code, name, type, status,
  start_date, end_date, project_manager_id, notes, created_at, updated_at,
  created_by, updated_by, deleted_at
) on public.project to authenticated;
--> statement-breakpoint

revoke select on public.phase from anon, authenticated;
--> statement-breakpoint
grant select (
  id, organization_id, entity_id, project_id, name, code, budget_hours,
  sort_order, created_at, updated_at, created_by, updated_by, deleted_at
) on public.phase to authenticated;
--> statement-breakpoint

-- The money views. Each runs with its owner's rights on the base table, which
-- is the point: the login role cannot read the money columns itself, so the
-- view's WHERE clause is the only door. (Supabase's advisor reports these as
-- "security definer views". That is intended here.)
--
-- A row is returned when either:
--   * the caller could read the column directly anyway (the server's own
--     connection, which writes invoices and runs the tests), or
--   * the caller is owner or admin of the row's entity.
-- The first test means one loader works on both connections, instead of
-- silently returning blanks on the server's connection.
--
-- security_barrier stops a caller's own filter from running before the WHERE
-- clause and leaking a hidden row through an error message.
--
-- A simple view is writable by default, with the owner's rights. So every
-- privilege is revoked first and only SELECT is handed back.

create view public.resource_money with (security_barrier = true) as
  select r.id, r.entity_id, r.bill_rate, r.cost_rate
  from public.resource r
  where has_column_privilege('public.resource', 'bill_rate', 'select')
     or r.entity_id in (select public.app_money_entity_ids());
--> statement-breakpoint
revoke all on public.resource_money from public, anon, authenticated;
--> statement-breakpoint
grant select on public.resource_money to authenticated;
--> statement-breakpoint

create view public.time_entry_money with (security_barrier = true) as
  select t.id, t.entity_id, t.bill_rate, t.cost_rate, t.billable_amount,
         t.cost_amount
  from public.time_entry t
  where has_column_privilege('public.time_entry', 'bill_rate', 'select')
     or t.entity_id in (select public.app_money_entity_ids());
--> statement-breakpoint
revoke all on public.time_entry_money from public, anon, authenticated;
--> statement-breakpoint
grant select on public.time_entry_money to authenticated;
--> statement-breakpoint

create view public.assignment_money with (security_barrier = true) as
  select a.id, a.entity_id, a.bill_rate, a.expected_value
  from public.assignment a
  where has_column_privilege('public.assignment', 'bill_rate', 'select')
     or a.entity_id in (select public.app_money_entity_ids());
--> statement-breakpoint
revoke all on public.assignment_money from public, anon, authenticated;
--> statement-breakpoint
grant select on public.assignment_money to authenticated;
--> statement-breakpoint

create view public.project_money with (security_barrier = true) as
  select p.id, p.entity_id, p.contract_value
  from public.project p
  where has_column_privilege('public.project', 'contract_value', 'select')
     or p.entity_id in (select public.app_money_entity_ids());
--> statement-breakpoint
revoke all on public.project_money from public, anon, authenticated;
--> statement-breakpoint
grant select on public.project_money to authenticated;
--> statement-breakpoint

create view public.phase_money with (security_barrier = true) as
  select ph.id, ph.entity_id, ph.budget_amount
  from public.phase ph
  where has_column_privilege('public.phase', 'budget_amount', 'select')
     or ph.entity_id in (select public.app_money_entity_ids());
--> statement-breakpoint
revoke all on public.phase_money from public, anon, authenticated;
--> statement-breakpoint
grant select on public.phase_money to authenticated;
--> statement-breakpoint

-- 3. Money-only tables ---------------------------------------------------------
--
-- Nothing in these rows is for a non-admin, so the row policy itself carries
-- the rule. The app already answers 404 on these pages for everyone else.

alter policy "invoice_select_authenticated" on public.invoice
  using (entity_id in (select public.app_money_entity_ids()));
--> statement-breakpoint

alter policy "invoice_line_select_authenticated" on public.invoice_line
  using (entity_id in (select public.app_money_entity_ids()));
--> statement-breakpoint

alter policy "payment_select_authenticated" on public.payment
  using (entity_id in (select public.app_money_entity_ids()));
--> statement-breakpoint

alter policy "expense_select_authenticated" on public.expense
  using (entity_id in (select public.app_money_entity_ids()));
--> statement-breakpoint

alter policy "rate_override_select_authenticated" on public.rate_override
  using (entity_id in (select public.app_money_entity_ids()));

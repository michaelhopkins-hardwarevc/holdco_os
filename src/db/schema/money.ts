import { integer, pgView, uuid } from "drizzle-orm/pg-core";

// ---------------------------------------------------------------------------
// The money views (migration 0022_money_privacy.sql).
//
// Only an owner or admin of an entity may read its rates and dollar amounts.
// The login role cannot select those columns from resource, time_entry,
// assignment, project or phase at all. A read that needs them left-joins the
// matching view on `id`. The view returns a row only where the caller is owner
// or admin of the row's entity, so everyone else gets null for the money and
// the rest of the row as usual.
//
// The server's own connection (writes, jobs, tests) sees every row through
// the views, so one loader serves both connections.
//
// The views are created by the migration, not by drizzle-kit: `.existing()`
// tells it to leave them alone. Keep the column lists here in step with the
// migration.
// ---------------------------------------------------------------------------

export const resourceMoney = pgView("resource_money", {
  id: uuid("id").notNull(),
  entityId: uuid("entity_id").notNull(),
  billRate: integer("bill_rate").notNull(),
  costRate: integer("cost_rate").notNull(),
}).existing();

export const timeEntryMoney = pgView("time_entry_money", {
  id: uuid("id").notNull(),
  entityId: uuid("entity_id").notNull(),
  billRate: integer("bill_rate").notNull(),
  costRate: integer("cost_rate").notNull(),
  billableAmount: integer("billable_amount").notNull(),
  costAmount: integer("cost_amount").notNull(),
}).existing();

export const assignmentMoney = pgView("assignment_money", {
  id: uuid("id").notNull(),
  entityId: uuid("entity_id").notNull(),
  billRate: integer("bill_rate").notNull(),
  expectedValue: integer("expected_value").notNull(),
}).existing();

export const projectMoney = pgView("project_money", {
  id: uuid("id").notNull(),
  entityId: uuid("entity_id").notNull(),
  contractValue: integer("contract_value"),
}).existing();

export const phaseMoney = pgView("phase_money", {
  id: uuid("id").notNull(),
  entityId: uuid("entity_id").notNull(),
  budgetAmount: integer("budget_amount"),
}).existing();

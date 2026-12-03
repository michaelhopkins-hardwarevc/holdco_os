import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  integer,
  numeric,
  pgTable,
  text,
  unique,
  uuid,
} from "drizzle-orm/pg-core";
import { auditColumns } from "./_shared";
import { entity, organization } from "./core";
import { phase, project, resource } from "./phase1";

// ---------------------------------------------------------------------------
// Time tracker MVP: the plan side of plan-versus-actual.
//
// One row says "this person is expected to put this many hours on this program
// phase in this week". The expected hours come from the scope or plan the
// manager is reading (scope_ref names it). The person then logs actual time
// against it on the timesheet, and the weekly export carries both.
//
// Hours are normalized to value at the moment of assignment: bill_rate is a
// snapshot of the person's rate, and expected_value = expected_hours x
// bill_rate (cents). A later rate change does not rewrite a past week's plan.
// ---------------------------------------------------------------------------
export const assignment = pgTable(
  "assignment",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organization.id),
    entityId: uuid("entity_id")
      .notNull()
      .references(() => entity.id),
    resourceId: uuid("resource_id")
      .notNull()
      .references(() => resource.id),
    projectId: uuid("project_id")
      .notNull()
      .references(() => project.id),
    phaseId: uuid("phase_id")
      .notNull()
      .references(() => phase.id),
    // The Monday that starts the week (weeks are Monday to Sunday, as on the
    // timesheet).
    weekStart: date("week_start").notNull(),
    expectedHours: numeric("expected_hours", {
      precision: 6,
      scale: 2,
    }).notNull(),
    billable: boolean("billable").notNull().default(true),
    // Cents per hour, snapshotted from the resource when the plan is written.
    billRate: integer("bill_rate").notNull().default(0),
    // Cents. expected_hours x bill_rate, for billable and non-billable alike
    // (the "standard value" of the planned hours).
    expectedValue: integer("expected_value").notNull().default(0),
    // Where the expectation came from: the SOW line, plan item or deliverable.
    scopeRef: text("scope_ref"),
    ...auditColumns(),
  },
  (t) => [
    unique("assignment_week_line_unique").on(
      t.entityId,
      t.resourceId,
      t.projectId,
      t.phaseId,
      t.weekStart,
    ),
    check("assignment_hours_nonneg", sql`${t.expectedHours} >= 0`),
    check(
      "assignment_week_starts_monday",
      sql`extract(isodow from ${t.weekStart}) = 1`,
    ),
  ],
).enableRLS();

import { randomUUID } from "node:crypto";
import {
  assignment,
  client,
  entity,
  expense,
  invoice,
  invoiceLine,
  membership,
  type membershipRole,
  payment,
  phase,
  project,
  rateOverride,
  resource,
  timeEntry,
  user,
} from "./schema";
import type { TestDb } from "./test-helpers";

// Test fixture for the money-privacy tests: members with a given role, and an
// entity with one row in every table that carries a rate or a dollar amount.
// Written through the server's own connection, which row-level security and
// the column grants do not restrict.

type Db = TestDb["db"];
type Role = (typeof membershipRole.enumValues)[number];

/** A login with `role` in each of `entityIds`. */
export async function addMember(
  db: Db,
  orgId: string,
  role: Role,
  entityIds: string[],
) {
  const authId = randomUUID();
  const [u] = await db
    .insert(user)
    .values({
      organizationId: orgId,
      email: `${role}-${authId}@example.com`,
      name: role,
      authId,
    })
    .returning();
  await db.insert(membership).values(
    entityIds.map((entityId) => ({
      organizationId: orgId,
      entityId,
      userId: u.id,
      role,
    })),
  );
  return { authId, userId: u.id };
}

// The fixture's fixed numbers, so tests state expectations without arithmetic.
export const FIXTURE = {
  week: "2026-11-30", // a Monday
  costRate: 9000,
  hours: 4,
  costAmount: 36000,
  expectedHours: 8,
  contractValue: 500000,
  budgetAmount: 300000,
  expenseAmount: 12345,
  invoiceTotal: 90000,
} as const;

/** One entity with a row in every table that carries money. `rate` (cents per
 *  hour) differs per entity so a test can tell whose numbers it is reading.
 *  The time entry is approved, billable and not invoiced, so it counts as WIP. */
export async function seedMoneyEntity(
  db: Db,
  orgId: string,
  name: string,
  rate: number,
) {
  const base = { organizationId: orgId };
  const [ent] = await db
    .insert(entity)
    .values({ ...base, name, type: "services" })
    .returning();
  const scoped = { ...base, entityId: ent.id };
  const [cli] = await db
    .insert(client)
    .values({ ...scoped, name: `${name} client` })
    .returning();
  const [proj] = await db
    .insert(project)
    .values({
      ...scoped,
      clientId: cli.id,
      code: "P1",
      name: `${name} project`,
      type: "fixed_fee",
      contractValue: FIXTURE.contractValue,
    })
    .returning();
  const [ph] = await db
    .insert(phase)
    .values({
      ...scoped,
      projectId: proj.id,
      name: "Design",
      budgetHours: "20",
      budgetAmount: FIXTURE.budgetAmount,
    })
    .returning();
  const [res] = await db
    .insert(resource)
    .values({
      ...scoped,
      name: `${name} person`,
      billRate: rate,
      costRate: FIXTURE.costRate,
    })
    .returning();
  await db.insert(timeEntry).values({
    ...scoped,
    resourceId: res.id,
    workDate: FIXTURE.week,
    chargeType: "project",
    projectId: proj.id,
    phaseId: ph.id,
    hours: String(FIXTURE.hours),
    billable: true,
    status: "approved",
    billRate: rate,
    costRate: FIXTURE.costRate,
    billableAmount: rate * FIXTURE.hours,
    costAmount: FIXTURE.costAmount,
  });
  await db.insert(assignment).values({
    ...scoped,
    resourceId: res.id,
    projectId: proj.id,
    phaseId: ph.id,
    weekStart: FIXTURE.week,
    expectedHours: String(FIXTURE.expectedHours),
    billRate: rate,
    expectedValue: rate * FIXTURE.expectedHours,
  });
  await db.insert(expense).values({
    ...scoped,
    resourceId: res.id,
    projectId: proj.id,
    expenseDate: FIXTURE.week,
    amount: FIXTURE.expenseAmount,
  });
  const [inv] = await db
    .insert(invoice)
    .values({
      ...scoped,
      clientId: cli.id,
      projectId: proj.id,
      number: "INV-1",
      total: FIXTURE.invoiceTotal,
    })
    .returning();
  await db.insert(invoiceLine).values({
    ...scoped,
    invoiceId: inv.id,
    source: "time",
    rate,
    amount: FIXTURE.invoiceTotal,
  });
  await db.insert(payment).values({
    ...scoped,
    invoiceId: inv.id,
    paymentDate: "2026-12-01",
    amount: FIXTURE.invoiceTotal,
  });
  await db.insert(rateOverride).values({ ...scoped, billRate: rate });
  return { ent, cli, proj, ph, res, inv };
}

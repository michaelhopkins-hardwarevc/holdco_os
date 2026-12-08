// @vitest-environment node
import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { addMember, FIXTURE, seedMoneyEntity } from "@/db/money-fixture";
import { applyUserContext } from "@/db/rls";
import { organization, resource } from "@/db/schema";
import { createTestDb, type TestDb } from "@/db/test-helpers";
import {
  listAssignmentsForWeek,
  listWeekActuals,
  weeklyTimeRows,
} from "@/lib/assignments-db";
import { computeWip } from "@/lib/invoicing-db";
import {
  getInvoice,
  getProject,
  getResource,
  getResourceForUser,
  getWeekEntries,
  listEntityPhases,
  listExpenses,
  listInvoiceLines,
  listInvoices,
  listPayments,
  listPhases,
  listProjects,
  listResources,
  listReviewEntries,
  listSubmittedEntries,
  listTimeEntries,
  type QueryDb,
} from "@/lib/queries";
import {
  firmDashboard,
  openWipByClient,
  projectProfitability,
  utilizationByResource,
} from "@/lib/reports-db";

// The database now refuses a rate or dollar column to every login (see
// src/db/money-privacy.test.ts). These tests run the loaders the pages call,
// as a staff member and as an owner, in the same role and JWT context the app
// uses. They prove two things: a staff member's pages still load and carry
// hours and names but no money, and an owner still gets every number.
let pg: TestDb["pg"];
let db: TestDb["db"];

beforeEach(async () => {
  ({ pg, db } = await createTestDb());
});

afterEach(async () => {
  await pg.close();
});

const RATE = 22500; // cents per hour
const BILLABLE = 90000; // RATE x 4 hours
const EXPECTED_VALUE = 180000; // RATE x 8 planned hours
const WEEK_END = "2026-12-06";

async function setup() {
  const [org] = await db
    .insert(organization)
    .values({ name: "Org", slug: "org" })
    .returning();
  const a = await seedMoneyEntity(db, org.id, "A", RATE);
  const owner = await addMember(db, org.id, "owner", [a.ent.id]);
  const staff = await addMember(db, org.id, "staff", [a.ent.id]);
  // The seeded person is the staff member, so "my timesheet" finds them.
  await db
    .update(resource)
    .set({ userId: staff.userId })
    .where(eq(resource.id, a.res.id));
  return { ...a, entityId: a.ent.id, owner, staff };
}

function as<T>(authId: string, fn: (tx: QueryDb) => Promise<T>): Promise<T> {
  return db.transaction(async (tx) => {
    await applyUserContext(tx, authId);
    return fn(tx as unknown as QueryDb);
  });
}

describe("loaders under the database money rule", () => {
  it("people: a staff member gets the person, not the rates", async () => {
    const s = await setup();
    const load = (authId: string) =>
      as(authId, async (tx) => ({
        list: await listResources(tx, s.entityId, { activeOnly: true }),
        one: await getResource(tx, s.entityId, s.res.id),
        mine: await getResourceForUser(tx, s.entityId, s.staff.userId),
      }));

    const staff = await load(s.staff.authId);
    for (const rows of [staff.list, staff.one, staff.mine]) {
      expect(rows).toHaveLength(1);
      expect(rows[0]).toMatchObject({
        id: s.res.id,
        name: "A person",
        status: "active",
        billRate: null,
        costRate: null,
      });
    }

    const owner = await load(s.owner.authId);
    for (const rows of [owner.list, owner.one, owner.mine]) {
      expect(rows[0]).toMatchObject({
        name: "A person",
        billRate: RATE,
        costRate: FIXTURE.costRate,
      });
    }
  });

  it("projects and phases: names and hour budgets, no contract value or dollar budget", async () => {
    const s = await setup();
    const load = (authId: string) =>
      as(authId, async (tx) => ({
        list: await listProjects(tx, s.entityId, { openOnly: true }),
        one: await getProject(tx, s.entityId, s.proj.id),
        phases: await listPhases(tx, s.entityId, s.proj.id),
        phaseNames: await listEntityPhases(tx, s.entityId),
      }));

    const staff = await load(s.staff.authId);
    expect(staff.list).toEqual([
      expect.objectContaining({
        code: "P1",
        name: "A project",
        clientName: "A client",
        contractValue: null,
      }),
    ]);
    expect(staff.one[0]).toMatchObject({
      id: s.proj.id,
      code: "P1",
      type: "fixed_fee",
      contractValue: null,
    });
    expect(staff.phases[0]).toMatchObject({
      name: "Design",
      budgetHours: "20.00",
      budgetAmount: null,
    });
    expect(staff.phaseNames).toHaveLength(1);

    const owner = await load(s.owner.authId);
    expect(owner.list[0].contractValue).toBe(FIXTURE.contractValue);
    expect(owner.one[0].contractValue).toBe(FIXTURE.contractValue);
    expect(owner.phases[0].budgetAmount).toBe(FIXTURE.budgetAmount);
  });

  it("timesheet: a staff member's week loads with hours and no amounts", async () => {
    const s = await setup();
    const load = (authId: string) =>
      as(authId, async (tx) => ({
        entries: await getWeekEntries(
          tx,
          s.entityId,
          s.res.id,
          FIXTURE.week,
          WEEK_END,
        ),
        plan: await listAssignmentsForWeek(
          tx,
          s.entityId,
          FIXTURE.week,
          s.res.id,
        ),
        actuals: await listWeekActuals(tx, s.entityId, FIXTURE.week),
        submitted: await listSubmittedEntries(tx, s.entityId),
        review: await listReviewEntries(tx, s.entityId, FIXTURE.week),
        all: await listTimeEntries(tx, s.entityId),
      }));

    const staff = await load(s.staff.authId);
    expect(staff.entries).toEqual([
      expect.objectContaining({
        hours: "4.00",
        projectCode: "P1",
        phaseName: "Design",
        billable: true,
        billRate: null,
        costRate: null,
        billableAmount: null,
        costAmount: null,
      }),
    ]);
    expect(staff.plan).toEqual([
      expect.objectContaining({
        resourceName: "A person",
        expectedHours: "8.00",
        phaseBudgetHours: "20.00",
        billRate: null,
        expectedValue: null,
      }),
    ]);
    expect(staff.actuals).toEqual([
      expect.objectContaining({
        hours: "4.00",
        projectCode: "P1",
        billRate: null,
        billableAmount: null,
      }),
    ]);
    expect(staff.review).toHaveLength(1);
    expect(staff.submitted).toEqual([]);
    expect(staff.all).toEqual([
      expect.objectContaining({
        hours: "4.00",
        resourceName: "A person",
        billRate: null,
        billableAmount: null,
        costAmount: null,
      }),
    ]);

    const owner = await load(s.owner.authId);
    expect(owner.entries[0]).toMatchObject({
      billRate: RATE,
      costRate: FIXTURE.costRate,
      billableAmount: BILLABLE,
      costAmount: FIXTURE.costAmount,
    });
    expect(owner.plan[0]).toMatchObject({
      billRate: RATE,
      expectedValue: EXPECTED_VALUE,
    });
    expect(owner.actuals[0]).toMatchObject({
      billRate: RATE,
      billableAmount: BILLABLE,
    });
    expect(owner.all[0]).toMatchObject({
      billRate: RATE,
      billableAmount: BILLABLE,
      costAmount: FIXTURE.costAmount,
    });
  });

  it("reports: hours for everyone, dollars for the owner only", async () => {
    const s = await setup();
    const range = { from: FIXTURE.week, to: WEEK_END };
    const load = (authId: string) =>
      as(authId, async (tx) => ({
        profit: await projectProfitability(tx, s.entityId),
        wipByClient: await openWipByClient(tx, s.entityId),
        dash: await firmDashboard(tx, s.entityId, range, "2026-12-03"),
        util: await utilizationByResource(tx, s.entityId, range),
        wip: await computeWip(tx, s.entityId),
      }));

    const staff = await load(s.staff.authId);
    expect(staff.profit).toEqual([
      expect.objectContaining({
        code: "P1",
        actualHours: 4,
        budgetHours: 20,
        contractValue: null,
        billableValue: 0,
        cost: 0,
        wip: 0,
        pctFeeUsed: null,
      }),
    ]);
    expect(staff.profit[0].phases[0]).toMatchObject({
      phaseName: "Design",
      actualHours: 4,
      budgetAmount: null,
      billableValue: 0,
    });
    expect(staff.wipByClient).toEqual({});
    expect(staff.dash).toMatchObject({
      totalHours: 4,
      billableHours: 4,
      utilizationPct: 100,
      billable: 0,
      cost: 0,
      wip: 0,
      arOutstanding: 0,
    });
    expect(staff.util[0]).toMatchObject({ billableHours: 4, totalHours: 4 });
    expect(staff.wip).toEqual({ time: 0, expense: 0, total: 0 });

    const owner = await load(s.owner.authId);
    expect(owner.profit[0]).toMatchObject({
      actualHours: 4,
      contractValue: FIXTURE.contractValue,
      billableValue: BILLABLE,
      cost: FIXTURE.costAmount,
      margin: 54000,
      wip: BILLABLE,
      pctFeeUsed: 18,
    });
    expect(owner.profit[0].phases[0].budgetAmount).toBe(FIXTURE.budgetAmount);
    expect(owner.wipByClient).toEqual({ [s.cli.id]: BILLABLE });
    expect(owner.dash).toMatchObject({
      totalHours: 4,
      billable: BILLABLE,
      cost: FIXTURE.costAmount,
      wipTime: BILLABLE,
    });
    expect(owner.wip.time).toBe(BILLABLE);
  });

  it("invoices and expenses: nothing for a staff member, everything for the owner", async () => {
    const s = await setup();
    const load = (authId: string) =>
      as(authId, async (tx) => ({
        expenses: await listExpenses(tx, s.entityId),
        invoices: await listInvoices(tx, s.entityId),
        invoice: await getInvoice(tx, s.entityId, s.inv.id),
        lines: await listInvoiceLines(tx, s.inv.id),
        payments: await listPayments(tx, s.inv.id),
      }));

    expect(await load(s.staff.authId)).toEqual({
      expenses: [],
      invoices: [],
      invoice: [],
      lines: [],
      payments: [],
    });

    const owner = await load(s.owner.authId);
    expect(owner.expenses[0]).toMatchObject({
      amount: FIXTURE.expenseAmount,
      projectCode: "P1",
    });
    expect(owner.invoices[0]).toMatchObject({
      number: "INV-1",
      total: FIXTURE.invoiceTotal,
      projectCode: "P1",
    });
    expect(owner.invoice[0].total).toBe(FIXTURE.invoiceTotal);
    expect(owner.lines[0]).toMatchObject({
      rate: RATE,
      amount: FIXTURE.invoiceTotal,
    });
    expect(owner.payments[0].amount).toBe(FIXTURE.invoiceTotal);
  });

  it("the weekly file: an owner's export carries rates and values", async () => {
    const s = await setup();
    const rows = await as(s.owner.authId, (tx) =>
      weeklyTimeRows(tx, s.entityId, FIXTURE.week),
    );
    expect(rows).toEqual([
      expect.objectContaining({
        rowType: "actual",
        hours: 4,
        billRate: RATE,
        standardValue: BILLABLE,
        billableValue: BILLABLE,
      }),
      expect.objectContaining({
        rowType: "expected",
        hours: 8,
        billRate: RATE,
        standardValue: EXPECTED_VALUE,
        billableValue: EXPECTED_VALUE,
      }),
    ]);
  });

  it("the server's own connection reads the same numbers through the same loaders", async () => {
    const s = await setup();
    const tx = db as unknown as QueryDb;
    expect((await listResources(tx, s.entityId))[0].billRate).toBe(RATE);
    expect((await projectProfitability(tx, s.entityId))[0].billableValue).toBe(
      BILLABLE,
    );
    expect((await computeWip(tx, s.entityId)).time).toBe(BILLABLE);
  });
});

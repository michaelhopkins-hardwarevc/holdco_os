// @vitest-environment node
import { getTableColumns, getTableName, sql, type SQL } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { canSeeMoney } from "@/lib/access";
import { applyUserContext } from "./rls";
import { addMember, seedMoneyEntity } from "./money-fixture";
import {
  assignment,
  membership,
  membershipRole,
  organization,
  phase,
  project,
  resource,
  timeEntry,
} from "./schema";
import { createTestDb, type TestDb } from "./test-helpers";

// The money rule, enforced by the database (December 2026): only an owner or
// admin of an entity can read that entity's rates and dollar amounts. Everyone
// signs in as the same Postgres role, so the rule cannot rest on the app
// hiding a column. These tests talk to the database the way a member's own
// session would (same role, same JWT claim), with raw SQL, and prove what
// comes back.
let pg: TestDb["pg"];
let db: TestDb["db"];

beforeEach(async () => {
  ({ pg, db } = await createTestDb());
});

afterEach(async () => {
  await pg.close();
});

// The rate and dollar columns that sit next to hours and names.
const SHARED_TABLES: { table: PgTable; money: string[] }[] = [
  { table: resource, money: ["bill_rate", "cost_rate"] },
  {
    table: timeEntry,
    money: ["bill_rate", "cost_rate", "billable_amount", "cost_amount"],
  },
  { table: assignment, money: ["bill_rate", "expected_value"] },
  { table: project, money: ["contract_value"] },
  { table: phase, money: ["budget_amount"] },
];

// Tables that hold nothing a non-admin needs.
const MONEY_ONLY_TABLES = [
  "invoice",
  "invoice_line",
  "payment",
  "expense",
  "rate_override",
];

type Row = Record<string, unknown>;

/** Run one statement as a signed-in member. A fresh transaction each time: a
 *  refused statement aborts the transaction it ran in. */
async function asUser(authId: string, query: SQL): Promise<Row[]> {
  return db.transaction(async (tx) => {
    await applyUserContext(tx, authId);
    const res = await tx.execute(query);
    return res.rows as Row[];
  });
}

/** The statement must be refused by Postgres itself. Drizzle wraps the driver
 *  error, so the reason is on its `cause`. */
async function expectDenied(attempt: Promise<unknown>, label?: string) {
  const err = await attempt.then(
    () => null,
    (e: unknown) => e as Error & { cause?: Error },
  );
  expect(err, label).not.toBeNull();
  expect(err?.cause?.message ?? err?.message, label).toMatch(
    /permission denied/,
  );
}

async function setup() {
  const [org] = await db
    .insert(organization)
    .values({ name: "Org", slug: "org" })
    .returning();
  const { ent: entA } = await seedMoneyEntity(db, org.id, "A", 22500);
  const { ent: entB } = await seedMoneyEntity(db, org.id, "B", 30000);
  const owner = await addMember(db, org.id, "owner", [entA.id]);
  const staff = await addMember(db, org.id, "staff", [entA.id]);
  return { org, entA, entB, owner, staff };
}

describe("money columns on the shared tables", () => {
  it("no signed-in member can select a rate or dollar column directly", async () => {
    const s = await setup();
    for (const who of [s.staff, s.owner]) {
      for (const { table, money } of SHARED_TABLES) {
        for (const column of money) {
          await expectDenied(
            asUser(
              who.authId,
              sql`select ${sql.identifier(column)} from public.${sql.identifier(getTableName(table))}`,
            ),
            `${getTableName(table)}.${column}`,
          );
        }
      }
    }
  });

  it("select * is refused, because it names the money columns", async () => {
    const s = await setup();
    for (const { table } of SHARED_TABLES) {
      await expectDenied(
        asUser(
          s.staff.authId,
          sql`select * from public.${sql.identifier(getTableName(table))}`,
        ),
        getTableName(table),
      );
    }
  });

  it("a staff member still reads every other column of their entity's rows", async () => {
    const s = await setup();
    for (const { table, money } of SHARED_TABLES) {
      const others = Object.values(getTableColumns(table))
        .map((c) => c.name)
        .filter((name) => !money.includes(name));
      const rows = await asUser(
        s.staff.authId,
        sql`select ${sql.join(
          others.map((c) => sql.identifier(c)),
          sql`, `,
        )} from public.${sql.identifier(getTableName(table))}`,
      );
      expect(rows, getTableName(table)).toHaveLength(1);
      expect(rows[0].entity_id).toBe(s.entA.id);
    }
  });

  it("exactly the non-money columns are granted, so a new column is a decision", async () => {
    await setup();
    for (const { table, money } of SHARED_TABLES) {
      const name = getTableName(table);
      const res = await db.execute(sql`
        select column_name from information_schema.column_privileges
        where table_schema = 'public' and table_name = ${name}
          and grantee = 'authenticated' and privilege_type = 'SELECT'`);
      const granted = (res.rows as Row[]).map((r) => r.column_name).sort();
      const expected = Object.values(getTableColumns(table))
        .map((c) => c.name)
        .filter((c) => !money.includes(c))
        .sort();
      expect(granted, name).toEqual(expected);
    }
  });
});

describe("the money views", () => {
  it("an owner reads their entity's rates and dollars", async () => {
    const s = await setup();
    const read = (view: string, columns: string[]) =>
      asUser(
        s.owner.authId,
        sql`select ${sql.join(
          columns.map((c) => sql.identifier(c)),
          sql`, `,
        )} from public.${sql.identifier(view)}`,
      );

    expect(await read("resource_money", ["bill_rate", "cost_rate"])).toEqual([
      { bill_rate: 22500, cost_rate: 9000 },
    ]);
    expect(
      await read("time_entry_money", [
        "bill_rate",
        "cost_rate",
        "billable_amount",
        "cost_amount",
      ]),
    ).toEqual([
      {
        bill_rate: 22500,
        cost_rate: 9000,
        billable_amount: 90000,
        cost_amount: 36000,
      },
    ]);
    expect(
      await read("assignment_money", ["bill_rate", "expected_value"]),
    ).toEqual([{ bill_rate: 22500, expected_value: 180000 }]);
    expect(await read("project_money", ["contract_value"])).toEqual([
      { contract_value: 500000 },
    ]);
    expect(await read("phase_money", ["budget_amount"])).toEqual([
      { budget_amount: 300000 },
    ]);
  });

  it("a staff member gets no rows from any money view", async () => {
    const s = await setup();
    for (const { table } of SHARED_TABLES) {
      const view = `${getTableName(table)}_money`;
      expect(
        await asUser(
          s.staff.authId,
          sql`select * from public.${sql.identifier(view)}`,
        ),
        view,
      ).toEqual([]);
    }
  });

  it("the database and the app agree on which roles see money", async () => {
    const s = await setup();
    for (const role of membershipRole.enumValues) {
      const member = await addMember(db, s.org.id, role, [s.entA.id]);
      const rows = await asUser(
        member.authId,
        sql`select bill_rate from public.resource_money`,
      );
      expect(rows.length > 0, role).toBe(canSeeMoney(role));
    }
  });

  it("the rule is per entity: admin in one, staff in another", async () => {
    const s = await setup();
    const mixed = await addMember(db, s.org.id, "admin", [s.entA.id]);
    await db.insert(membership).values({
      organizationId: s.org.id,
      entityId: s.entB.id,
      userId: mixed.userId,
      role: "staff",
    });

    // Both entities' people are visible, but only entity A's rate is.
    const people = await asUser(
      mixed.authId,
      sql`select name from public.resource order by name`,
    );
    expect(people.map((p) => p.name)).toEqual(["A person", "B person"]);
    expect(
      await asUser(
        mixed.authId,
        sql`select entity_id, bill_rate from public.resource_money`,
      ),
    ).toEqual([{ entity_id: s.entA.id, bill_rate: 22500 }]);
  });

  it("nobody writes through a money view", async () => {
    const s = await setup();
    await expectDenied(
      asUser(s.owner.authId, sql`update public.resource_money set bill_rate = 1`),
    );
    await expectDenied(
      asUser(s.owner.authId, sql`delete from public.time_entry_money`),
    );
  });

  it("a visitor who is not signed in cannot read a money view", async () => {
    await setup();
    await expectDenied(
      db.transaction(async (tx) => {
        await tx.execute(sql`set local role anon`);
        return tx.execute(sql`select * from public.resource_money`);
      }),
    );
  });

  it("the server's own connection still sees every entity's money", async () => {
    await setup();
    const res = await db.execute(
      sql`select bill_rate from public.resource_money order by bill_rate`,
    );
    expect(res.rows).toEqual([{ bill_rate: 22500 }, { bill_rate: 30000 }]);
  });
});

describe("the money-only tables", () => {
  it("a staff member reads no invoice, payment, expense or rate override", async () => {
    const s = await setup();
    for (const table of MONEY_ONLY_TABLES) {
      expect(
        await asUser(
          s.staff.authId,
          sql`select * from public.${sql.identifier(table)}`,
        ),
        table,
      ).toEqual([]);
    }
  });

  it("an owner reads their own entity's rows and nobody else's", async () => {
    const s = await setup();
    for (const table of MONEY_ONLY_TABLES) {
      const rows = await asUser(
        s.owner.authId,
        sql`select entity_id from public.${sql.identifier(table)}`,
      );
      expect(rows, table).toEqual([{ entity_id: s.entA.id }]);
    }
  });
});

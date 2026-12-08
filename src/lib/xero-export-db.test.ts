// @vitest-environment node
import { and, eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  auditLog,
  crosswalkProject,
  entity,
  invoice,
  invoiceLine,
  project,
  user,
} from "@/db/schema";
import { seed } from "@/db/seed";
import { createTestDb, type TestDb } from "@/db/test-helpers";
import {
  type AccountingProvider,
  reconcileDraftCents,
} from "@/lib/integrations/accounting";
import {
  exportInvoiceToXero,
  InvoiceReconciliationError,
} from "@/lib/xero-export-db";

let pg: TestDb["pg"];
let db: TestDb["db"];

beforeEach(async () => {
  ({ pg, db } = await createTestDb());
});
afterEach(async () => {
  await pg.close();
});

// The invoice is raised on one named seeded project. A bare "first crosswalk
// row" is whichever row Postgres hands back first, and the three seeded
// projects produce different References, so the project is always chosen by
// its code.
async function setupInvoice({
  projectCode = "P-6055",
  subtotal = 75000,
}: { projectCode?: string; subtotal?: number } = {}) {
  await seed(db);
  const [ent] = await db.select().from(entity);
  const [u] = await db.select().from(user);
  const [proj] = await db
    .select()
    .from(project)
    .where(and(eq(project.entityId, ent.id), eq(project.code, projectCode)));
  if (!proj) throw new Error(`Seed has no project ${projectCode}.`);
  const [xw] = await db
    .select()
    .from(crosswalkProject)
    .where(
      and(
        eq(crosswalkProject.entityId, ent.id),
        eq(crosswalkProject.projectId, proj.id),
      ),
    );
  if (!xw) throw new Error(`Seed has no crosswalk for ${projectCode}.`);
  const scope = { organizationId: ent.organizationId, entityId: ent.id };

  const [inv] = await db
    .insert(invoice)
    .values({
      ...scope,
      clientId: xw.clientId,
      projectId: xw.projectId,
      number: "INV-1001",
      invoiceDate: "2026-07-31",
      periodStart: "2026-07-27",
      periodEnd: "2026-07-31",
      status: "draft",
      subtotal,
      total: subtotal,
    })
    .returning();

  await db.insert(invoiceLine).values([
    {
      ...scope,
      invoiceId: inv.id,
      source: "time",
      description: "Design",
      quantity: "2.00",
      rate: 22500,
      amount: 45000,
      sortOrder: 1,
    },
    {
      ...scope,
      invoiceId: inv.id,
      source: "time",
      description: "Engineering",
      quantity: "1.50",
      rate: 20000,
      amount: 30000,
      sortOrder: 2,
    },
  ]);

  return { ent, inv, xw, actor: { orgId: ent.organizationId, actorId: u.id } };
}

function fakeProvider() {
  const calls: Parameters<AccountingProvider["createDraftInvoice"]>[0][] = [];
  const provider: AccountingProvider = {
    name: "fake",
    async createDraftInvoice(d) {
      calls.push(d);
      return { externalId: "XERO-INV-1", status: "DRAFT" };
    },
    async listTrackingOptions() {
      return [];
    },
  };
  return { provider, calls };
}

describe("exportInvoiceToXero", () => {
  it("pushes a reconciled draft, applies tracking, and records the Xero id", async () => {
    const { ent, inv, xw, actor } = await setupInvoice();
    const { provider, calls } = fakeProvider();

    const result = await exportInvoiceToXero(
      db,
      actor,
      provider,
      ent.id,
      inv.id,
    );

    expect(result).toEqual({ externalId: "XERO-INV-1", status: "DRAFT" });
    expect(calls).toHaveLength(1);
    // The pushed draft reconciles to the app invoice subtotal.
    expect(reconcileDraftCents(calls[0])).toBe(75000);
    // The Reference carries the project, because a Xero template cannot print
    // the tracking tag. The code on it is the Ajera/Xero number (the tracking
    // option), so what the client reads matches what the books are tagged
    // with. The seeded option is written "P-6055 Plow Platform", code plus
    // name, so the name is not repeated after it. The string is spelled out
    // because it is what a client reads on the invoice.
    expect(xw.xeroTrackingOption).toBe("P-6055 Plow Platform");
    expect(calls[0].reference).toBe(
      "P-6055 Plow Platform LeMans Corporation - Jul 27-31 2026",
    );
    expect(calls[0].lines).toHaveLength(2);
    expect(calls[0].lines.map((l) => l.trackingOption)).toEqual([
      "P-6055 Plow Platform",
      "P-6055 Plow Platform",
    ]);

    const [after] = await db
      .select()
      .from(invoice)
      .where(eq(invoice.id, inv.id));
    expect(after.xeroInvoiceId).toBe("XERO-INV-1");
    expect(after.xeroStatus).toBe("DRAFT");

    const audits = await db
      .select()
      .from(auditLog)
      .where(eq(auditLog.recordId, inv.id));
    expect(audits.some((a) => a.action === "xero_export")).toBe(true);
  });

  it("adds the project name to the Reference when the tracking option does not carry it", async () => {
    // P-6041 is seeded with the option "P-6041 GermPass" and the project name
    // "GermPass Development". The option does not contain the whole name, so
    // the builder keeps the name rather than lose "Development". This is the
    // state an app project is in when its name and its Xero option have
    // drifted apart; a project sync makes the two agree again.
    const { ent, inv, xw, actor } = await setupInvoice({
      projectCode: "P-6041",
    });
    const { provider, calls } = fakeProvider();

    await exportInvoiceToXero(db, actor, provider, ent.id, inv.id);

    expect(xw.xeroTrackingOption).toBe("P-6041 GermPass");
    expect(calls).toHaveLength(1);
    expect(calls[0].reference).toBe(
      "P-6041 GermPass MicroLumix (Bioscience Technologies) - GermPass Development - Jul 27-31 2026",
    );
    // The books are still tagged with the option exactly as Xero spells it.
    expect(calls[0].lines.map((l) => l.trackingOption)).toEqual([
      "P-6041 GermPass",
      "P-6041 GermPass",
    ]);
  });

  it("is idempotent — a second push returns the existing id without re-sending", async () => {
    const { ent, inv, actor } = await setupInvoice();
    const { provider, calls } = fakeProvider();
    await exportInvoiceToXero(db, actor, provider, ent.id, inv.id);
    const again = await exportInvoiceToXero(
      db,
      actor,
      provider,
      ent.id,
      inv.id,
    );
    expect(again.externalId).toBe("XERO-INV-1");
    expect(calls).toHaveLength(1); // not pushed twice
  });

  it("aborts (does not push) when the invoice does not reconcile", async () => {
    // Subtotal deliberately wrong vs the lines (which total 75000).
    const { ent, inv, actor } = await setupInvoice({ subtotal: 99999 });
    const { provider, calls } = fakeProvider();

    await expect(
      exportInvoiceToXero(db, actor, provider, ent.id, inv.id),
    ).rejects.toBeInstanceOf(InvoiceReconciliationError);
    expect(calls).toHaveLength(0);

    const [after] = await db
      .select()
      .from(invoice)
      .where(eq(invoice.id, inv.id));
    expect(after.xeroInvoiceId).toBeNull();
  });
});

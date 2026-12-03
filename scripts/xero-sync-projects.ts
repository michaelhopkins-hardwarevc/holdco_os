import { config } from "dotenv";
import { and, eq, isNull } from "drizzle-orm";
import { db } from "../src/db";
import { sourceConnection } from "../src/db/schema";
import { decryptSecret, encryptSecret } from "../src/lib/crypto";
import { xeroProvider } from "../src/lib/integrations/xero";
import { xeroOAuth } from "../src/lib/integrations/xero-oauth";
import { planProjectSync, summarizeSync } from "../src/lib/project-sync";
import { applyProjectSync, loadSyncState } from "../src/lib/project-sync-db";

// Make the app's project list match Xero's "Project" tracking category, from
// the command line. The same planner and apply step as the Sync from Xero
// screen (/projects/sync); this exists for the first backfill, where most of
// what Xero holds is finished work that should arrive closed.
//
// DRY RUN BY DEFAULT. Nothing is written to the project list without --apply.
// (The Xero token is refreshed and saved either way, as on every Xero call.)
//
//   npm run xero:projects
//   npm run xero:projects -- --active P-6040,P-6041
//   npm run xero:projects -- --active P-6040,P-6041 --apply
//
// --active  Of the projects being CREATED, only these numbers arrive active
//           (with a General phase). The rest arrive closed. Omit it and every
//           new project arrives active, which is what the screen does.

config({ path: ".env.local" });
config();

const argv = process.argv.slice(2);
const APPLY = argv.includes("--apply");
const ai = argv.indexOf("--active");
const ACTIVE =
  ai >= 0
    ? new Set(
        (argv[ai + 1] ?? "")
          .split(",")
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean),
      )
    : null;

async function main() {
  const [conn] = await db
    .select()
    .from(sourceConnection)
    .where(
      and(
        eq(sourceConnection.provider, "xero"),
        eq(sourceConnection.status, "connected"),
        isNull(sourceConnection.deletedAt),
      ),
    )
    .limit(1);
  if (!conn?.refreshToken || !conn.externalAccountId) {
    console.error(
      "No connected Xero organisation. Visit /api/connections/xero/start in the app first.",
    );
    process.exit(1);
  }

  // Decrypt and refresh fail for different reasons with different fixes.
  let stored: string;
  try {
    stored = decryptSecret(conn.refreshToken);
  } catch (e) {
    console.error(
      "\nCould not DECRYPT the stored Xero refresh token." +
        "\nTOKEN_ENCRYPTION_KEY here does not match the key the app saved it with." +
        "\nUse the same key as Vercel, or reconnect at /api/connections/xero/start.\n\n" +
        String(e),
    );
    process.exit(1);
  }
  let tokens;
  try {
    tokens = await xeroOAuth.refresh(stored);
  } catch (e) {
    console.error(
      "\nCould not REFRESH the Xero token. Xero expires a refresh token after" +
        "\n60 days unused. Reconnect at /api/connections/xero/start.\n\n" +
        String(e),
    );
    process.exit(1);
  }
  // Xero rotates the refresh token on every use, so persist the new one.
  await db
    .update(sourceConnection)
    .set({
      accessToken: encryptSecret(tokens.accessToken),
      refreshToken: encryptSecret(tokens.refreshToken || stored),
    })
    .where(eq(sourceConnection.id, conn.id));

  const options = await xeroProvider(
    tokens.accessToken,
    conn.externalAccountId,
  ).listTrackingOptions();

  const current = await loadSyncState(db, conn.entityId);
  const plan = planProjectSync({ ...current, options, activeCodes: ACTIVE });
  const s = summarizeSync(plan);

  console.log(
    `\n${APPLY ? "APPLYING" : "DRY RUN"}  Xero options ${options.length} ` +
      `(${options.filter((o) => o.status === "active").length} active)   ` +
      `app projects ${current.projects.length}\n`,
  );
  for (const a of plan) {
    if (a.kind === "ok") continue;
    if (a.kind === "create") {
      console.log(
        `  ADD    ${a.code.padEnd(9)} ${a.status.padEnd(6)} ${a.name}` +
          `   [client: ${a.client.name}${a.client.kind === "new" ? " (new)" : ""}]` +
          (a.addGeneralPhase ? "  +General phase" : ""),
      );
    } else if (a.kind === "update") {
      const was =
        a.from.code !== a.code || a.from.name !== a.name
          ? `   (was ${a.from.code} "${a.from.name}")`
          : "   (link only)";
      console.log(`  CHANGE ${a.code.padEnd(9)}        ${a.name}${was}`);
    } else if (a.kind === "close") {
      console.log(`  CLOSE  ${a.code.padEnd(9)}        ${a.name}`);
    } else {
      const label = "optionName" in a ? a.optionName : `${a.code} ${a.name}`;
      console.log(`  LOOK   ${a.kind.padEnd(15)} ${label}`);
    }
  }
  console.log(
    `\n  add ${s.create} (${s.createActive} active)   change ${s.update}   close ${s.close}   ` +
      `already right ${s.ok}   need a look ${s.needsAttention}`,
  );
  if (s.newClients.length) {
    console.log(`  new clients: ${s.newClients.join(", ")}`);
  }

  if (!APPLY) {
    console.log(
      `\n  Nothing written. Re-run with --apply to make ${s.writes} changes.\n`,
    );
    return;
  }
  const r = await applyProjectSync(
    db,
    { orgId: conn.organizationId, actorId: conn.userId },
    conn.entityId,
    plan,
  );
  console.log(
    `\n  Done. clients +${r.clientsCreated}   projects +${r.projectsCreated}   ` +
      `changed ${r.projectsUpdated}   closed ${r.projectsClosed}   phases +${r.phasesCreated}\n`,
  );
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });

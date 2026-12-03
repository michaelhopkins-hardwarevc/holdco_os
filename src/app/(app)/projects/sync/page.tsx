import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader, Panel, StatTile } from "@/components/brand";
import { applyXeroProjectSync } from "@/lib/actions/project-sync";
import { MANAGER_ROLES, requireActiveEntity } from "@/lib/auth";
import type { SyncAction } from "@/lib/project-sync";
import { previewProjectSync } from "@/lib/project-sync-service";

// Xero's "Project" tracking category is the master list of projects. This
// screen shows what the app would change to match it, and applies it. Nothing
// is written by opening the page.

type Row = {
  code: string;
  name: string;
  what: string;
  detail: string;
  tone: string;
};

function describe(a: SyncAction): Row | null {
  switch (a.kind) {
    case "ok":
      return null;
    case "create":
      return {
        code: a.code,
        name: a.name,
        what: a.status === "active" ? "Add, active" : "Add, closed",
        detail:
          (a.client.kind === "new"
            ? `New client: ${a.client.name}`
            : `Client: ${a.client.name}`) +
          (a.addGeneralPhase ? " · gets a General phase" : ""),
        tone: "text-acid",
      };
    case "update": {
      const parts = [];
      if (a.from.code !== a.code) parts.push(`number was ${a.from.code}`);
      if (a.from.name !== a.name) parts.push(`name was "${a.from.name}"`);
      return {
        code: a.code,
        name: a.name,
        what: parts.length ? "Change" : "Link",
        detail: parts.length
          ? parts.join(" · ")
          : "Stores the Xero id. Nothing visible changes.",
        tone: "text-cyan",
      };
    }
    case "close":
      return {
        code: a.code,
        name: a.name,
        what: "Close",
        detail: "Archived in Xero.",
        tone: "text-alum",
      };
    case "unparseable":
      return {
        code: "none",
        name: a.optionName,
        what: "Needs a look",
        detail:
          "No project number in the Xero name. Rename it in Xero to start with a number such as P-6042.",
        tone: "text-blaze",
      };
    case "duplicate-code":
      return {
        code: a.code,
        name: a.optionName,
        what: "Needs a look",
        detail: "Two live Xero projects share this number. Fix one in Xero.",
        tone: "text-blaze",
      };
    case "code-taken":
      return {
        code: a.code,
        name: a.optionName,
        what: "Needs a look",
        detail: "Another project in the app already holds this number.",
        tone: "text-blaze",
      };
    case "not-in-xero":
      return {
        code: a.code,
        name: a.name,
        what: "Needs a look",
        detail: "In the app but not in Xero. Add it in Xero, or close it here.",
        tone: "text-blaze",
      };
  }
}

export default async function ProjectSyncPage({
  searchParams,
}: {
  searchParams: Promise<{
    created?: string;
    changed?: string;
    closed?: string;
  }>;
}) {
  const { active } = await requireActiveEntity();
  const sp = await searchParams;
  const back = (
    <Link
      href="/projects"
      className={buttonVariants({ variant: "outline", size: "sm" })}
    >
      ← Projects
    </Link>
  );

  if (!MANAGER_ROLES.includes(active.role)) {
    return (
      <PageHeader
        eyebrow="projects"
        title="Sync from Xero"
        blurb="Only managers, admins, and owners can sync the project list."
        actions={back}
      />
    );
  }

  const preview = await previewProjectSync(active.entityId);
  const justApplied = sp.created !== undefined;

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        eyebrow="projects"
        title="Sync from Xero"
        blurb={`${active.entityName} · Xero's Project tracking category is the master list. A project's number and name come from Xero. Client, type, status, contract value, phases and budgets stay here.`}
        actions={back}
      />

      {justApplied && (
        <Panel>
          <p className="text-bone p-4 text-[14px]">
            Synced. {Number(sp.created) || 0} added, {Number(sp.changed) || 0}{" "}
            changed, {Number(sp.closed) || 0} closed.
          </p>
        </Panel>
      )}

      {preview.state === "not-connected" && (
        <Panel title="Xero is not connected">
          <p className="text-alum p-4 text-[14px]">
            Connect Xero on the{" "}
            <Link href="/connections" className="text-acid hover:underline">
              Connections
            </Link>{" "}
            page, then come back.
          </p>
        </Panel>
      )}

      {preview.state === "error" && (
        <Panel title="Could not read Xero">
          <p className="text-alum p-4 text-[14px]">
            {preview.message} If this keeps happening, reconnect Xero on the{" "}
            <Link href="/connections" className="text-acid hover:underline">
              Connections
            </Link>{" "}
            page.
          </p>
        </Panel>
      )}

      {preview.state === "ready" &&
        (() => {
          const { plan, summary: s, xeroActive } = preview;
          const rows = plan.map(describe).filter((r): r is Row => r !== null);
          return (
            <>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                <StatTile label="Projects in Xero" value={String(xeroActive)} />
                <StatTile
                  label="Already match"
                  value={String(s.ok)}
                  accent="acid"
                />
                <StatTile
                  label="To add or change"
                  value={String(s.writes)}
                  note={`${s.create} add · ${s.update} change · ${s.close} close`}
                />
                <StatTile
                  label="Need a look"
                  value={String(s.needsAttention)}
                  note="nothing is written for these"
                  accent="blaze"
                />
              </div>

              {rows.length === 0 ? (
                <Panel>
                  <p className="text-alum p-4 text-[14px]">
                    The app matches Xero. To add a project, add it to the
                    Project tracking category in Xero with a name such as{" "}
                    <span className="text-bone font-mono">
                      P-6042 Client - Job name
                    </span>
                    , then open this page again.
                  </p>
                </Panel>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Number</TableHead>
                      <TableHead>Name in Xero</TableHead>
                      <TableHead>What happens</TableHead>
                      <TableHead>Detail</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((r, i) => (
                      <TableRow key={`${r.code}-${i}`}>
                        <TableCell className="text-acid font-mono">
                          {r.code}
                        </TableCell>
                        <TableCell className="text-bone">{r.name}</TableCell>
                        <TableCell
                          className={`font-mono text-[11px] tracking-[0.08em] uppercase ${r.tone}`}
                        >
                          {r.what}
                        </TableCell>
                        <TableCell className="text-alum-2">
                          {r.detail}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}

              {s.writes > 0 && (
                <form
                  action={applyXeroProjectSync}
                  className="flex flex-wrap items-center gap-3"
                >
                  <input
                    type="hidden"
                    name="entityId"
                    value={active.entityId}
                  />
                  <Button type="submit">
                    Apply {s.writes} {s.writes === 1 ? "change" : "changes"}
                  </Button>
                  <span className="text-alum-2 text-[12px]">
                    {s.createActive > 0
                      ? `${s.createActive} new ${s.createActive === 1 ? "project arrives" : "projects arrive"} active with one General phase. `
                      : ""}
                    {s.newClients.length > 0
                      ? `New clients: ${s.newClients.join(", ")}. `
                      : ""}
                    Time, phases and plans stay attached to their project.
                  </span>
                </form>
              )}
            </>
          );
        })()}
    </div>
  );
}

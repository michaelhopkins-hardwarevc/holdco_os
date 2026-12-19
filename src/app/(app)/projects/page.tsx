import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/brand";
import { ExportCsvButton } from "@/components/export-csv-button";
import { runWithUser } from "@/db/rls";
import { canSeeMoney } from "@/lib/access";
import { MANAGER_ROLES, requireActiveEntity } from "@/lib/auth";
import { formatCents } from "@/lib/money";
import { projectProfitability } from "@/lib/reports-db";
import { listProjects } from "@/lib/queries";

const TYPE_LABEL: Record<string, string> = {
  time_materials: "T & M",
  fixed_fee: "FIXED FEE",
  cost_plus: "COST PLUS",
  not_to_exceed: "NOT TO EXCEED",
  internal: "INTERNAL",
};

export default async function ProjectsPage() {
  const { ctx, active } = await requireActiveEntity();
  const canManage = MANAGER_ROLES.includes(active.role);
  const showMoney = canSeeMoney(active.role);

  const { projects, profit } = await runWithUser(
    ctx.authUser.id,
    async (tx) => ({
      projects: await listProjects(tx, active.entityId),
      profit: await projectProfitability(tx, active.entityId),
    }),
  );
  const burnById = new Map(
    profit.map((p) => [
      p.projectId,
      {
        actual: p.actualHours,
        budget: p.budgetHours,
        pctFee: p.pctFeeUsed,
      },
    ]),
  );

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        eyebrow="projects"
        title="Projects"
        blurb={`${active.entityName} · engagements and their burn against budget.`}
        actions={
          <>
            {canManage && (
              <Link
                href="/projects/sync"
                className={buttonVariants({ size: "sm" })}
              >
                Sync from Xero
              </Link>
            )}
            {showMoney && (
              <ExportCsvButton type="projects" entityId={active.entityId} />
            )}
          </>
        }
      />

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Code</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-right">Burn</TableHead>
            <TableHead>Status</TableHead>
            {showMoney && (
              <TableHead className="text-right">Contract</TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.length === 0 ? (
            <TableRow>
              <TableCell colSpan={showMoney ? 7 : 6} className="text-alum-2">
                No projects yet. Use Sync from Xero to bring them in.
              </TableCell>
            </TableRow>
          ) : (
            projects.map((p) => {
              const b = burnById.get(p.id);
              const burnPct = b?.pctFee ?? null;
              return (
                <TableRow key={p.id}>
                  <TableCell>
                    <Link
                      href={`/projects/${p.id}`}
                      className="font-mono text-acid hover:underline"
                    >
                      {p.code}
                    </Link>
                  </TableCell>
                  <TableCell>{p.name}</TableCell>
                  <TableCell className="text-alum-2">{p.clientName}</TableCell>
                  <TableCell className="font-mono text-[11px] tracking-[0.08em] text-alum-2 uppercase">
                    {TYPE_LABEL[p.type] ?? p.type}
                  </TableCell>
                  <TableCell className="text-right font-mono text-[12px]">
                    {b && b.budget
                      ? `${b.actual.toFixed(0)} / ${b.budget.toFixed(0)} h`
                      : burnPct !== null
                        ? `${burnPct}%`
                        : "—"}
                  </TableCell>
                  <TableCell className="font-mono text-[11px] tracking-[0.08em] text-alum-2 uppercase">
                    {p.status}
                  </TableCell>
                  {showMoney && (
                    <TableCell className="text-right font-mono">
                      {p.type === "time_materials"
                        ? "OPEN"
                        : formatCents(p.contractValue)}
                    </TableCell>
                  )}
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      <p className="max-w-[80ch] text-[13px] text-alum-2">
        Projects come from Xero. To add one, add it to the Project tracking
        category in Xero with a name such as{" "}
        <span className="font-mono text-bone">P-6042 Client - Job name</span>
        {canManage ? ", then use Sync from Xero." : ", then ask a manager to sync."}{" "}
        Closed projects stay on this list and out of the timesheet.
      </p>
    </div>
  );
}

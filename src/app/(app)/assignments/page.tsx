import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader, Panel, StatTile } from "@/components/brand";
import { runWithUser } from "@/db/rls";
import {
  copyPlanForward,
  deleteAssignment,
  saveAssignment,
} from "@/lib/actions/assignments";
import { planVsActual } from "@/lib/assignments";
import { listAssignmentsForWeek, listWeekActuals } from "@/lib/assignments-db";
import { canSeeMoney } from "@/lib/access";
import { MANAGER_ROLES, requireActiveEntity } from "@/lib/auth";
import { formatCents } from "@/lib/money";
import {
  getResourceForUser,
  listEntityPhases,
  listProjects,
  listResources,
} from "@/lib/queries";
import { addWeeks, getWeek, toISODate } from "@/lib/timesheet";

// The weekly plan: who is expected to put how many hours on which program
// phase, what that is worth, and how the logged time compares. Managers write
// it from the scope and plan; each person answers it on their timesheet.

const hrs = (n: number) => n.toFixed(2);
const signed = (n: number) => `${n > 0 ? "+" : ""}${n.toFixed(2)}`;

export default async function AssignmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ week?: string }>;
}) {
  const { ctx, active } = await requireActiveEntity();
  const sp = await searchParams;
  const week = getWeek(sp.week ?? toISODate(new Date()));
  const isManager = MANAGER_ROLES.includes(active.role);
  // Value columns and the weekly file carry rates: owners and admins only.
  const showMoney = canSeeMoney(active.role);

  const data = await runWithUser(ctx.authUser.id, async (tx) => {
    // Staff see their own lines only. The table is entity-readable under RLS,
    // so the narrowing happens here.
    const [own] = isManager
      ? [undefined]
      : await getResourceForUser(tx, active.entityId, ctx.appUser.id);
    const onlyResource = isManager ? undefined : (own?.id ?? "none");
    return {
      plan:
        onlyResource === "none"
          ? []
          : await listAssignmentsForWeek(
              tx,
              active.entityId,
              week.start,
              onlyResource,
            ),
      actuals:
        onlyResource === "none"
          ? []
          : await listWeekActuals(
              tx,
              active.entityId,
              week.start,
              onlyResource,
            ),
      resources: isManager
        ? await listResources(tx, active.entityId, { activeOnly: true })
        : [],
      projects: isManager
        ? await listProjects(tx, active.entityId, { openOnly: true })
        : [],
      phases: isManager ? await listEntityPhases(tx, active.entityId) : [],
    };
  });

  // Rates are null from the database for anyone but an owner or admin. The
  // hour comparison does not need them, and the value columns are not shown.
  const result = planVsActual(
    data.plan.map((a) => ({
      assignmentId: a.id,
      resourceId: a.resourceId,
      projectId: a.projectId,
      phaseId: a.phaseId,
      expectedHours: Number(a.expectedHours),
      billRate: a.billRate ?? 0,
    })),
    data.actuals.map((e) => ({
      resourceId: e.resourceId,
      projectId: e.projectId,
      phaseId: e.phaseId,
      hours: Number(e.hours),
      billRate: e.billRate ?? 0,
    })),
  );
  const lineById = new Map(result.lines.map((l) => [l.assignmentId, l]));

  // Program + phase options for the planner, e.g. "P-7001 · DESIGN".
  const charges = data.projects.flatMap((p) =>
    data.phases
      .filter((ph) => ph.projectId === p.id)
      .map((ph) => ({
        value: `${p.id}:${ph.id}`,
        label: `${p.code} · ${p.name} · ${ph.name}`,
      })),
  );
  const selectClass =
    "border-line bg-carbon text-bone h-9 rounded-md border px-2 text-sm";
  const colCount = 6 + (showMoney ? 2 : 0) + (isManager ? 1 : 0);

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        eyebrow="assignments"
        title={`Plan for the week of ${week.start}`}
        blurb={`${active.entityName} · expected hours by person and program phase, set from the scope and plan, against the time logged so far. Week runs Monday ${week.start} to Sunday ${week.end}.`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/assignments?week=${addWeeks(week.start, -1)}`}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              ← Prev
            </Link>
            <Link
              href="/assignments"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              This week
            </Link>
            <Link
              href={`/assignments?week=${addWeeks(week.start, 1)}`}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Next →
            </Link>
            {showMoney && (
              <a
                href={`/api/export?type=weekly-time&entityId=${active.entityId}&week=${week.start}`}
                className={buttonVariants({ size: "sm" })}
              >
                Export week CSV
              </a>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatTile
          label="Expected hours"
          value={hrs(result.totalExpectedHours)}
        />
        <StatTile
          label="Logged against plan"
          value={hrs(result.totalActualHours)}
          note={`${signed(result.totalActualHours - result.totalExpectedHours)} h to plan`}
          accent="acid"
        />
        <StatTile
          label="Logged with no plan"
          value={hrs(result.unplannedHours)}
          note="other programs, phases and indirect time"
          accent="blaze"
        />
        {showMoney && (
          <StatTile
            label="Expected value"
            value={formatCents(result.totalExpectedValue)}
            note={`${formatCents(result.totalActualValue)} logged so far`}
          />
        )}
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Person</TableHead>
            <TableHead>Program · phase</TableHead>
            <TableHead>From the scope</TableHead>
            <TableHead className="text-right">Expected h</TableHead>
            <TableHead className="text-right">Logged h</TableHead>
            <TableHead className="text-right">Variance h</TableHead>
            {showMoney && (
              <>
                <TableHead className="text-right">Expected $</TableHead>
                <TableHead className="text-right">Logged $</TableHead>
              </>
            )}
            {isManager && <TableHead></TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.plan.length === 0 ? (
            <TableRow>
              <TableCell colSpan={colCount} className="text-alum-2">
                Nothing is planned for this week yet.
                {isManager
                  ? " Add a line below, or copy last week's plan."
                  : " Your manager sets the plan. You can still log time on the timesheet."}
              </TableCell>
            </TableRow>
          ) : (
            data.plan.map((a) => {
              const l = lineById.get(a.id)!;
              const over = l.varianceHours > 0;
              return (
                <TableRow key={a.id}>
                  <TableCell className="text-bone">{a.resourceName}</TableCell>
                  <TableCell>
                    <span className="text-acid font-mono">{a.projectCode}</span>
                    <span className="text-alum">
                      {" "}
                      · {a.projectName} · {a.phaseName}
                    </span>
                    {!a.billable && (
                      <span className="text-alum-2 ml-2 font-mono text-[10px] uppercase">
                        non-billable
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-alum-2">
                    {a.scopeRef ?? "—"}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {hrs(l.expectedHours)}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {hrs(l.actualHours)}
                  </TableCell>
                  <TableCell
                    className={`text-right font-mono ${over ? "text-blaze" : "text-alum"}`}
                  >
                    {signed(l.varianceHours)}
                  </TableCell>
                  {showMoney && (
                    <>
                      <TableCell className="text-right font-mono">
                        {formatCents(l.expectedValue)}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {formatCents(l.actualValue)}
                      </TableCell>
                    </>
                  )}
                  {isManager && (
                    <>
                      <TableCell className="text-right">
                        <form action={deleteAssignment}>
                          <input
                            type="hidden"
                            name="entityId"
                            value={active.entityId}
                          />
                          <input
                            type="hidden"
                            name="assignmentId"
                            value={a.id}
                          />
                          <Button type="submit" variant="ghost" size="sm">
                            Remove
                          </Button>
                        </form>
                      </TableCell>
                    </>
                  )}
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      {isManager && (
        <Panel title="Plan a line">
          <form
            action={saveAssignment}
            className="flex flex-wrap items-end gap-3 px-4 py-4"
          >
            <input type="hidden" name="entityId" value={active.entityId} />
            <input type="hidden" name="weekStart" value={week.start} />
            <label className="flex flex-col gap-1">
              <span className="text-muted-foreground text-xs">Person</span>
              <select
                name="resourceId"
                required
                className={selectClass}
                defaultValue=""
              >
                <option value="" disabled>
                  Choose a person
                </option>
                {data.resources.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-muted-foreground text-xs">
                Program · phase
              </span>
              <select
                name="charge"
                required
                className={selectClass}
                defaultValue=""
              >
                <option value="" disabled>
                  Choose a program and phase
                </option>
                {charges.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-muted-foreground text-xs">
                Expected hours
              </span>
              <Input
                name="expectedHours"
                type="number"
                min={0}
                max={168}
                step={0.25}
                required
                className="w-28"
              />
            </label>
            <label className="flex min-w-[220px] flex-1 flex-col gap-1">
              <span className="text-muted-foreground text-xs">
                From the scope (SOW line, plan item or deliverable)
              </span>
              <Input name="scopeRef" placeholder="SOW 2.1 housing concepts" />
            </label>
            <label className="text-alum flex h-9 items-center gap-2 text-sm">
              <input type="checkbox" name="billable" defaultChecked />
              Billable
            </label>
            <Button type="submit">Save line</Button>
          </form>
          <p className="text-alum-2 border-line border-t px-4 py-3 text-xs">
            Saving the same person and program phase again replaces its hours.
            {showMoney
              ? " Value is the hours at the person's bill rate today, and stays fixed for this week if the rate changes later."
              : ""}{" "}
            A phase must exist on the program before it can be planned.
          </p>
        </Panel>
      )}

      {isManager && (
        <form action={copyPlanForward} className="flex items-center gap-3">
          <input type="hidden" name="entityId" value={active.entityId} />
          <input
            type="hidden"
            name="fromWeek"
            value={addWeeks(week.start, -1)}
          />
          <input type="hidden" name="toWeek" value={week.start} />
          <Button type="submit" variant="outline" size="sm">
            Copy last week&apos;s plan into this week
          </Button>
          <span className="text-alum-2 text-xs">
            Lines already planned this week are left as they are.
          </span>
        </form>
      )}
    </div>
  );
}

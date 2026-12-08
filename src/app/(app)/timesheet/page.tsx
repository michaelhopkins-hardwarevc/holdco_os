import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TimesheetGrid, type GridRow } from "@/components/timesheet-grid";
import { ExportCsvButton } from "@/components/export-csv-button";
import { runWithUser } from "@/db/rls";
import { syncOutlook } from "@/lib/actions/connections";
import {
  acceptAllSignalsAction,
  acceptSignalAction,
  dismissAllSignalsAction,
  dismissSignalAction,
} from "@/lib/actions/signals";
import {
  addTimeEntry,
  saveEntryDetail,
  submitWeek,
} from "@/lib/actions/timesheet";
import { listAssignmentsForWeek } from "@/lib/assignments-db";
import { canSeeMoney } from "@/lib/access";
import { MANAGER_ROLES, requireActiveEntity } from "@/lib/auth";
import { getOutlookConnection } from "@/lib/integrations/outlook-store";
import { chargeLabel, projectLabel } from "@/lib/labels";
import {
  getResource,
  getResourceForUser,
  getWeekEntries,
  getWeekEvidence,
  listEntityPhases,
  listIndirectCodes,
  listOpenSignals,
  listPeerChargesForSharedIds,
  listProjects,
  listResources,
} from "@/lib/queries";
import {
  type Charge,
  chargeKey,
  consistencyNudge,
  type Nudge,
  type PeerCharge,
} from "@/lib/consistency";
import {
  addWeeks,
  deriveWeekStatus,
  getWeek,
  isWeekEditable,
  type TimeEntryStatus,
  toISODate,
  weekdayLabel,
} from "@/lib/timesheet";

export default async function TimesheetPage({
  searchParams,
}: {
  searchParams: Promise<{
    week?: string;
    resource?: string;
    syncDrafted?: string;
    syncError?: string;
  }>;
}) {
  const { ctx, active } = await requireActiveEntity();
  const sp = await searchParams;
  const week = getWeek(sp.week ?? toISODate(new Date()));
  const isManager = MANAGER_ROLES.includes(active.role);
  // Rates and dollars are for owners and admins only. Nobody else's page
  // carries them, not even hidden in the data the grid receives.
  const showMoney = canSeeMoney(active.role);

  let syncMessage: string | null = null;
  let syncIsError = false;
  if (sp.syncError) {
    syncIsError = true;
    syncMessage = `Couldn't pull from Outlook: ${sp.syncError}`;
  } else if (sp.syncDrafted !== undefined) {
    const drafted = Number(sp.syncDrafted);
    syncMessage =
      drafted === 0
        ? "Pulled from Outlook. No new time blocks to draft for this week."
        : `Pulled from Outlook and drafted ${drafted} time block${drafted === 1 ? "" : "s"} below.`;
  }

  const data = await runWithUser(ctx.authUser.id, async (tx) => {
    // A manager can open a team member's week via ?resource; otherwise own.
    let res: Awaited<ReturnType<typeof getResourceForUser>>[number] | undefined;
    if (sp.resource && isManager) {
      [res] = await getResource(tx, active.entityId, sp.resource);
    }
    if (!res) {
      [res] = await getResourceForUser(tx, active.entityId, ctx.appUser.id);
    }
    const teamResources = isManager
      ? await listResources(tx, active.entityId, { activeOnly: true })
      : [];
    if (!res) return { res: null as null, teamResources };
    return {
      res,
      teamResources,
      entries: await getWeekEntries(
        tx,
        active.entityId,
        res.id,
        week.start,
        week.end,
      ),
      plan: await listAssignmentsForWeek(tx, active.entityId, week.start, res.id),
      // Closed projects take no new time. Time already on one still shows,
      // because its row comes from the entry, not from this list.
      projects: await listProjects(tx, active.entityId, { openOnly: true }),
      phases: await listEntityPhases(tx, active.entityId),
      codes: await listIndirectCodes(tx, active.entityId, { activeOnly: true }),
      signals: await listOpenSignals(
        tx,
        active.entityId,
        res.id,
        week.start,
        week.end,
      ),
      // The connected-tool trail behind each confirmed entry, so the daily
      // note sits next to the meetings/emails/board items that produced it.
      evidence: await getWeekEvidence(
        tx,
        active.entityId,
        res.id,
        week.start,
        week.end,
      ),
    };
  });

  if (!data.res) {
    return (
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Timesheet</h1>
        <p className="text-muted-foreground">
          No resource is linked to your account yet. An admin needs to create a
          resource (under Resources) linked to your user before you can enter
          time.
        </p>
      </div>
    );
  }

  const {
    res,
    entries,
    projects,
    phases,
    codes,
    signals,
    evidence,
    teamResources,
    plan,
  } =
    data;
  const isOwn = res.userId === ctx.appUser.id;
  const canOverride = isManager;

  // Identity of the server-side time for this week. Used to key the grid so it
  // re-seeds when hours actually change (a confirmed block, an added entry) and
  // not when only a note changes.
  const gridKey = `${week.start}|${entries
    .map((e) => `${e.id}:${e.hours}:${e.status}`)
    .sort()
    .join(",")}|${plan.map((a) => `${a.id}:${a.expectedHours}`).join(",")}`;

  // The connected-tool trail, grouped under the entry it produced, so a daily
  // note shows the meetings/emails/board items behind it instead of standing
  // alone as free text.
  const evidenceByEntry = new Map<string, typeof evidence>();
  for (const ev of evidence) {
    if (!ev.timeEntryId) continue;
    const list = evidenceByEntry.get(ev.timeEntryId) ?? [];
    list.push(ev);
    evidenceByEntry.set(ev.timeEntryId, list);
  }

  // Consistency nudges (Signals step 3): for signals tied to a shared meeting,
  // see how teammates charged the same meeting and flag a divergent guess.
  const nudges = new Map<string, Nudge>();
  const sharedIds = [
    ...new Set(signals.map((s) => s.sharedId).filter((x): x is string => !!x)),
  ];
  if (sharedIds.length > 0) {
    const peerRows = await runWithUser(ctx.authUser.id, (tx) =>
      listPeerChargesForSharedIds(tx, active.entityId, res.id, sharedIds),
    );
    const bySharedId = new Map<string, PeerCharge[]>();
    for (const r of peerRows) {
      if (!r.sharedId) continue;
      const label =
        r.chargeType === "project"
          ? r.projectId
            ? projectLabel({ code: r.projectCode, name: r.projectName })
            : "a project"
          : (r.indirectCodeLabel ?? "an indirect code");
      const list = bySharedId.get(r.sharedId) ?? [];
      list.push({
        charge: {
          chargeType: r.chargeType,
          projectId: r.projectId,
          phaseId: r.phaseId,
          indirectCodeId: r.indirectCodeId,
        },
        label,
      });
      bySharedId.set(r.sharedId, list);
    }
    for (const s of signals) {
      if (!s.sharedId) continue;
      const peers = bySharedId.get(s.sharedId);
      if (!peers) continue;
      const myCharge: Charge = {
        chargeType: s.chargeType,
        projectId: s.projectId,
        phaseId: s.phaseId,
        indirectCodeId: s.indirectCodeId,
      };
      const n = consistencyNudge(chargeKey(myCharge), peers);
      if (n) nudges.set(s.id, n);
    }
  }
  const outlookConnected =
    isOwn &&
    Boolean(await getOutlookConnection(active.entityId, ctx.appUser.id));

  // The charge targets a user can assign a signal to (projects + phases, and
  // indirect codes), for the editable per-signal selector.
  const chargeTargets: { value: string; label: string }[] = [];
  for (const p of projects) {
    chargeTargets.push({
      value: `project:${p.id}:`,
      label: projectLabel(p),
    });
    for (const ph of phases.filter((x) => x.projectId === p.id)) {
      chargeTargets.push({
        value: `project:${p.id}:${ph.id}`,
        label: chargeLabel(p, ph.name),
      });
    }
  }
  for (const c of codes) {
    chargeTargets.push({
      value: `indirect:${c.id}`,
      label: `${c.code} · ${c.category}`,
    });
  }
  // A signal the matcher could not place has no project yet. It starts on the
  // "Choose a charge" placeholder instead of a made-up value.
  const defaultCharge = (s: (typeof signals)[number]) =>
    s.chargeType === "project"
      ? s.projectId
        ? `project:${s.projectId}:${s.phaseId ?? ""}`
        : undefined
      : `indirect:${s.indirectCodeId}`;
  const signalChargeLabel = (s: (typeof signals)[number]) =>
    s.chargeType === "project"
      ? s.projectId
        ? chargeLabel({ code: s.projectCode, name: s.projectName }, s.phaseName)
        : "No project picked yet"
      : (s.indirectCodeLabel ?? "Indirect");

  const rowMap = new Map<string, GridRow>();
  const statuses: TimeEntryStatus[] = [];
  for (const e of entries) {
    statuses.push(e.status);
    const key =
      e.chargeType === "project"
        ? `project:${e.projectId}:${e.phaseId}`
        : `indirect:${e.indirectCodeId}`;
    const label =
      e.chargeType === "project"
        ? chargeLabel(
            { code: e.projectCode, name: e.projectName },
            e.phaseName,
          )
        : (e.indirectCodeLabel ?? "Indirect");
    let row = rowMap.get(key);
    if (!row) {
      row = {
        key,
        label,
        chargeType: e.chargeType,
        projectId: e.projectId,
        phaseId: e.phaseId,
        indirectCodeId: e.indirectCodeId,
        hours: {},
        // Money is null from the database for anyone but an owner or admin.
        ...(showMoney
          ? {
              billRate: e.billRate ?? undefined,
              costRate: e.costRate ?? undefined,
            }
          : {}),
        billable: e.billable,
      };
      rowMap.set(key, row);
    }
    row.hours[e.workDate] = (row.hours[e.workDate] ?? 0) + Number(e.hours);
  }

  // The week's plan (time tracker MVP). Every assigned program phase gets a
  // row even before any time is logged, so the person answers the plan rather
  // than starting from a blank sheet. `planned` carries the expected hours the
  // grid shows beside what is logged.
  const planned: Record<string, { hours: number; scopeRef: string | null }> = {};
  for (const a of plan) {
    const key = `project:${a.projectId}:${a.phaseId}`;
    planned[key] = { hours: Number(a.expectedHours), scopeRef: a.scopeRef };
    if (!rowMap.has(key)) {
      rowMap.set(key, {
        key,
        label: chargeLabel(
          { code: a.projectCode, name: a.projectName },
          a.phaseName,
        ),
        chargeType: "project",
        projectId: a.projectId,
        phaseId: a.phaseId,
        indirectCodeId: null,
        hours: {},
        ...(showMoney
          ? {
              billRate: res.billRate ?? undefined,
              costRate: res.costRate ?? undefined,
            }
          : {}),
        billable: a.billable,
      });
    }
  }

  const rows = [...rowMap.values()];
  const editable = isWeekEditable(statuses);
  const status = deriveWeekStatus(statuses);
  const dayLabels = week.days.map((d, i) => `${weekdayLabel(i)} ${d.slice(5)}`);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-acid font-mono text-[11px] tracking-[0.2em] uppercase">
            {"// timesheet"}
          </div>
          <h1 className="font-display text-bone mt-2 text-[31px] leading-none font-bold tracking-[-0.02em]">
            Week of {week.start}
          </h1>
          <p className="text-alum-2 mt-2 font-mono text-[11.5px] tracking-[0.08em] uppercase">
            {res.name}
            {res.title ? ` · ${res.title}` : ""} · {status}
          </p>
          {isManager && teamResources.length > 0 && (
            <form className="mt-3 flex items-center gap-2">
              <input type="hidden" name="week" value={week.start} />
              <span className="text-alum-2 font-mono text-[10px] tracking-[0.1em] uppercase">
                Viewing
              </span>
              <select
                name="resource"
                defaultValue={res.id}
                className="border-line bg-carbon text-bone h-8 rounded-md border px-2 text-sm"
              >
                {teamResources.map((tr) => (
                  <option key={tr.id} value={tr.id}>
                    {tr.name}
                  </option>
                ))}
              </select>
              <Button type="submit" variant="outline" size="sm">
                View
              </Button>
            </form>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/timesheet?week=${addWeeks(week.start, -1)}`}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            ← Prev
          </Link>
          <Link
            href={`/timesheet?week=${toISODate(new Date())}`}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            This week
          </Link>
          <Link
            href={`/timesheet?week=${addWeeks(week.start, 1)}`}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Next →
          </Link>
          {showMoney && (
            <ExportCsvButton
              type="time-entries"
              entityId={active.entityId}
              label="Export time"
            />
          )}
        </div>
      </div>

      {syncMessage && (
        <p
          className={`rounded-lg border px-3 py-2 text-[13px] ${
            syncIsError
              ? "border-blaze-line bg-blaze/10 text-blaze"
              : "border-line bg-steel text-alum"
          }`}
        >
          {syncMessage}
        </p>
      )}

      {!editable && (
        <p className="border-line bg-steel text-alum rounded-lg border px-3 py-2 text-[13px]">
          This week is <strong className="text-bone">{status}</strong> and
          locked. A manager must reject it before it can be edited again.
        </p>
      )}

      {editable && (
        <section className="border-line bg-graphite overflow-hidden rounded-xl border">
          <div className="border-line bg-steel flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="text-bone flex items-center gap-2 font-mono text-[10.5px] tracking-[0.1em] uppercase">
                <span className="bg-cyan h-[7px] w-[7px] rounded-full" />
                Signals · {signals.length} proposed
                <span className="text-alum-2 normal-case">
                  from your connected tools
                </span>
              </div>
              {outlookConnected ? (
                <form action={syncOutlook}>
                  <input
                    type="hidden"
                    name="entityId"
                    value={active.entityId}
                  />
                  <input type="hidden" name="resourceId" value={res.id} />
                  <input type="hidden" name="weekStart" value={week.start} />
                  <Button type="submit" variant="outline" size="sm">
                    Refresh from Outlook
                  </Button>
                </form>
              ) : (
                <a
                  href="/connections"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Connect Outlook
                </a>
              )}
            </div>
            {signals.length > 0 && (
              <div className="flex items-center gap-2">
                <form action={dismissAllSignalsAction}>
                  <input
                    type="hidden"
                    name="entityId"
                    value={active.entityId}
                  />
                  <input type="hidden" name="resourceId" value={res.id} />
                  <input type="hidden" name="weekStart" value={week.start} />
                  <Button type="submit" variant="ghost" size="sm">
                    Dismiss all
                  </Button>
                </form>
                <form action={acceptAllSignalsAction}>
                  <input
                    type="hidden"
                    name="entityId"
                    value={active.entityId}
                  />
                  <input type="hidden" name="resourceId" value={res.id} />
                  <input type="hidden" name="weekStart" value={week.start} />
                  <Button type="submit" size="sm">
                    Accept all
                  </Button>
                </form>
              </div>
            )}
          </div>

          {signals.length === 0 ? (
            <div className="flex flex-col items-start gap-3 px-4 py-4">
              <p className="text-muted-foreground text-sm">
                Nothing proposed for this week yet. Proposed hours come from
                your sent mail, calendar, Monday and HubSpot activity; confirm
                or skip each one. Nothing posts without you confirming it.
                {outlookConnected
                  ? " Use Refresh from Outlook to pull this week now."
                  : " Connect Outlook on the Connections page to start."}
              </p>
            </div>
          ) : (
            signals.map((s) => (
              <div
                key={s.id}
                className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 last:border-b-0"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground rounded border px-1.5 py-0.5 text-[10px] uppercase">
                      {s.provider}
                    </span>
                    <span className="font-medium">{s.evidence}</span>
                  </div>
                  <div className="text-muted-foreground text-xs">
                    {s.provenance ? `${s.provenance} · ` : ""}
                    {signalChargeLabel(s)} · {s.confidence.toUpperCase()}
                  </div>
                  {nudges.has(s.id) && (
                    <div className="mt-1 flex flex-wrap items-center gap-2 rounded-md border border-amber-300 bg-amber-50 px-2 py-1 text-xs text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200">
                      <span>
                        {nudges.get(s.id)!.agree} of {nudges.get(s.id)!.total}{" "}
                        teammates logged this meeting to{" "}
                        <strong>{nudges.get(s.id)!.label}</strong>.
                      </span>
                      <form action={acceptSignalAction}>
                        <input type="hidden" name="signalId" value={s.id} />
                        <input
                          type="hidden"
                          name="charge"
                          value={nudges.get(s.id)!.value}
                        />
                        <Button type="submit" variant="outline" size="xs">
                          Use their charge
                        </Button>
                      </form>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm">
                    {Number(s.proposedHours)} h
                  </span>
                  <form
                    action={acceptSignalAction}
                    className="flex items-center gap-2"
                  >
                    <input type="hidden" name="signalId" value={s.id} />
                    <Select
                      name="charge"
                      items={chargeTargets}
                      defaultValue={defaultCharge(s)}
                      required
                    >
                      <SelectTrigger className="h-8 w-[300px]">
                        <SelectValue placeholder="Choose a charge" />
                      </SelectTrigger>
                      <SelectContent className="w-max max-w-[min(90vw,34rem)] min-w-(--anchor-width)">
                        {chargeTargets.map((t) => (
                          <SelectItem key={t.value} value={t.value}>
                            {t.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button type="submit" variant="outline" size="sm">
                      Log it
                    </Button>
                  </form>
                  <form action={dismissSignalAction}>
                    <input type="hidden" name="signalId" value={s.id} />
                    <Button type="submit" variant="ghost" size="sm">
                      Skip
                    </Button>
                  </form>
                </div>
              </div>
            ))
          )}
        </section>
      )}

      {/* The grid is a client component seeded from `initialRows`, and React
          does not re-initialise state when props change. Without a key tied to
          the server data, confirming a block (which revalidates this page and
          adds hours) left the grid showing stale hours while the server-rendered
          notes below updated — the hours looked like they never landed. Keying
          on the entries' identity/hours/status remounts the grid exactly when
          the underlying time changes, and never while someone is just typing. */}
      <TimesheetGrid
        key={gridKey}
        entityId={active.entityId}
        resourceId={res.id}
        weekStart={week.start}
        days={week.days}
        dayLabels={dayLabels}
        editable={editable}
        canOverride={canOverride}
        showMoney={showMoney}
        resourceBillRate={showMoney ? (res.billRate ?? undefined) : undefined}
        resourceCostRate={showMoney ? (res.costRate ?? undefined) : undefined}
        initialRows={rows}
        planned={planned}
        projects={projects.map((p) => ({
          id: p.id,
          label: projectLabel(p),
        }))}
        phases={phases}
        indirectCodes={codes.map((c) => ({ id: c.id, code: c.code }))}
      />

      {/* Daily notes: the narrative behind the hours. A confirmed block seeds
          this from its evidence; the person sharpens it here. This is the text
          a client invoice line carries, so it is worth getting right at source. */}
      {entries.length > 0 && (
        <section className="border-line bg-graphite overflow-hidden rounded-xl border">
          <div className="border-line bg-steel flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
            <div className="text-bone flex items-center gap-2 font-mono text-[10.5px] tracking-[0.1em] uppercase">
              <span className="bg-cyan h-[7px] w-[7px] rounded-full" />
              Daily notes
              <span className="text-alum-2 normal-case">
                what a client invoice line will say
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-5 px-4 py-4">
            {week.days.map((d, i) => {
              const dayEntries = entries.filter((e) => e.workDate === d);
              if (dayEntries.length === 0) return null;
              return (
                <div key={d} className="flex flex-col gap-2">
                  <div className="text-alum-2 font-mono text-[10.5px] tracking-[0.1em] uppercase">
                    {dayLabels[i]}
                  </div>
                  {dayEntries.map((e) => {
                    const label =
                      e.chargeType === "project"
                        ? chargeLabel(
                            { code: e.projectCode, name: e.projectName },
                            e.phaseName,
                          )
                        : (e.indirectCodeLabel ?? "Indirect");
                    const evs = evidenceByEntry.get(e.id) ?? [];
                    const provenance = evs.find((x) => x.signalProvenance)
                      ?.signalProvenance;
                    return (
                      <form
                        key={e.id}
                        action={saveEntryDetail}
                        className="flex flex-col gap-2 sm:flex-row sm:items-start"
                      >
                        <input
                          type="hidden"
                          name="entityId"
                          value={active.entityId}
                        />
                        <input type="hidden" name="resourceId" value={res.id} />
                        <input type="hidden" name="entryId" value={e.id} />
                        <div className="w-56 shrink-0 pt-1">
                          <div className="text-bone text-sm">{label}</div>
                          <div className="mt-1 flex items-center gap-1.5">
                            <input
                              type="number"
                              name="hours"
                              step="0.25"
                              min="0"
                              defaultValue={Number(e.hours).toFixed(2)}
                              readOnly={!editable}
                              aria-label={`Hours for ${label} on ${d}`}
                              className="border-line bg-steel text-bone w-20 rounded-md border px-2 py-1 text-sm"
                            />
                            <span className="text-alum-2 text-xs">hours</span>
                          </div>
                        </div>
                        <div className="flex w-full flex-col gap-1.5">
                          {evs.length === 0 ? (
                            <p className="text-alum-2 text-xs italic">
                              Entered by hand · no connected source
                            </p>
                          ) : (
                            <ul className="flex flex-col gap-0.5">
                              {evs.map((ev, n) => (
                                <li
                                  key={`${ev.signalId}-${n}`}
                                  className="text-alum-2 text-xs"
                                >
                                  <span className="text-bone">
                                    {ev.subject ?? ev.signalEvidence}
                                  </span>
                                  {ev.counterparty ? ` · ${ev.counterparty}` : ""}
                                  {ev.sourceSystem ? ` · ${ev.sourceSystem}` : ""}
                                  {ev.sourceRef ? ` · ${ev.sourceRef}` : ""}
                                </li>
                              ))}
                              {provenance && (
                                <li className="text-alum-2 text-xs italic">
                                  {provenance}
                                </li>
                              )}
                            </ul>
                          )}
                          <textarea
                            name="notes"
                            defaultValue={e.notes ?? ""}
                            rows={2}
                            readOnly={!editable}
                            placeholder="What was done, in the words you would bill it with."
                            className="border-line bg-steel text-bone w-full rounded-md border px-3 py-2 text-sm"
                          />
                        </div>
                        {editable && (
                          <Button type="submit" variant="outline" size="sm">
                            Save
                          </Button>
                        )}
                      </form>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {editable && (
        <form
          action={addTimeEntry}
          className="flex flex-wrap items-end gap-3 rounded-lg border p-3"
        >
          <input type="hidden" name="entityId" value={active.entityId} />
          <input type="hidden" name="resourceId" value={res.id} />
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-xs">
              Add a single entry
            </span>
            <select
              name="charge"
              required
              className="border-line bg-carbon text-bone h-9 max-w-[340px] rounded-md border px-2 text-sm"
              defaultValue=""
            >
              <option value="" disabled>
                Choose a charge
              </option>
              {chargeTargets.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-xs">Day</span>
            <select
              name="date"
              className="border-line bg-carbon text-bone h-9 max-w-[340px] rounded-md border px-2 text-sm"
              defaultValue={week.days[0]}
            >
              {week.days.map((d, i) => (
                <option key={d} value={d}>
                  {weekdayLabel(i)} {d.slice(5)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-xs">Hours</span>
            <input
              type="number"
              name="hours"
              min={0}
              step={0.25}
              required
              className="h-9 w-24 rounded-md border bg-transparent px-2 text-sm"
              placeholder="2"
            />
          </div>
          <Button type="submit" variant="outline">
            Add entry
          </Button>
        </form>
      )}

      {editable && statuses.length > 0 && (
        <form action={submitWeek} className="border-t pt-4">
          <input type="hidden" name="entityId" value={active.entityId} />
          <input type="hidden" name="resourceId" value={res.id} />
          <input type="hidden" name="weekStart" value={week.start} />
          <Button type="submit">Submit week for approval</Button>
        </form>
      )}
    </div>
  );
}

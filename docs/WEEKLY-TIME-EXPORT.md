# The weekly time file

The one output of the time tracker MVP. One CSV per week that the
`time-and-margin` role reads as its hours source. Built December 1, 2026 on
branch `milestone/time-tracker-mvp`.

## Where it comes from

Assignments page, button **Export week CSV**. Managers, admins and owners only,
because the file carries every person's bill rate.

```
/api/export?type=weekly-time&entityId=<entity id>&week=<any date in the week>
```

The file is named `time-week-ending-<Sunday>.csv`. A week runs Monday to
Sunday, the same as the timesheet. `time-and-margin` works Friday to Friday, so
it should window on the `Date` column, not on the file boundary.

## Two kinds of row

| Row Type | One row per | Date | Hours means |
| --- | --- | --- | --- |
| `actual` | time entry (person, day, charge) | the day worked | hours logged |
| `expected` | assignment (person, program phase, week) | the Monday of the week | hours planned |

Sum `Hours` within one Row Type. Never across the two.

A planned line that nobody worked still appears, as an `expected` row with no
matching `actual` rows. Time logged with no plan behind it appears as `actual`
rows with no matching `expected` row.

## Columns

| Column | Notes |
| --- | --- |
| Row Type | `actual` or `expected` |
| Week Start, Week Ending | Monday and Sunday, `YYYY-MM-DD` |
| Person | Resource name |
| Date | See the table above |
| Program Code | Project number, or the indirect code for indirect time. Since December 2, 2026 the number is the Xero one (`P-6031`), because Xero is the master list of projects |
| Program | Project name as Xero has it, client first (`LeMans - Plow Platform`), or the indirect code's description |
| Client | Blank for indirect time |
| Phase | Blank for indirect time |
| Charge Type | `project` or `indirect` |
| Hours | Two decimals |
| Billable | `Yes` or `No` |
| Bill Rate ($/hr) | The rate on the entry, or the rate snapshotted on the plan |
| Standard Value ($) | Hours times bill rate, billable or not |
| Billable Value ($) | The value when billable, otherwise 0.00 |
| Phase Budget Hours | The phase's hour budget. An attribute of the phase, repeated on every row for it. Do not sum. Blank means the phase has no budget recorded |
| Status | `draft`, `submitted`, `approved` or `invoiced` on actual rows; `planned` on expected rows |
| Note | The entry's daily note, or the plan's scope reference |
| Basis | `Measured` on actual rows, `Plan` on expected rows |

## What the reader should know

- **Every status counts as worked.** The MVP has no approval step, so a `draft`
  hour is a worked hour. Filter on `Status` only if you want invoiced time.
- **Hours billed is not in this file.** `invoiced` status shows which hours
  reached an app invoice, but the invoice register stays the source for billed.
- **`Standard Value` on an indirect row is 0.00.** Indirect time carries no bill
  rate.
- **A blank `Phase Budget Hours` is a finding, not a zero.** It maps to
  `UNBUDGETED PHASES` in the burn sheet.
- **The file ties to the records.** `assignments-db.test.ts` proves actual hours
  and billable value equal the `time_entry` rows for the week, and expected
  hours and value equal the `assignment` rows.

Changing a column means changing `WEEKLY_TIME_HEADERS` in
`src/lib/assignments.ts`, this page, and the `time-and-margin` skill together.

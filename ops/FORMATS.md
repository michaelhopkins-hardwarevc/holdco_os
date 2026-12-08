# FORMATS

**The file table, file names, the event block, and how a recorder raises an event. Moved out of `OPS_OS.md` section 7 on 2026-12-08 to keep that file under 20KB. A spec that says "the event block in `OPS_OS.md` section 7" means this file.**

## 1. Files and names

`<date>` is `YYYY-MM-DD`. `<HHMM>` is the run's start time, US Central. All paths are under `_PROJECTS\_SHARED\OPS\`.

**Names.**

- Ledger: `ledger/EVENTS_<date>_<HHMM>.md`. One per run of the role that wrote it. A reader takes every file since its own last run. No role edits another role's ledger file.
- Run log: `runs/<role>_<date>_<HHMM>.md`. One per run.
- Proposals: `proposed/<role>_<date>.md`. One per day. A role's second run of the day writes `proposed/<role>_<date>_pm.md`.
- Chain state: `chains/CHAINS_<date>.md`. Not the design file `CHAINS.md`.

**The file table.** Each file, its one writer, its contents.

| File | Writer | Contents |
|---|---|---|
| `ledger/EVENTS_<date>_<HHMM>.md` | `ops-intake`, `meeting-scribe`, `calendar-keeper`, `loop-tracker`, each its own file. The other recorders raise events through hand-off blocks (section 3) | One block per event, one file per run. A reader takes every file since its own last run |
| `proposed/<role>_<date>.md` | each recorder | What it would write or did write, with before, after, evidence, level. A role that runs twice a day adds `_pm` to the second file. The `books-recorder` file is the posting packet. It lists each draft batch the Bookkeeper seat approves |
| `chains/CHAINS_<date>.md` | `ops-lead` | Open chains and start lines. Read by `ops-lead` and `ops-architect` only |
| `runs/<role>_<date>_<HHMM>.md` | each role | The run log: sources read with counts and read times, what was skipped and why, dark surfaces named |
| `OPS_DIGEST_<date>.md` | `ops-lead` | The approval queue |
| `answers/ANSWERS_<date>.md` | The Lead who answers, or `ops-lead` copying the reply. A run that applied a yes to an urgent item adds its line | The yes and no, with the reply words of `QUICK_ACCEPT.md` section 5 |
| `urgent/URGENT_OPEN.md` | Every role appends. No role edits another role's line. `ops-lead` reads it | One line per open urgent item (`QUICK_ACCEPT.md` sections 2 to 4): id, role, date raised, evidence, the one change, state, age |
| `OPEN_LOOPS.md` | `loop-tracker` | Promises made, promises owed, each with a date and a state |
| `OBLIGATIONS.md` | `obligations-keeper` | Recurring obligations of every entity, with entity, next due date and owner |
| `CONTRACT_REGISTER.md` | `records-clerk` | One row per agreement: parties, type, executed date, where filed, term, renewal |
| `ROUTING_RULES.md` | Seeded by `ops-intake`, kept by `ops-architect`, human approved | Counterparty to entity and program. Learned rules. What to ignore |
| `OPS_REGISTRY.md` | whoever changes a role | Live status and the authority level of every write type |

Every file stays under 20KB. A file that would pass the limit continues in a second file with the suffix its role spec gives. The older ledger names, one file per day and the `LEDGER` prefix, are retired.

## 2. The event block

Fixed fields, so every recorder reads it the same way. Ids are `EV-<date>-<nnn>` and continue from the highest id in any ledger file for that date.

```
### EV-<date>-<nnn>
Parent:      <the meeting.held event this was extracted from, or none>
When:        <timestamp US Central, or "cannot be established">
Surface:     <mail | calendar | teams | granola | docusign | calendly | xero | onedrive | form | monday | hubspot>
Evidence:    <message id, event id, note id, envelope id, or file item id>
Entity:      <an entity as `marmik-canon` names it, or Personal, or unknown. A client or counterparty is never an entity>
Program:     <program or "none">
Counterparty: <person, company>
What:        <one line, plain>
Amount:      <figure with currency and its basis, or none>
Kind:        <one of the event kinds in CHAINS.md>
Weight:      <intention | commitment>
Route:       <recorders that should act>
Confidence:  <high | medium | low>, with the reason when not high
```

Personal and family events are counted and never described. They get an event id, `Entity: Personal`, and no `What` line. Where two surfaces give one event different ids, the block carries both.

## 3. How a recorder raises an event

A recorder never calls another recorder. It raises an event in one of two ways, and its spec says which.

1. **Its own ledger file for the run.** `ledger/EVENTS_<date>_<HHMM>.md`, ids continuing the day's sequence. Used by `ops-intake`, `meeting-scribe`, `calendar-keeper` and `loop-tracker`.
2. **A hand-off block with no id.** The block in the format above, without the id line, under `## Hand-offs` (or `## Handoffs`, or `Events for the ledger`) in the role's run log or proposed file. `ops-intake` lifts each block at its next sweep, copies it unchanged and issues the id. Used by `crm-recorder`, `board-recorder`, `books-recorder`, `records-clerk` and `obligations-keeper`.

A recorder must raise an event when its own staleness test fires. The kinds are in `CHAINS.md`, Rules.

## 4. Values every run reads from `OPS_REGISTRY.md`

`MODE`, `DEFAULT_MODE`, `COMPROMISE_WINDOW`, the level and mode of each write type, the `always` list, and who holds each seat. A spec that states a default for one of these states it for the case where the registry cannot be read. The registry wins.

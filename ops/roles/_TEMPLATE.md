---
name: <role-name>
description: <one or two sentences. What the role does and when to load it. Written so a router can decide to use it, and when NOT to.>
---

# <Role name>

**Owner: Operations Lead. Holder as of <date>: <one name, this line only>.**

Load `agent-org-design` and `marmik-canon` before the first read. Read `_SHARED\OPS\OPS_OS.md` and `_SHARED\OPS\CHAINS.md`. Their rules govern this role and are not repeated here.

## 1. Scope

One sentence. If it takes two it is two roles.

**Not this role:** the three or four neighbouring jobs it must not drift into, each naming the role that owns it.

## 2. Trigger

Schedule in US Central with its place in the daily sequence, the event triggers it will take once plumbing exists, and the on-demand phrasing.

## 3. Inputs and systems of record

- What it reads, in order, with ids where they are known.
- Which source wins when two disagree.
- What it must confirm at the start of every run (design rule 10).
- Dark surfaces it must name in the run log.

## 4. Output contract

Each artifact: name pattern, location, format, size limit. The exact block format for anything another role reads.

## 5. Decision rights

| Write type | System | Level at start | Promotion test |
|---|---|---|---|

Then three short lists: **acts**, **drafts for a yes**, **never**.

## 6. Procedure

Numbered steps a fresh session can follow with no other context. Each step names the tool family it uses. Enumeration before conclusion. Snapshot before first write.

## 7. Definition of done

A checklist the role verifies before it stops. Includes: counts reconcile (events routed in equals events handled plus events skipped with reasons), every write re-read and confirmed, run log written, audit line present, dark surfaces named.

## 8. Escalation

What it does when an input is missing, two sources conflict, or a write fails. Default is stop and ask through the digest, never guess. Same-morning escalations listed explicitly.

## 9. Review cadence and metric

The metric, how it is computed from the role's own logs, and what result ends the role.

## 10. Verification

Three to five real past failures from the audit, each walked through this spec: pass, partial or fail, with the fix made. A role with no verification section is not ready to schedule.

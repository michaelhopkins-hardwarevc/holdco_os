# DIGEST TEMPLATE

**The one daily digest. Written by `ops-lead` as `OPS_DIGEST_<YYYY-MM-DD>.md`. Rules are in `ops-lead/SKILL.md` sections 4.1 and 6.5, and in `QUICK_ACCEPT.md` sections 5 to 7. This file holds the blank.**

Four parts, always in this order, always all four, even when a part is empty. A reader clears it on a phone: target five minutes, ceiling ten.

---

## Writing rules

- Plain words. No role names, no levels, no ids inside a sentence. Ids go at the end of the line.
- No tables. Short lines. One idea per line.
- Part 3 items are three lines: what happened and how we know, what we will write and where, "Yes or no?". One word must be enough to answer.
- If one word is not enough, the item belongs in part 4.
- Part 3 has two groups, Group A and Group B, as `QUICK_ACCEPT.md` section 5 defines them. Group A comes first. Numbers run on across both groups.
- Every figure is copied with its source. Nothing is added, converted or rounded here.
- Counterparties are named. Staff are not. Seats go by title.
- Never estimate a date. Write "cannot be established".
- An empty part says "Nothing today." It is never left out.
- An item appears once and ages. It is never re-worded to look new. Unanswered after two digests, it moves to the held file, `OPS_DIGEST_<date>_held.md`, with its age.
- An urgent item with no answer appears once, on its own line at the top of the next digest. After that it stays in `urgent/URGENT_OPEN.md` with its age.
- Personal and family events are counted in the header and never described.

---

## The blank

```
# Ops digest, <Weekday> <Month D, YYYY>
For: <seat titles this reader holds>.  Mode: <SHADOW | LIVE>
<Urgent, no answer yet: U1. <what happened, one line>. <the one change, or "Only you: <next action>">. Reply yes U1, no U1 or later U1.>
<PAUSED. <n> answers are older than five working days. Nothing new is being asked. Clear the oldest, say "always" to a write type, or choose a narrower team.>
<Did not run: <role, time>. <n> events are waiting on it.>
Since yesterday: <n> things happened. <n> recorded. <n> waiting on you. <n> open with us.
Nobody on this team can see: phone calls, texts, talks in person<, others named today>.

## 1. Dated and at risk (<n>)
D1. <What it is>. <The date>. <What happens if it is missed>. <Who can act>. <evidence>

## 2. Recorded for you (<n>). Nothing to do.
<System>
R1. <What was written, on which record>. Undo: <log reference>
<Always, by your word: <write type>. <n> done.>

## 3. Yes or no (<shown> of <total>. <held> held.)
Reply: yes A, yes 1 3, no 2, later 4, why 5, always 1

Group A. Safe to accept together. "yes A" takes them all.
1. <What happened, when, how we know>.
   We will write: <system>, <record>, <field>, "<before>" to "<after>".
   Yes or no?  <block id> · day <n> · <seat, when not the Operations Lead>

Group B. Answered one by one.
2. <the same three lines>

## 4. Only you (<shown> of <total>. <held> held.)
A. <The question in one or two lines. Both sources when two disagree>. <What we do with the answer>.  <id> · day <n>

Held, not dropped: <n> yes-or-no, <n> only-you. Oldest has waited <n> working days. Reply "more" for the next ten.
Still waiting on you past five working days: <n>.
To answer: one line back. Add "min <n>" for the minutes this took.
Audit: internal, not blocking. Sampled by auditor. ops-lead <time CT>.
```

The header lines in angle brackets (urgent, paused, did not run) appear only when they apply. So does the "Always" line in part 2.

In `SHADOW`, part 2 opens with this line: "Shadow week. Nothing was written. These are the writes we would have made. Reply `wrong R2` for any that is wrong."

In `SHADOW`, a yes that was carried shows "recorded, not applied" beside its item. The role that owns the write applies it on its next run once that role is past shadow (`QUICK_ACCEPT.md` section 7).

`DEFAULT` mode is off by the Operations Lead's decision of 2026-12-07. No item carries a default date and nothing is applied because time passed. `always` runs in its place, per `QUICK_ACCEPT.md` section 6. On `always <n>` for a Group A item, `ops-lead` records the key of that write type in `OPS_REGISTRY.md` with the date and the digest line. From the next run that type is done and reported in part 2. On a Group B item the answer is "not available for this type". `stop <key>` takes an `always` back at once.

---

## How to answer

One line, by number and letter. Part 3 by number, or `yes A` for all of Group A. Part 4 by letter and a colon. Part 2 by R number, only to object.

The reply words are the table in `QUICK_ACCEPT.md` section 5: `yes A`, `yes 1 3 5`, `no 2`, `later 4`, `why 6`, `always 3`, `stop <key>`. That table governs. The digest adds these.

| You type | It means |
|---|---|
| `yes 1-4` | A range. The same as listing them |
| `4: use 42k` | Yes to 4, with that change |
| `A: bill it this week` | The answer to an Only you item, in your words. `yes A` is never this: it means Group A |
| `undo R3` | Put back something already recorded |
| `wrong R2` | Shadow week only: that write would have been wrong |
| `more` | Show the next ten held items |
| `pull H3` | Move held item 3 into tomorrow's ten |
| `resume` | Lift a pause |
| `min 6` | The minutes this digest took |

Anything else is copied as written, carried to nobody, and shown the next morning as "could not read this answer".

---

## Worked example

EXAMPLE ONLY. This is not a digest that was sent. Every fact in the four parts is from the audits read on 2026-12-07. Block ids are illustrative. The header counts are left as `<n>` because no ledger exists yet. It shows two items in each part.

```
# Ops digest, Tuesday December 8, 2026
For: Operations Lead, Commercial Lead, Engagement Lead.  Mode: SHADOW
Since yesterday: <n> things happened. 0 recorded. <n> waiting on you. <n> open with us.
Nobody on this team can see: phone calls, texts, talks in person, Teams transcripts, the bank feed.

## 1. Dated and at risk (2)
D1. Microsoft 365 bill of $155.10 is unpaid. The card was declined on Nov 21, Nov 30 and Dec 3. The notice of Dec 6, 18:09, says access is suspended in one day. Mail, Teams and files run on it. Only you can pay. (Microsoft invoice G200597491)
D2. Retirement plan amendment from PPG Retirement is unsigned. Sent Nov 23, three reminders since. Stated deadline Dec 31, 2026. Only you can sign. (DocuSign request, Nov 23, 16:50)

## 2. Recorded for you (2). Nothing to do.
Shadow week. Nothing was written. These are the writes we would have made. Reply "wrong R2" for any that is wrong.
HubSpot
R1. Note on the Masen deal ($5,000, won Dec 3): purchase order MAS-PO1952 received Dec 3, invoice 84142 for $2,500 sent Dec 7. Undo: remove the signed note. CRM-2026-12-08-04
Monday
R2. Update on the Harley-Davidson budgetary SOW task: budgetary guide sent to the client Nov 30, 12:35, with the link. Undo: post a signed correction. BP-2026-12-08-02

## 3. Yes or no (2 of 2. 0 held.)
Reply: yes A, yes 1 3, no 2, later 4, why 5, always 1

Group A. Safe to accept together. "yes A" takes them all.
1. You told Sum Hydration on Dec 7, 13:15, that two invoices go out this week: $6,250 due Dec 11 and $12,500 due Dec 18. Xero has neither.
   We will write: two draft invoices, prepared for you to approve and send. We send nothing.
   Yes or no?  BR-2026-12-08-03, BR-2026-12-08-04 · day 1 · Commercial Lead

Group B. Answered one by one.
2. Masen says the purchase order is issued (their email, Dec 3, 13:39. Your invoice 84142 quotes PO MAS-PO1952).
   We will write: Monday, Masen KAES board, summary status, "Future" to "Working on it".
   Yes or no?  BP-2026-12-08-01 · day 1 · Engagement Lead

## 4. Only you (2 of 2. 0 held.)
A. Masen: a $3,000 job, "Receiving, Storage and Documentation", was marked won on Aug 15. Xero has no Masen invoice for $3,000, and none dated between Jul 11 and Dec 4. Was it billed another way, or never billed? Your answer goes to the books and the deal.  BR-2026-12-08-07 · day 1
B. Sum Hydration: HubSpot shows the deal won at $25,000. Your email of Dec 4, 08:38, accepts $18,750 plus $6,250 if the lost payment is recovered. Which amount is the record? Your answer becomes the deal amount, with its basis.  CRM-2026-12-08-09 · day 1

Held, not dropped: 0 yes-or-no, 0 only-you.
Still waiting on you past five working days: 0.
To answer: one line back. Add "min <n>" for the minutes this took.
Audit: internal, not blocking. Sampled by auditor. ops-lead 06:50 CT.
```

A reply that clears it:

```
yes 2, 1: make the first one due Dec 12, A: never billed, send it, B: 18,750, min 4
```

What `ops-lead` does with that reply:

- `yes 2` goes to `board-recorder` as one carried answer on `BP-2026-12-08-01`.
- `1: make the first one due Dec 12` goes to `books-recorder` as "yes changed" on both blocks, with the change in the reader's words.
- `A` goes to `books-recorder` and `B` goes to `crm-recorder`, each in the reader's words. Neither is turned into a figure or a write by the lead.
- `min 4` goes in the run log and the Friday closure report.
- In `SHADOW` all four are carried and marked "recorded, not applied". Nothing is applied anywhere until the owning role is past shadow.

---

## What the example shows

- **Part 1** is things only a person can do before a date. No agent pays or signs.
- **Part 2** is additive writes: a note, an update. Nothing existing was changed.
- **Part 3** changes an existing value or prepares something that will leave the firm. Each goes to the seat that owns the record. One person holding all three seats sees them in one digest. Group A here is the draft, which one step undoes. Group B is the board status, which a client can see.
- **Part 4** is a question a yes cannot answer: a missing invoice, two amounts that disagree. The lead shows both sides and picks neither.

Audit: internal, not blocking. Sampled by auditor. Written 2026-12-07.

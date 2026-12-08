# Board Recorder: what it may do on your board

From the Operations Lead to the Technical Lead. 2026-12-07. One page. Nothing below starts until you say yes.

## What it is

A scheduled agent that reads what happened on each program (mail sent, meetings held, documents signed) and compares it with monday.com. Where the board is behind, it says so. It records. It does not plan, assign, estimate, chase or unblock. The sprint stays yours.

Today it is in shadow: it writes nothing to monday. It writes a list of what it would have done, with the value before and the value after, and you judge the list.

## What it may write, once you agree

1. **A comment on an existing row.** An update on the item that states a dated fact: "Quote package sent 11-30", "Review held 12-04". No column changes. It does this and reports.
2. **A status or due date, only after a yes.** When dated evidence shows the row moved (a deliverable went out, an input arrived, a meeting moved to a stated date), it asks. You answer yes or no by number. Nothing changes on a no or on silence.
3. **A new row, a new sprint group, a rename: only after your yes,** each one asked separately.

Task rows (design, engineering, build) come to you. Program rows (client meeting, payment, contract, authorization) go to the Engagement Lead.

## What it will never touch

- Delete or archive anything.
- Assign, reassign or suggest an owner. It will say a row has none.
- Task content, estimates, priority, what goes in a sprint.
- A date that is not written in the evidence. It never supplies one.
- A row a person edited since the start of the previous working day.
- More than 10 items in one run.
- A client: no notification, no @mention, nothing on a board a guest can see without a yes.
- New boards or workspaces.

## How to spot its writes

Every agent write shows under the Operations Lead's login, the same as a person's. The mark is in the text:

`[ops: board-recorder, <date>, <evidence>]`

- Every comment it posts starts with that line.
- Every status or date it changes has a signed comment on the same row saying what the field was, what it is now, and a `BP-` number.
- A change with no signed comment beside it was made by a person.

## How to reverse one

- Set the field back yourself. The signed comment gives the old value.
- Or tell the Operations Lead "reverse BP-<number>". It is put back from the log, which holds a snapshot of the row taken before the write.
- One reversal drops that kind of write down a level the same day. Three in a month ends the role.
- If you say the board got noisier, it goes back to shadow.

## What you get

A one-page pack before Monday standup: the yes or no list (ten at most), what moved last week on evidence, rows past date, rows with no owner, rows unchanged 14 days, and whether the next sprint group exists. It is meant to replace the Monday morning hand update.

## Three questions to answer before it leaves shadow

1. **The pack.** Where should it land and by what time on Monday, and how do you want to answer: by number in a reply, or by editing the board yourself?
2. **The sprint roll.** When a sprint ends, do open rows move to the new group or get copied? Copying 4.3 into 4.4 left 18 duplicate rows. And may it create the next group, on your yes, the working day before the sprint starts?
3. **The structure.** Which column on a project bucket is the program status: "Status" or "Task status"? And does the 12-01 rule (one summary row per program, detail on a client board) stand for Sum Hydration, MicroLumix and Vault, or is it withdrawn?

## Your opt-out

You can limit it to comments only on rows you own, for as long as you like. Say so and items 2 and 3 above never apply to your rows.

Agreed: ____________________ Date: __________

Answers to 1, 2, 3: ______________________________________________

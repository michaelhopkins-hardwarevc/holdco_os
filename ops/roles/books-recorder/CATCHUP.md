# Books catch-up, August to December 2026

**The catch-up project of `books-recorder`. Moved out of `SKILL.md` section 11 on 2026-12-07 to keep that file under 20KB. `SKILL.md` governs the packet format, the levels and the gates.**

A project, not a run. Never run by the schedule.

**Owner.** The Bookkeeper seat, held by the Operations Lead for the catch-up (decided 2026-12-07). The owner decides, approves, reconciles and closes the month. `books-recorder` does the data entry.

**Scope.** Money out and payroll for Brooks Stevens Inc dated 2026-08-04 to the day before the keep-current start date. Classes: payroll runs, benefit invoices, rent, lender payments, software and card charges, other supplier bills, payments against bills already in Xero.

**Out of scope.** January to July and the 70000 balance. The legacy payables. Any other entity. Bank reconciliation.

**Inputs the owner supplies.** No connector reaches them: ADP payroll registers and benefit invoices from 2026-08-01; Chase Checking 0370 and Business Card 1009 statements, August to December; the office lease; lender statements (LEAF, Headway Capital, CapNOW); a written account mapping for wages, payroll taxes, benefits and loan payments.

**Method.** One month at a time, oldest first, on the owner's word. Per month: a one-off dated sweep by `ops-intake` for mail evidence, the owner's statements, one packet `proposed/books-catchup_<YYYY-MM>.md` in the `SKILL.md` section 4 format, and every statement outflow listed as matched or unexplained. Bank and ADP documents outrank mail.

**Batches.** Once Zapier Xero is connected, the backlog is entered into Xero as drafts in batches of at most 25 per run, oldest first. Each batch is listed in the packet as `BATCH <date>-<n>` with its count and date range, so the Bookkeeper approves a batch in one sitting. DRAFT only, at the levels in `SKILL.md` section 5. A payroll line stays a packet line: the role enters nothing in payroll. Until Zapier Xero is connected every line is a packet line, A2 `ASK`.

**Stop condition.** A month is done when every outflow on the two statements is matched to a line or listed unexplained, and the owner has signed the month in the answers file. The project ends when December is signed or the owner ends it in writing. If a statement or register is not supplied within ten working days of a request, the role stops, names the month and the document, and does not reconstruct from mail alone.

**Size.** `BACKFILL_2026-12-07.md`, group 5.

---
name: ptv-finance
description: Reconcile contributions, refunds and exact reporting scope; use for its complete scoped operating cases.
---
## Purpose
Reconcile contributions, refunds and exact reporting scope. Produce a usable complete domain packet; actual human decisions, adoption and external effects remain separate.

## When to use
Use for the domain situations in the procedure below. Do not use as a credential, Tool grant, legal approval or political targeting method.

## Inputs
The exact synthetic business fields, complete case/revision and SHA-256 are in [worked-input.json](worked-input.json). Resolve immutable contents, tenant, current caller grant and source scope before preparing a packet. Missing/empty/changed fields fail; unresolved actual facts stay explicit rather than omitted. The examples contain no real people, funds, authority or credentials. Additional concrete reference/review/receipt inputs are in [worked-resources.json](worked-resources.json).

## Steps
1. Select exact entity/account/USD/calendar month before matching or aggregation. Preserve each processor/bank reference, amount, restriction and human eligibility disposition. Donation, ticket and merchandise classes remain distinct.

2. Group in-scope receipt rows by reference. Exactly one eligible unrestricted row with the exact amount can match. A duplicate reference holds the ENTIRE group with usable_amount zero; neither an arbitrary selected row nor double revenue is permitted.

3. Resolve receipt-reconcile through draft and inspect its actual reconciliation, amount and scope. To correct a repeated import, obtain attributable human evidence, retain the original audit rows and create a separately reviewed normalized view. Rerun with a new call key; uncertain duplicates remain held.

4. Create a separate refund-case with original receipt, exact amount/account/entity, reason, original transfer outcome and reviewer. Unknown original outcome holds the case until reconciliation; known outcome produces only a complete human-reviewed refund proposal, never a transfer.

5. For report, require YYYY-MM plus account_ref/entity_ref/USD. Verify included_receipt_refs, matched total and held-reference count against excluded months/entities/accounts/currencies. No row missing a required scope dimension qualifies.

6. For offers/spending subtract restrictions, payables, reservations and reserve from cleared cash. Preserve fixed USDC obligations against accepted contracts; USD books and KI compute remain separate. Human treasurer/counsel approves actual classification, deadlines and settlement.

## Output
Persist the full validated case snapshot, complete domain payload, calculated/held decisions, stage, upstream evidence and qualified handoff. Returned artifact ID/hash resolves its actual stored body. [worked-output.json](worked-output.json) contains the worked projection with actual values; the runner records full returned bodies outside the Skill package.

## Quality checks
Run test_worked_finance_duplicate_hold_correction_and_refund through python3 tests/run_tests.py. Compare exact input fields, intermediate failure/decision and corrected output. Check source/term/resource pins, domain-specific mandatory criteria, actual reviewer independence and no unauthorized external effect. This is deterministic offline evidence, not named-model/legal/live verification.

## Tools needed
Allowed capability references: ptv.tool.finance, ptv.tool.report, ptv.tool.draft, ptv.tool.review. Each needs its own current separate grant. Appointments, professional qualification, lawful authority and resources remain actual activation inputs, never omitted authoring work. No imported script executes or acquires permission from a Skill.

## Complete worked case and correction
Read the actual full input in worked-input.json and follow each numbered decision. The resulting packet contains the actual values in worked-output.json plus the full returned domain payload, source/evidence and exact case pins. The named test executes this method and preserves its observed artifacts in examples/worked-skills/results.json.

Two mock:receipt-nov rows of USD 50 hold the entire group at zero usable dollars. A synthetic independent import review removes the duplicate only from a corrected view; the rerun matches USD 50. An unknown refund still holds; a separately resolved known outcome yields a disabled refund proposal.

## Version, return and preservation
Teach → Refine → Test → Save retains original inputs/manual edits against exact bases and separately reviewed immutable revisions. Preserve old cases and accepted obligations when correcting. Return precise holds/human role and useful next option. This candidate is 1.0.0, unadopted and unactivated; no external work, payment, membership, publication or measured world benefit is established by a mock artifact.

## Limits

- Use only the capabilities the kit allows: ptv.tool.finance, ptv.tool.report, ptv.tool.draft, ptv.tool.review

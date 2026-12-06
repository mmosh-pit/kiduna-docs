---
name: wonder-ticketing
description: Operate a transactional ticket inventory for a performance, preserving accessible inventory, consented communications and exact refund liabilities.
---
# Capacity, tickets and audience refunds

## Purpose
Operate a transactional ticket inventory for a performance, preserving accessible inventory, consented communications and exact refund liabilities. Tickets are access entitlements, not participation consent.
## When to use
Use when a audience request reaches the named box-office-lead. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Load only approved capacity and separate seat/slot classes without overbooking. Atomically reserve inventory and unique ticket IDs; payment provider uncertainty holds the reservation for reconciliation instead of issuing again.
2. Publish price, age/content/access information, refund terms and merchant of record. Keep safety warnings informative without requiring medical history; offer an equivalent nonparticipatory experience where designed.
3. For cancellation match order, payer, performance, paid amount, previously refunded amount and exact approval. Prepare refund intent for the authorized merchant; reconciliation precedes retry. Explain cancellation and alternative only through separately authorized contact.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to box-office-lead. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: ticket.reserve, refund.prepare; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "performance_id": "perf:1",
  "capacity": 60,
  "sold": 58,
  "requested": 3,
  "order_id": "order:1",
  "paid_usd": 90
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "reservation": "denied",
  "available": 2,
  "alternative": "two seats or waitlist",
  "refund_if_cancelled_usd": 90,
  "currency": "USD"
}
```
Human handoff: box-office-lead receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
A duplicate order retries after timeout. Return the original reservation when the payload matches; changed quantity under the same key is a conflict. If weather cancels, an exact 90 USD refund can be approved once; a second request sees remaining liability zero.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_ticketing. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: ticket.reserve, refund.prepare; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "order_id": "order:1",
  "paid_usd": 90,
  "approved_refund_usd": 90,
  "remaining_liability_usd": 0,
  "repeat_effect": "deduplicated",
  "settlement": "not executed"
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.

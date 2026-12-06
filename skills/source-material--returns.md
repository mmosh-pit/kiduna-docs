---
name: source-material-returns
description: Prepare rejected-load dispute and return allocation for an exact permitted Source Material case.
---
# Prepare rejected-load dispute and return allocation

## Purpose
Rejected-load claim with preserved terms, quantity and cost exposure. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "lot_id": "lot-1",
  "order_id": "order-1",
  "return_id": "return-1",
  "rejected_kg": 500.0,
  "reason": "contamination",
  "return_freight_cents": 18000
}
```

## Steps
At receiving, preserve weight tickets, sealed sample/inspection evidence, photos where permitted and custody location without assuming fault. Compare rejection against immutable accepted grade/tolerance/time/inspection terms, not a newer listing. Notify parties only through authorized channels; allow seller response and independent resample or referee lab as agreed. Prepare segregation, lawful return/rework/rematch options and provisional cost allocation. Never send waste back without destination/carrier permissions. Natural return ID plus source order identifies one claim across arbitrary request keys; corrected quantities require an authorized new correction revision retaining original. Independent reviewer checks arithmetic and evidence; order owner closes disputed disposition separately from credit/payment.

## Output
Rejected-load claim with preserved terms, quantity and cost exposure. Accountable role: Quality dispute coordinator. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/returns.json. No generic digest substitutes for the service result.

## Worked decision
Order-1 accepted9,800kg at30cents. Return-1 rejects500kg:15,000cents material credit plus18,000freight exposure, responsibility unresolved. A second key with600kg conflicts; authorized correction would be a new referenced revision, not overwrite.

## Quality checks
immutable-order-terms; receiving-inspection; custody-location; dispute-notice-and-response. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_returns plus alternate-input and scope controls.

## Tools needed
Capability sm.returns; methods grant no tools. Dependencies: transport. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.returns

---
name: source-material-consolidation
description: Plan compatible load consolidation and capacity for an exact permitted Source Material case.
---
# Plan compatible load consolidation and capacity

## Purpose
Consolidated load plan with per-lot identity and capacity accounting. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "lot_id": "lot-1",
  "lots": [
    {
      "lot_id": "lot-1",
      "kg": 6000.0
    },
    {
      "lot_id": "lot-2-extra",
      "kg": 5000.0
    }
  ],
  "truck_capacity_kg": 10000.0,
  "storage_days": 2,
  "storage_cents_per_tonne_day": 300
}
```

## Steps
Validate each lot’s title, classification, grade, contamination status, segregation and buyer acceptance. Consolidation cannot turn rejected material into acceptable stock through dilution. Choose packaging/loading plans with qualified carrier/site staff, preserve individual lot IDs and weights through aggregate shipments, and check storage capacity, insurance and dwell-time cost. Allocate freight and losses by an agreed basis before pooling. Return a feasible split/load plan with storage cost and leftover route; do not create a speculative stockpile. Independent logistics reviewer checks capacity and compatibility; each lot owner accepts costs and carrier receives only its necessary handoff.

## Output
Consolidated load plan with per-lot identity and capacity accounting. Accountable role: Load planner. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/consolidation.json. No generic digest substitutes for the service result.

## Worked decision
6,000+5,000kg exceeds10,000kg truck capacity; plan two loads and6,600cents storage for11tonnes×2days×300. A caller declaring one load is not trusted. Correcting quantity to9,000kg yields one load.

## Quality checks
compatible-classification-and-grade; separate-title-ledgers; storage-permission; carrier-capacity. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_consolidation plus alternate-input and scope controls.

## Tools needed
Capability sm.consolidation; methods grant no tools. Dependencies: bids. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Every nested resource
Resolve the actual lot/site/lab/destination/carrier/bid-buyer and all consolidated lots from validated inputs, including saved prepared bodies reached only by record_id. Current caller and case allowlists, tenant, owner, case and type constrain every disclosure. Capture the full nested resource identity/revision map in the prepared body. Scoped preparatory drafts may report current inactive/expired/held/revision gaps; they cannot claim administrative completeness with those gaps. Observe, independent review and closure require current nested eligibility and the exact prepared resource revisions. Wrong-case or revoked data scope denies before output or persistence. Historical accepted-order return/credit reconciliation uses immutable terms and current relevant account/payment authority; unrelated future lot listing holds/revisions do not erase its liability.

## Limits

- Use only the capabilities the kit allows: sm.consolidation

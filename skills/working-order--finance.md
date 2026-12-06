---
name: working-order-finance
description: Model paid crew capacity and liquidity for an exactly authorized Working Order case.
---
# Model paid crew capacity and liquidity
## Purpose
Model paid crew capacity and liquidity produces {"forecast": "canonical-three-scenario", "currency": "USD"}. Version1.0.1; method grants no permissions.
## When to use
A participant or authorized case workflow requests this bounded result. Do not use to infer a license, perform physical work, dispatch, publish, spend or activate services.
## Inputs
{
  "scenario": "base",
  "capacity_factor": 1.0,
  "cost_factor": 1.0,
  "collection_lag": 1
}
Exact site/asset/person and current case resolve from trusted host.
## Steps
1. Load canonical proposed assumptions; regenerate all sixty months, first twenty-four monthly and five annual views.
2. Constrain service units by qualified crew hours including travel/callbacks, equipment and reserved callout capacity. Reject unsupported capacity expansion; purchased growth must include full paid costs.
3. Reconcile external revenue, Alliance and central internal transfers, cash lag, restricted money, asset-vintage depreciation and conditional funding need.
## Output
{"forecast": "canonical-three-scenario", "currency": "USD"}. All outputs carry exact case, site, asset, revision, status and explicit current gaps. Mandatory operation requirements: current authenticated case authority; no irrelevant physical permit required for safe preparation.
## Quality checks
Human body fields: capacity_bridge, cash_rollforward, consolidation. Require meaningful content and independently anchored prepared/source bodies, not a criteria-name list. Human delivery and qualified review bind exact report; owner/customer closure stays separate. Tests and actual failed/corrected records are in examples/methods/finance/.
## Tools needed
Use working-order.finance only under its typed contract and current principal/resource grants. Accountable role finance steward. Imported executable content remains quarantined. Teach → Refine → Test → Save creates an immutable reviewed revision; preserve manual edits and accepted terms.
## Failure and handoff
Inspect the worked failure.json and corrected.json, with actual current change and result. Missing qualification or evidence yields an honest gap packet for safe preparation; review/execution must not claim clearance. Contact or payment remains separately authorized.

## Portable worked artifacts
This installable package includes worked-input.json, worked-failure.json and worked-result.json with actual synthetic values. The full kit also retains body-bearing human review and owner handoff in examples/methods/finance/. Catalog composition examples summarize IDs/versions here to avoid self-referential hash content; full resolved bundles live at the stated kit path.


## Exact declarations and later review
The human report must include declared_facts: exact operation, tenant, case ID and revision, site, asset, and performed_inputs under this operation's typed input schema. The host compares every field with the immutable preparation input. For installation this includes actual declared model and quantity; for inspection the exact inspected scope; for service plans the visit count, fee and response terms; for training the represented learner, paid hours and stipend; for grants the exact fund, amount and restricted purpose. These are attributed human declarations, not inferred facts or a physical certificate. The remaining operation-specific findings, measurements, provenance, limitations and customer response still require meaningful accountable human content. A qualified human must reconcile narrative with structured facts; the reference does not claim to read natural-language truth or detect every false narrative. Never fill a new human report by silently copying a different asset's sample. A mismatch requires a separately authenticated corrected body and qualified review.

Canonical preparation includes input_parameters and an exact source_binding ID, version and digest. Each new delivery, review or closure resolves the originating method's current source eligibility and effect-specific grants: equipment custody, represented learner or restricted fund, including current agreement revision. A withdrawn unsafe method blocks dependent new current claims even when a historical receipt exists. An approved distinct replacement can support a new preparation and report; it cannot rebind the old preparation. Checkpoint restoration preserves these canonical withdrawals, receipts and lineages. Safe held quote, incident and warranty preparation still reports the current relevant holds and remains available under relevant authority.

New reviews require current independent human qualification. A prior accepted review retains its exact report digest and accepted qualification/scope snapshot; later departure alone does not erase that qualified historical review. Closure may consume it only while report integrity, current owner/customer acceptance, originating source, resource grants, prerequisite evidence and current lineage remain valid. Explicit review/report revocation or supersession prevents a new closure; an old immutable returned receipt remains evidence of the earlier event, not present clearance.


Each physical class explicitly consumes1.0 equipment hour per service crew/supervision hour in this conservative proposed pilot: regular jobs including travel/callback effort, urgent callouts, subscriptions, institutional maintenance and training. This is a planning constraint requiring actual fleet validation, not a manufacturer fact. Reserve urgent equipment first, bounded by the same finite fleet, then allocate the remaining crew AND equipment budgets to subscriptions, contracts, training and regular jobs. Both service pools consume one simultaneous monthly equipment budget. There is no equipment-free callout class. Zero available equipment therefore yields zero physical service units and revenue while preserving paid contracted crew costs. used_equipment_hours and urgent_equipment_reserved_hours expose the reconciliation for every canonical month, including upside months59/60. Positive expansion still purchases full crew capacity and equipment vintages with paid coordination, overhead, compute and cash consequences. Unsupported free capacity expansion remains rejected.

## Limits

- Use only the capabilities the kit allows: working-order.finance

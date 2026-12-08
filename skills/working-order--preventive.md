---
name: working-order-preventive
description: Prepare a preventive service subscription for an exactly authorized Working Order case.
---
# Prepare a preventive service subscription
## Purpose
Prepare a preventive service subscription produces {"subscription_plan": "four bounded maintenance visits", "repair_coverage": "excluded unless separately accepted"}. Version1.0.1; method grants no permissions.
## When to use
A participant or authorized case workflow requests this bounded result. Do not use to infer a license, perform physical work, dispatch, publish, spend or activate services.
## Inputs
{
  "visits_per_year": 4,
  "monthly_fee_usd": 69.5
}
Exact site/asset/person and current case resolve from trusted host.
## Steps
1. Inventory covered assets and baseline condition. State visit frequency, access windows and included checks versus chargeable corrective work.
2. Reserve paid qualified crew and travel capacity before offering service windows. Do not call a maintenance plan insurance or guarantee no failures.
3. Keep each visit a finite Activity with human observations and reschedule/cancellation rules. Review recurring faults and revise future plans without changing accepted prepaid terms.
## Output
{"subscription_plan": "four bounded maintenance visits", "repair_coverage": "excluded unless separately accepted"}. All outputs carry exact case, site, asset, revision, status and explicit current gaps. Mandatory operation requirements: site-authority, qualification.
## Quality checks
Human body fields: asset_register, visit_schedule, included_checks, exclusions, capacity_reservation. Require meaningful content and independently anchored prepared/source bodies, not a criteria-name list. Human delivery and qualified review bind exact report; owner/customer closure stays separate. Tests and actual failed/corrected records are in examples/methods/preventive/.
## Tools needed
Use working-order.preventive only under its typed contract and current principal/resource grants. Accountable role maintenance planner. Imported executable content remains quarantined. Teach → Refine → Test → Save creates an immutable reviewed revision; preserve manual edits and accepted terms.
## Failure and handoff
Inspect the worked failure.json and corrected.json, with actual current change and result. Missing qualification or evidence yields an honest gap packet for safe preparation; review/execution must not claim clearance. Contact or payment remains separately authorized.

## Portable worked artifacts
This installable package includes worked-input.json, worked-failure.json and worked-result.json with actual synthetic values. The full kit also retains body-bearing human review and owner handoff in examples/methods/preventive/. Catalog composition examples summarize IDs/versions here to avoid self-referential hash content; full resolved bundles live at the stated kit path.


## Exact declarations and later review
The human report must include declared_facts: exact operation, tenant, case ID and revision, site, asset, and performed_inputs under this operation's typed input schema. The host compares every field with the immutable preparation input. For installation this includes actual declared model and quantity; for inspection the exact inspected scope; for service plans the visit count, fee and response terms; for training the represented learner, paid hours and stipend; for grants the exact fund, amount and restricted purpose. These are attributed human declarations, not inferred facts or a physical certificate. The remaining operation-specific findings, measurements, provenance, limitations and customer response still require meaningful accountable human content. A qualified human must reconcile narrative with structured facts; the reference does not claim to read natural-language truth or detect every false narrative. Never fill a new human report by silently copying a different asset's sample. A mismatch requires a separately authenticated corrected body and qualified review.

Canonical preparation includes input_parameters and an exact source_binding ID, version and digest. Each new delivery, review or closure resolves the originating method's current source eligibility and effect-specific grants: equipment custody, represented learner or restricted fund, including current agreement revision. A withdrawn unsafe method blocks dependent new current claims even when a historical receipt exists. An approved distinct replacement can support a new preparation and report; it cannot rebind the old preparation. Checkpoint restoration preserves these canonical withdrawals, receipts and lineages. Safe held quote, incident and warranty preparation still reports the current relevant holds and remains available under relevant authority.

New reviews require current independent human qualification. A prior accepted review retains its exact report digest and accepted qualification/scope snapshot; later departure alone does not erase that qualified historical review. Closure may consume it only while report integrity, current owner/customer acceptance, originating source, resource grants, prerequisite evidence and current lineage remain valid. Explicit review/report revocation or supersession prevents a new closure; an old immutable returned receipt remains evidence of the earlier event, not present clearance.

## Limits

- Use only the capabilities the kit allows: working-order.preventive

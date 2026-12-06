---
name: working-order-quote
description: Price a scoped service offer for an exactly authorized Working Order case.
---
# Price a scoped service offer
## Purpose
Price a scoped service offer produces {"quote_type": "conditional-fixed-scope", "currency": "USD", "warranty_days": 90, "acceptance_required": true}. Version1.0.1; method grants no permissions.
## When to use
A participant or authorized case workflow requests this bounded result. Do not use to infer a license, perform physical work, dispatch, publish, spend or activate services.
## Inputs
{
  "labor_hours": 2.5,
  "travel_hours": 0.75,
  "labor_rate_usd": 60.25,
  "travel_rate_usd": 45.5,
  "materials_usd": 91.35,
  "callout_usd": 25.5,
  "markup": 0.25
}
Exact site/asset/person and current case resolve from trusted host.
## Steps
1. Define diagnostic limits, deliverable, exclusions and owner-access assumptions before pricing. A quote may be prepared while permit or isolation evidence is unresolved.
2. Multiply paid labor and travel hours by their respective rates; add provenance-backed materials and callout. Apply markup to direct cost; round USD once to cents. Show markup separately from gross margin.
3. State warranty scope, cancellation, deposit, tax review and scope-change rule. Customer acceptance creates an immutable snapshot; later listings do not reprice accepted work.
## Output
{"quote_type": "conditional-fixed-scope", "currency": "USD", "warranty_days": 90, "acceptance_required": true}. All outputs carry exact case, site, asset, revision, status and explicit current gaps. Mandatory operation requirements: current authenticated case authority; no irrelevant physical permit required for safe preparation.
## Quality checks
Human body fields: scope_description, cost_breakdown, exclusions, customer_terms. Require meaningful content and independently anchored prepared/source bodies, not a criteria-name list. Human delivery and qualified review bind exact report; owner/customer closure stays separate. Tests and actual failed/corrected records are in examples/methods/quote/.
## Tools needed
Use working-order.quote only under its typed contract and current principal/resource grants. Accountable role estimator. Imported executable content remains quarantined. Teach → Refine → Test → Save creates an immutable reviewed revision; preserve manual edits and accepted terms.
## Failure and handoff
Inspect the worked failure.json and corrected.json, with actual current change and result. Missing qualification or evidence yields an honest gap packet for safe preparation; review/execution must not claim clearance. Contact or payment remains separately authorized.

## Portable worked artifacts
This installable package includes worked-input.json, worked-failure.json and worked-result.json with actual synthetic values. The full kit also retains body-bearing human review and owner handoff in examples/methods/quote/. Catalog composition examples summarize IDs/versions here to avoid self-referential hash content; full resolved bundles live at the stated kit path.


## Exact declarations and later review
The human report must include declared_facts: exact operation, tenant, case ID and revision, site, asset, and performed_inputs under this operation's typed input schema. The host compares every field with the immutable preparation input. For installation this includes actual declared model and quantity; for inspection the exact inspected scope; for service plans the visit count, fee and response terms; for training the represented learner, paid hours and stipend; for grants the exact fund, amount and restricted purpose. These are attributed human declarations, not inferred facts or a physical certificate. The remaining operation-specific findings, measurements, provenance, limitations and customer response still require meaningful accountable human content. A qualified human must reconcile narrative with structured facts; the reference does not claim to read natural-language truth or detect every false narrative. Never fill a new human report by silently copying a different asset's sample. A mismatch requires a separately authenticated corrected body and qualified review.

Canonical preparation includes input_parameters and an exact source_binding ID, version and digest. Each new delivery, review or closure resolves the originating method's current source eligibility and effect-specific grants: equipment custody, represented learner or restricted fund, including current agreement revision. A withdrawn unsafe method blocks dependent new current claims even when a historical receipt exists. An approved distinct replacement can support a new preparation and report; it cannot rebind the old preparation. Checkpoint restoration preserves these canonical withdrawals, receipts and lineages. Safe held quote, incident and warranty preparation still reports the current relevant holds and remains available under relevant authority.

New reviews require current independent human qualification. A prior accepted review retains its exact report digest and accepted qualification/scope snapshot; later departure alone does not erase that qualified historical review. Closure may consume it only while report integrity, current owner/customer acceptance, originating source, resource grants, prerequisite evidence and current lineage remain valid. Explicit review/report revocation or supersession prevents a new closure; an old immutable returned receipt remains evidence of the earlier event, not present clearance.

## Limits

- Use only the capabilities the kit allows: working-order.quote

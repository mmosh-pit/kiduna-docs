---
name: practical-magic-procurement
description: "Prepare a funded, competence-aware shared shop order and allocation plan with no automatic purchase or authority transfer."
---

## Purpose
Prepare a funded, competence-aware shared shop order and allocation plan with no automatic purchase or authority transfer.

## When to use
Use for shared workshop and pooled procurement after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Member demand, exact SKU or machine specification, quotes, delivery/storage capacity, cost allocation, conflict disclosures and payment owner.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Collect permitted aggregated demand without disclosing private client drawings. Distinguish a bulk consumable order from a shared machine whose training, space and service costs continue.
2. Compare quotes on total landed cost and documented reliability. Include inspection, setup, maintenance, insurance, safe storage, tax and disposal; apparent discounts can be erased by coordination/freight.
3. Propose allocation and responsibility per Alliance in a signed inter-Alliance order. The seller/contracting principal, payable, custody and refund exposure must be singular and explicit.
4. Reserve approved funds and receiving capacity through actual owners before human purchase. On shortage or defective delivery record allocations and replacements fairly, preserving existing paid commitments.

## Output
A complete pooling-comparison with exact body and unresolved gates, using capability pm.procurement.prepare. Physical/service execution belongs to workshop-manager; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Unconflicted procurement reviewer confirms costs, specifications, capacities, vendor suitability and each party’s accepted obligations.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"individual_total_usd": 5400, "bulk_goods_usd": 4200, "freight_usd": 350, "coordination_usd": 300, "storage_usd": 150, "allocation_units": {"shop-a": 6, "shop-b": 4}}.
Decision and resulting artifact: Landed pooled cost 5000 USD versus 5400 USD separately; saving 400 USD (7.41%). Allocations shop-a 3000 USD and shop-b 2000 USD are proposed, not charged.
Human review/handoff: Unconflicted procurement reviewer confirms costs, specifications, capacities, vendor suitability and each party’s accepted obligations. The next owner is workshop-manager; no actual qualification or approval has been established in this offline case.
Failure and correction: Bulk resin requires storage controls the shared site lacks. Decline or change supplier/quantity; a cheaper quote does not override safe storage or client lead time.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_procurement`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.

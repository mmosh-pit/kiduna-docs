---
name: practical-magic-commission
description: "Convert a client need into a priced, revision-bound fabrication brief with explicit acceptance, excluded hazards, credit and rights."
---

## Purpose
Convert a client need into a priced, revision-bound fabrication brief with explicit acceptance, excluded hazards, credit and rights.

## When to use
Use for commission scope and change control after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Client brief revision, dimensions, intended use, delivery site, approver, budget ceiling, staged acceptance and reference rights.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Interview the authorized client about physical use and audience contact; distinguish a display model from a load-bearing or powered effect. Mark every unsupported performance claim unresolved.
2. Draw a deliverable matrix: quantity, scale, finish sample, material constraints, access requirements, design approval and final acceptance. Name the contracting entity, client approver, fabricator and independent reviewer.
3. Price design, material procurement, fabrication, inspection, packing, installation and warranty separately. Negotiate deposit liability and earned milestones; preserve a written stop/change route.
4. Issue the exact brief revision for client review. A new diameter, audience use or deadline creates a change order with cost/safety/rights effects; never silently amend accepted work.

## Output
A complete brief-pack with exact body and unresolved gates, using capability pm.commission.prepare. Physical/service execution belongs to commission-producer; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Authorized client and producer approve revision, material/finish tolerances and commercial terms; reviewer checks no promise exceeds qualification or capacity.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"client": "client-museum", "brief_revision": 3, "quantity": 2, "unit_price_usd": 9000, "deposit_fraction": 0.4, "design_fraction": 0.2, "fabrication_fraction": 0.4, "acceptance_fraction": 0.4, "intended_use": "static enclosed miniature", "excluded_uses": ["load bearing", "public handling", "powered motion"]}.
Decision and resulting artifact: Quote 18000 USD; refundable deposit 7200 USD; earned milestones 3600/7200/7200 USD. Brief v3 excludes load-bearing, handling and powered use. Client signs the exact specification before a physical order.
Human review/handoff: Authorized client and producer approve revision, material/finish tolerances and commercial terms; reviewer checks no promise exceeds qualification or capacity. The next owner is commission-producer; no actual qualification or approval has been established in this offline case.
Failure and correction: Client asks for moving jaws after approving static display. Block the new use, price a separate powered-effects review and secure v4 acceptance; retain v3 obligations.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_commission`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.

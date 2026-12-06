---
name: practical-magic-installation
description: "Prepare a venue-specific installation and acceptance dossier joining physical, electrical, software, accessibility and operator responsibilities."
---

## Purpose
Prepare a venue-specific installation and acceptance dossier joining physical, electrical, software, accessibility and operator responsibilities.

## When to use
Use for installation, mixed reality and venue commissioning after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Site survey, approved drawing, load/power/network requirements, venue authorizations, competent trades, commissioning protocol and rollback plan.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Survey actual access, egress, supports, power, environmental conditions and audience contact. Separate exhibition content from building/rigging/electrical work; competent licensed professionals determine applicable design and permits.
2. Freeze interfaces between shop and venue: shipping dimensions, mounting design, power isolation, controls/software versions, network/data collection, accessibility and emergency operation. No visitor tracking unless separately justified and consented.
3. Qualified trades install under approved plans and supervised access. Commission mechanical/electrical behavior, media synchronization, accessibility, operator training and fail-safe operation; record exact tested configuration.
4. Venue owner accepts only after independent required inspection and defects disposition. Hand over manuals, spare parts, maintenance intervals, warranty contacts, shutdown and rollback plan. A modified venue or software release needs impact review.

## Output
A complete commissioning-pack with exact body and unresolved gates, using capability pm.installation.prepare. Physical/service execution belongs to installation-manager; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Venue representative and independent qualified trades review actual configuration and defects; the agent checks record completeness only.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"site_id": "site-gallery-3", "drawing_revision": 3, "configuration_revision": 6, "required_checks": ["mechanical", "electrical", "accessibility", "operator-training"], "observation_refs": {"mechanical": "obs-mech-3", "electrical": "obs-elec-3", "accessibility": "obs-access-2", "operator-training": "obs-operator-9"}, "visitor_data_collection": false}.
Decision and resulting artifact: Site gallery-3 configuration v6 has four required observation references. Pack is eligible for independent venue review; no installation or safe-use certification is asserted.
Human review/handoff: Venue representative and independent qualified trades review actual configuration and defects; the agent checks record completeness only. The next owner is installation-manager; no actual qualification or approval has been established in this offline case.
Failure and correction: Venue changes mounting position after approval. Hold installation, obtain site/drawing revision and qualified load/egress review, then recommission the altered interfaces.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_installation`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.

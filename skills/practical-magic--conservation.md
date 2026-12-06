---
name: practical-magic-conservation
description: "Prepare a minimally invasive, consented conservation dossier and record qualified human treatment without inventing authenticity or reversibility."
---

## Purpose
Prepare a minimally invasive, consented conservation dossier and record qualified human treatment without inventing authenticity or reversibility.

## When to use
Use for cultural conservation and restoration after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Custody/provenance, object condition, significance and community interests, examination record, conservator competence, owner authorization and treatment alternatives.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Establish authorized custody and the object condition baseline using controlled images, dimensions, materials and damage mapping. Identify sacred, community, ownership, repatriation or legal questions before intervention.
2. Qualified conservator compares preventive care, no treatment, stabilization and restoration. Describe uncertainties, tests, sampling request, likely effects, documentation and future examination implications; do not promise complete reversibility.
3. Obtain exact owner/custodian authorization and any required cultural/legal permissions before sampling or treatment. Practitioner performs only within competence and facilities, with separate specialist consultation when needed.
4. Record actual materials, treatment locations, methods by reference, deviations and post-treatment condition. Supply storage/handling/display recommendations and restricted permanent records; public case studies need separate written permission.

## Output
A complete conservation-dossier with exact body and unresolved gates, using capability pm.conservation.prepare. Physical/service execution belongs to qualified-conservator; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Qualified conservator and authorized custodian confirm alternatives, scope, documentation, permissions and care recommendations. No attribution/authenticity claim without evidence.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"object_id": "object-panel-7", "condition_revision": 2, "intervention": "preventive-stabilization-proposal", "sampling_requested": false, "custodian_ref": "custodian-7", "treatment_record_refs": ["condition-map-2", "treatment-options-1"], "public_permission": false}.
Decision and resulting artifact: Object panel-7, condition v2: proposed preventive stabilization with no sampling. Only condition-map-2 and treatment-options-1 references enter the authorized dossier; public case study remains blocked.
Human review/handoff: Qualified conservator and authorized custodian confirm alternatives, scope, documentation, permissions and care recommendations. No attribution/authenticity claim without evidence. The next owner is qualified-conservator; no actual qualification or approval has been established in this offline case.
Failure and correction: New flaking discovered before treatment changes the condition baseline. Pause, document condition v3, seek conservator/custodian review and revised consent; do not retouch to conceal the change.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_conservation`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.

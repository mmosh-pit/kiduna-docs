---
name: practical-magic-prosthetics
description: "Prepare a consented fitting and wear plan for costumes and prosthetic makeup with exact materials, qualified application and private performer information."
---

## Purpose
Prepare a consented fitting and wear plan for costumes and prosthetic makeup with exact materials, qualified application and private performer information.

## When to use
Use for costume and skin-contact prosthetics after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Performer consent scope, design and product/batch list, qualified makeup/costume supervisor, fitting measurements, manufacturer instructions and removal plan.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Ask the performer for only the fit, access and sensitivity information needed by the qualified professional. Keep health information restricted; do not include it in client presentation or general Wisdom.
2. The professional evaluates intended contact, product labeling, compatibility, hygiene, wear duration and safe removal under applicable instructions. Unknown product provenance, declined consent or missing competence pauses contact work.
3. Conduct the fitting and any appropriate professional-directed checks under separate consent. Record comfort, movement, vision/breathing/hearing restrictions and agreed stop signal without pressuring the performer to tolerate harm.
4. Provide a privately held care/removal plan and a redacted production handoff with permitted wear limits and supervisor contact role. A changed adhesive, body area or design requires fresh review and consent.

## Output
A complete fitting-plan with exact body and unresolved gates, using capability pm.prosthetics.prepare. Physical/service execution belongs to prosthetic-supervisor; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Qualified makeup/costume professional and performer confirm exact fit/use; client acceptance never overrides performer consent.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"design_revision": 4, "product_batch": "silicone-stage-lot8", "contact_area": "forearm", "wear_limit_minutes": 60, "consent_ref": "consent-performer-4", "supervisor_ref": "qualified-makeup-1", "production_notes": ["forearm only", "supervised removal", "stop on discomfort"]}.
Decision and resulting artifact: Redacted fitting plan: forearm-only design v4, batch silicone-stage-lot8, proposed wear ceiling 60 minutes, supervised removal and stop-on-discomfort instruction. Consent is a referenced trusted record, never a self-certified boolean.
Human review/handoff: Qualified makeup/costume professional and performer confirm exact fit/use; client acceptance never overrides performer consent. The next owner is prosthetic-supervisor; no actual qualification or approval has been established in this offline case.
Failure and correction: Performer withdraws consent after fitting. Stop further application and disclosure; retain only legally required restricted audit references, supply a non-contact alternative and new acceptance.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_prosthetics`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.

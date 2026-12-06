---
name: practical-magic-props
description: "Prepare and supervise one approved physical build with drawing control, tolerances, safe shop operations and inspectable handover."
---

## Purpose
Prepare and supervise one approved physical build with drawing control, tolerances, safe shop operations and inspectable handover.

## When to use
Use for props, miniatures and scenic fabrication after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Dimensioned drawing, scale, approved material schedule, mockup, competent maker, workshop risk assessment and client finish sample.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Break the drawing into independently measurable components. Establish a datum, scale, tolerance and fit test; a scenic appearance piece carries an explicit nonstructural limitation.
2. Qualified shop lead selects and supervises machining, cutting, assembly and finishing under the shop procedures. This method does not teach machine settings or waive guarding, extraction or personal protection.
3. Record batch, revision, maker, deviations, measured dimensions and photographs limited to permitted views. Quarantine cracked parts or undocumented material substitutions; rework only under approved change control.
4. Independent checker compares the finished piece to the agreed datum/tolerance and finish sample. Package with lifting/handling restrictions, repairable joints, transport plan and client acceptance checklist.

## Output
A complete fabrication-inspection with exact body and unresolved gates, using capability pm.props.prepare. Physical/service execution belongs to lead-fabricator; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Qualified independent checker confirms dimensions, finish, joints and safe intended use; the tool calculates deviation and does not certify the object.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"drawing_revision": 3, "scale_denominator": 12, "target_width_mm": 600, "measured_width_mm": 601.2, "tolerance_mm": 2, "material_batch": "board-lot-17", "nonstructural": true}.
Decision and resulting artifact: Width deviation 1.2 mm is inside the proposed ±2 mm tolerance; dimensional check is eligible for independent human review. Nonstructural miniature, batch board-lot-17, drawing v3.
Human review/handoff: Qualified independent checker confirms dimensions, finish, joints and safe intended use; the tool calculates deviation and does not certify the object. The next owner is lead-fabricator; no actual qualification or approval has been established in this offline case.
Failure and correction: A trial width of 604 mm exceeds tolerance. Mark rework required, retain evidence of the rejected piece, adjust under shop supervision, and resubmit measurement 601.2 mm as a new record.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_props`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.

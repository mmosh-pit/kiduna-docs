---
name: practical-magic-maintenance
description: "Prepare a scoped service or recall work order from an actual fault and preserve safe custody until verified repair."
---

## Purpose
Prepare a scoped service or recall work order from an actual fault and preserve safe custody until verified repair.

## When to use
Use for maintenance, warranty and recall after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Asset and installed configuration, fault report, warranty terms, risk triage, authorized contact, maintenance history and qualified technician.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Triage whether use must stop; the accountable human determines immediate isolation or public protection. Log exact asset/configuration and affected serial range without diagnosing beyond evidence.
2. Verify warranty/contract scope and obtain permission for access, repair and any charge. Select a competent technician and approved service information; do not provide improvised hazardous repairs.
3. Technician records diagnosis, replaced parts, software revisions, test protocol and actual results. Repeat all checks affected by the repair; unrelated valid evidence may remain, with explicit reasoning.
4. Notify only current authorized operators of the scoped service status. Recall remains open until every affected custodian responds or escalation is documented; no automatic success from an email attempt.

## Output
A complete recall-tracker with exact body and unresolved gates, using capability pm.maintenance.prepare. Physical/service execution belongs to service-technician; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Independent competent reviewer confirms repair scope, exact serial/configuration and test evidence; operator acknowledgement is separate from repair approval.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"asset_id": "asset-dragon-2", "fault_revision": 1, "severity": "stop-use", "serials": ["DR2-01", "DR2-02"], "acknowledged_serials": ["DR2-01"], "repair_record_ref": null}.
Decision and resulting artifact: Recall covers DR2-01 and DR2-02; DR2-02 remains unacknowledged and use remains suspended. No repair completion or external notification is implied.
Human review/handoff: Independent competent reviewer confirms repair scope, exact serial/configuration and test evidence; operator acknowledgement is separate from repair approval. The next owner is service-technician; no actual qualification or approval has been established in this offline case.
Failure and correction: Repair was recorded against controller v4 while installed unit is v5. Reject mismatch, investigate exact configuration and retest under correct revision before any return to use.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_maintenance`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.

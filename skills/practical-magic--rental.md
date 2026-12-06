---
name: practical-magic-rental
description: "Coordinate exact physical assets using current condition, custody, insurance and nonoverlapping reservations."
---

## Purpose
Coordinate exact physical assets using current condition, custody, insurance and nonoverlapping reservations.

## When to use
Use for rental inspection, reservation and return after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Asset identity/serial, intended use, inspection revision/expiry, owner rights, borrower terms, pickup-return interval and deposits/damage policy.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Inspect the exact asset through a competent technician before each release and after return; verify permitted use, inventory, accessories, transport, cleaning and insurance. Ownership of the design is not physical asset custody authority.
2. Normalize pickup/return instants to UTC and reserve with turn-around time. Lock the same asset identity transactionally so two shops cannot promise overlapping gear.
3. Human custodian records condition at transfer with borrower acknowledgement. Rental payment/deposit obligations are separate from the reservation; damaged or recalled assets cannot be released from cache.
4. Compare return condition to signed issue evidence. Quarantine damage, open fair dispute/review and quote repair; never debit automatically. Release resource hold after custody confirmation, then re-inspect before another rental.

## Output
A complete reservation-plan with exact body and unresolved gates, using capability pm.rental.prepare. Physical/service execution belongs to asset-custodian; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Custodian and borrower confirm exact serial/condition and custody; technician clears current inspection, independently from financial dispute.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"asset_id": "asset-miniature-12", "starts_at": "2027-01-12T09:00:00-05:00", "ends_at": "2027-01-14T18:00:00-05:00", "turnaround_hours": 12, "inspection_ref": "inspection-12-v3", "borrower_ref": "borrower-3"}.
Decision and resulting artifact: Asset miniature-12 requested from 2027-01-12 14:00 UTC through 2027-01-15 11:00 UTC including 12-hour turnaround. Conditional reservation requires current trusted inspection and use grant.
Human review/handoff: Custodian and borrower confirm exact serial/condition and custody; technician clears current inspection, independently from financial dispute. The next owner is asset-custodian; no actual qualification or approval has been established in this offline case.
Failure and correction: A return photo shows a cracked base. Quarantine asset and block queued reservations; obtain qualified repair and inspection v4 before offering replacement dates, with a separate damage dispute.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_rental`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.

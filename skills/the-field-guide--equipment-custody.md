---
name: equipment-custody
description: Reserve, lend, inspect and maintain field equipment; use for The Field Guide field-learning and evidence workflows.
---

## Purpose
Reserve, lend, inspect and maintain field equipment. This method teaches preparation and review; host grants and professional judgment remain separate.

## When to use
Invoke when reserve, lend, inspect and maintain field equipment is the requested finite result. Select this package rather than loading every method.

## Inputs
owned serial, service record, date window, borrower qualification and agreement. Also require authenticated principal, Activity/case revision, permission references, exact selected method version and stop conditions. Unknowns remain explicit.

## Steps
1. Check owner/custodian, serial and inspection revision; verify intended activity and borrower training match instrument constraints.

2. Reserve half-open time window atomically against other reservations and actual inventory; travel, cleaning and inspection buffer count as unavailable.

3. Record condition, calibration, accessories and deposit/subsidy terms before checkout; no normal-wear charge added after acceptance.

4. At handover verify authorized recipient and signature; a reservation receipt is not proof of physical receipt.

5. Upon return compare condition fairly, log moisture/contamination and quarantine any fault. Acknowledge return does not release an unsafe instrument.

6. Qualified technician records test and serial-specific release. Refund deposits through separate confirmed finance effect; disputed damage goes to disinterested review.

## Output
### Complete worked example

Scope E-3 reserved [10:00,16:00), clean buffer until 18:00. A 15:00 booking conflicts, 18:00 is eligible only after inspection. Return records wet lens, quarantine rev3; technician test T-9 after drying and optical check releases rev4. No automatic damage charge.

Output envelope contains proposed/held/reviewed status, exact case/resource revision, artifact paths, evidence limits, accountable human and next permitted step. No mock result is field evidence.

## Quality checks
Check the actual output against each step, preserve provenance and accepted terms, and confirm independent domain review before delivery/publication. The paired offline test `test_reservation_conflict` probes the named failure; model use quality is not established by it.

## Limits
Hidden owner, double booking, overdue inspection, absent training or wet return: block checkout; suggest alternative serial/date or inspected loaner.

## Capabilities and dependencies
Typed Tool `gear.reserve` is mocked/offline; import is a method, not permission. Only assigned reviewed version may run, and actual external use requires separate account/grant/current consent. See manifest for executable dependency declaration. Scripts imported with Skills remain quarantined; kit reference code is reviewed authoring code, not imported user execution.

## Full input-to-handoff artifact
See [worked-case.json](worked-case.json) for actual input values, step decisions, complete output, handoff and failure/correction. These are authored synthetic examples; executable counterpart is in the named test.

## Executed typed artifacts
Read `runtime-cases.json` for this method’s complete synthetic inputs, actual dispatched typed outputs, exact-artifact review handoff and current-revision denial/correction. The original worked case above remains the full human procedure; these records expose its bounded callable preparation/claim contracts.

## Tools needed

- gear.reserve
- activity.close
- artifact.review
- gear.transition
- physical.attest

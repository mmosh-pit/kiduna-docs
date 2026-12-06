---
name: utility-belt-monitoring
description: "Perform the scoped Utility Belt monitoring method with qualified human authority, exact evidence and independent review."
---

# Read-only monitoring anomaly triage

## Steps

Version 1.0.0. Trigger: a scoped request for this utility service. Owner: Duty utility operator. Independent reviewer: Independent instrumentation/data-quality reviewer. Use only exact jurisdiction/asset/service appointment. No AI infrastructure control, professional certification, permit issuance or emergency command. Inputs/results are typed in adjacent schemas; examples are synthetic.

1. Verify authenticated read-only source, sensor-to-asset mapping, calibration, units, timestamps, quality flags and monitoring agreement. Missing telemetry is an unknown state, never evidence of safe operation.

2. Apply only the accepted reviewed threshold/logic revision, with deadbands and persistence designed by qualified operator; no model-generated operating setpoints.

3. Prepare minimum anomaly packet containing actual measurement, trend, quality, asset, plan and relevant maintenance context for the named duty operator. Do not broadcast critical infrastructure maps.

4. Human operator checks field conditions through trained staff and decides response under facility procedures. Communications loss uses an independent human contingency route; AI queue availability cannot be a safety layer.

5. Record acknowledgement and disposition; independent data reviewer verifies a false alarm or corrected sensor before revising analytical rules. Keep alerts, physical findings and service availability metrics distinct.

Mandatory acceptance: fresh authenticated correctly mapped measurement; exact reviewed threshold and read-only boundary; named operator acknowledgement or honest pending escalation. Exact observations bind principal, asset, plan, accepted commitment, submission revision/hash and criterion. Review, closure, outcome and settlement remain separate.

Failure/recovery: Stale sensor or unknown units: data-quality hold, do not mark normal, route to instrument technician/operator and preserve last reliable observation timestamp.

Teach → Refine → Test → Save: preserve base/manual/source versions, quarantine code, professionally review safety changes, test affected cases and publish immutable revision. Skill permissions: none. Runtime selects reviewed methods; unrecognized work returns to authoring. Physical/technical judgment is human and has not been performed by the reference.

## Round01 repair contract
Require result.asset == accepted_input.asset; a well-typed different entity is rejected even when its observations and result hash are internally consistent. Canonical asset identities remain bound to the accepted input and current rights. Changes need a new explicit accepted specification and distinct observations; pending effects retain their original snapshot.

## Purpose

- Perform the scoped Utility Belt monitoring method with qualified human authority, exact evidence and independent review.

## When to use

- Read-only monitoring anomaly triage

## Quality checks

- tests/test_repairs.py
- tests/test_utility.py
- Reviewed by: Independent instrumentation/data-quality reviewer

## Tools needed

- ub.monitoring.flag.record
- ub.monitoring.flag.record.prepare

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: ub.monitoring.flag.record, ub.monitoring.flag.record.prepare

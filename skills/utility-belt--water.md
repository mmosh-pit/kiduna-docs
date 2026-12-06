---
name: utility-belt-water
description: "Perform the scoped Utility Belt water method with qualified human authority, exact evidence and independent review."
---

# Drinking-water loss assessment and sampling coordination

## Steps

Version 1.0.0. Trigger: a scoped request for this utility service. Owner: Certified drinking-water operator of record. Independent reviewer: Independent qualified water-quality reviewer. Use only exact jurisdiction/asset/service appointment. No AI infrastructure control, professional certification, permit issuance or emergency command. Inputs/results are typed in adjacent schemas; examples are synthetic.

1. Operator verifies system category, certification scope, permit/regulator requirements and sampling plan. Obtain owner authorization, customer notice/privacy and instrument calibration records.

2. Reconcile system input, authorized consumption and apparent meter error over the same boundary/period. Treat estimates as uncertain; pressure manipulation or valve exercise is not authorized by an analytical finding.

3. For required samples, qualified personnel use regulator/laboratory-approved locations, containers, preservation, timing and chain of custody. Document each actual sample/site/time/collector/lab receipt; do not invent universal limits or substitute telemetry for laboratory evidence.

4. Operator reviews lab quality flags and exact applicable limits/reporting duties; potential public-health concern follows official operator/regulator emergency and public-notice procedures without waiting for a DUNA vote.

5. Issue restricted assessment and follow-up work order; independent water reviewer checks exact data, loss arithmetic and uncertainties. Only competent authorized authorities make compliance/potability determinations.

Mandatory acceptance: same-boundary water balance valid; actual sample chain/quality and operator responsibility resolved; no unqualified potability or compliance assertion. Exact observations bind principal, asset, plan, accepted commitment, submission revision/hash and criterion. Review, closure, outcome and settlement remain separate.

Failure/recovery: Missing chain-of-custody or suspect result: mark unusable, alert operator, resample under approved plan and follow applicable protective procedure; never average away an exceedance.

Teach → Refine → Test → Save: preserve base/manual/source versions, quarantine code, professionally review safety changes, test affected cases and publish immutable revision. Skill permissions: none. Runtime selects reviewed methods; unrecognized work returns to authoring. Physical/technical judgment is human and has not been performed by the reference.

## Round01 repair contract
Require result.system_id == accepted_input.system_id; a well-typed different entity is rejected even when its observations and result hash are internally consistent. Canonical asset identities remain bound to the accepted input and current rights. Changes need a new explicit accepted specification and distinct observations; pending effects retain their original snapshot.

## Purpose

- Perform the scoped Utility Belt water method with qualified human authority, exact evidence and independent review.

## When to use

- Drinking-water loss assessment and sampling coordination

## Quality checks

- tests/test_repairs.py
- tests/test_utility.py
- Reviewed by: Independent qualified water-quality reviewer

## Tools needed

- ub.water.assessment.issue
- ub.water.assessment.issue.prepare

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: ub.water.assessment.issue, ub.water.assessment.issue.prepare

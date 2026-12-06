---
name: utility-belt-assessment
description: "Perform the scoped Utility Belt assessment method with qualified human authority, exact evidence and independent review."
---

# Energy and water assessment with defensible baseline

## Steps

Version 1.0.0. Trigger: a scoped request for this utility service. Owner: Qualified utility assessor. Independent reviewer: Independent qualified assessment engineer. Use only exact jurisdiction/asset/service appointment. No AI infrastructure control, professional certification, permit issuance or emergency command. Inputs/results are typed in adjacent schemas; examples are synthetic.

1. Verify meter identity, units, interval timestamps, calibration/quality flags and period coverage against utility records; separate billed totals from modeled end uses. Record missing data and weather/occupancy changes.

2. Qualified assessor plans nonintrusive walkthrough with site escort and local hazard briefing. No enclosure opening, excavation, sampling, confined-space entry or manipulation under this assessment method.

3. Reconcile annual and interval totals, peak load, water balance and known process demand. Identify measured, inferred and unknown quantities; do not extrapolate short anomalies into annual savings without a justified model.

4. Compare efficiency, leak investigation and no-project options with assumptions, uncertainty, full lifecycle costs and affordability impact. Avoid adding overlapping savings measures.

5. Independent engineer reviews baseline provenance and calculations; customer accepts report only within scope. Post-installation measurement requires a separate accepted measurement plan.

Mandatory acceptance: meter-period-unit quality and uncertainty explicit; nonoverlapping bounded savings arithmetic; independent engineering review and no guaranteed-performance claim. Exact observations bind principal, asset, plan, accepted commitment, submission revision/hash and criterion. Review, closure, outcome and settlement remain separate.

Failure/recovery: Meter totals disagree or occupancy changed: quarantine affected estimate, obtain correct interval data or issue explicitly incomplete findings; no investment recommendation from fabricated baseline.

Teach → Refine → Test → Save: preserve base/manual/source versions, quarantine code, professionally review safety changes, test affected cases and publish immutable revision. Skill permissions: none. Runtime selects reviewed methods; unrecognized work returns to authoring. Physical/technical judgment is human and has not been performed by the reference.

## Round01 repair contract
Require result.site_id == accepted_input.site_id; a well-typed different entity is rejected even when its observations and result hash are internally consistent. Canonical asset identities remain bound to the accepted input and current rights. Changes need a new explicit accepted specification and distinct observations; pending effects retain their original snapshot.

## Purpose

- Perform the scoped Utility Belt assessment method with qualified human authority, exact evidence and independent review.

## When to use

- Energy and water assessment with defensible baseline

## Quality checks

- tests/test_repairs.py
- tests/test_utility.py
- Reviewed by: Independent qualified assessment engineer

## Tools needed

- ub.assessment.issue
- ub.assessment.issue.prepare

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: ub.assessment.issue, ub.assessment.issue.prepare

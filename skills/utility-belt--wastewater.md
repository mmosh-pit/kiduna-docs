---
name: utility-belt-wastewater
description: "Perform the scoped Utility Belt wastewater method with qualified human authority, exact evidence and independent review."
---

# Wastewater permit and maintenance review

## Steps

Version 1.0.0. Trigger: a scoped request for this utility service. Owner: Certified wastewater operator of record. Independent reviewer: Independent wastewater compliance engineer. Use only exact jurisdiction/asset/service appointment. No AI infrastructure control, professional certification, permit issuance or emergency command. Inputs/results are typed in adjacent schemas; examples are synthetic.

1. Resolve discharge destination, actual permit holder, limits/averaging, sampling and reporting requirements with the permitting authority; sewer discharge can require different local controls.

2. Operator examines process records, maintenance history, inflow/infiltration, pump reliability and actual laboratory results. Qualified site personnel assess biological, chemical, electrical, gas and confined-space hazards before any physical task.

3. Compute flow-weighted loads with correct units and period alignment. A single compliant sample does not prove monthly permit compliance; missing quality controls require qualification.

4. Plan preventive maintenance and contingency capacity, sludge/residuals disposal, spill response and any bypass/reporting authorization through actual operator procedures. No AI dose change, valve command or discharge permission.

5. Independent reviewer checks permit-specific calculations and exceptions. Submit statutory reports only through the legally authorized signer, separate from internal report acceptance.

Mandatory acceptance: actual permit/sample/period linked; load units and permit averaging limits explicit; operator owns maintenance, emergencies and reporting. Exact observations bind principal, asset, plan, accepted commitment, submission revision/hash and criterion. Review, closure, outcome and settlement remain separate.

Failure/recovery: Suspected spill, gas hazard or abnormal effluent: keep personnel clear, notify trained operator/emergency route immediately, preserve factual records and legally required reporting; no untrained rescue entry.

Teach → Refine → Test → Save: preserve base/manual/source versions, quarantine code, professionally review safety changes, test affected cases and publish immutable revision. Skill permissions: none. Runtime selects reviewed methods; unrecognized work returns to authoring. Physical/technical judgment is human and has not been performed by the reference.

## Round01 repair contract
Require result.system_id == accepted_input.system_id; a well-typed different entity is rejected even when its observations and result hash are internally consistent. Canonical asset identities remain bound to the accepted input and current rights. Changes need a new explicit accepted specification and distinct observations; pending effects retain their original snapshot.

## Purpose

- Perform the scoped Utility Belt wastewater method with qualified human authority, exact evidence and independent review.

## When to use

- Wastewater permit and maintenance review

## Quality checks

- tests/test_repairs.py
- tests/test_utility.py
- Reviewed by: Independent wastewater compliance engineer

## Tools needed

- ub.wastewater.review.issue
- ub.wastewater.review.issue.prepare

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: ub.wastewater.review.issue, ub.wastewater.review.issue.prepare

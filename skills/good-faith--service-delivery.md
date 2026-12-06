---
name: good-faith-service-delivery
description: a community partner proposes charitable work; prepare bounded proposed work using reviewed templates.
version: 1.0.0
---
# Service Delivery

Trigger: a community partner proposes charitable work. Nontrigger: unrequested contact, automatic enrollment, unknown executable behavior or professional certification.
Inputs: Actual need, program eligibility, restricted funding, qualified staffing.
Outputs: the complete charitable-occurrence body and exact domain failure/handoff shown below, with no inferred authority.

Procedure: Confirm program scope and dignity/no-conversion condition. Verify resources, lawful permits/insurance, safe staffing and safeguarding where applicable. Allocate under actual rules and reserve resources. Humans deliver service and record proportionate aggregate outputs. Independent finance reviewer reconciles restricted funds and unspent balances. Route complaints and safety issues to qualified leads.

Preconditions: current principal/representation, exact catalog pins, purpose-limited evidence and actual resource/qualification review for affected operations. Missing production grants still permits public explanation/local authoring.
Allowed capabilities: finance.prepare, resources.reserve, evidence.submit. Each is a typed offline capability with production binding absent; the method grants no access.
Reviewer: activity-specific qualified independent role in work/activities.json. Return material exceptions with owner and acceptance criterion.

## Purpose
Produce the concrete charitable-occurrence result below while preserving Good Faith autonomy, actual scope and professional boundaries.

## When to use
Use the trigger and nontrigger above. This case is synthetic; it does not appoint operators or activate services.

## Inputs
The complete input and resulting artifacts are in [worked-case.json](worked-case.json).

```json
{
  "program": "synthetic:gf:meals-1",
  "revision": 1,
  "restricted_opening": 500,
  "currency": "USD",
  "fund_terms": "meals-only; no operating administration",
  "units": 12,
  "unit_cost": 25,
  "qualified_supervisor": "synthetic:gf:program-lead",
  "religious_participation_required": false,
  "consent_current": true
}
```

## Steps
1. Check fund terms permit this program and not central overhead; supervisor and program/venue controls must be actual before operation.
2. Reserve 12 meals × 25 USD = 300; identify custody and capacity before human distribution.
3. Humans record delivered aggregate units only; no beneficiary names to sponsors or required worship.
4. Independent finance review reconciles 500 − 300 = 200 restricted unspent, retained/returned under actual fund terms.

## Output
```json
{
  "kind": "charitable-occurrence",
  "program": "synthetic:gf:meals-1",
  "planned_units": 12,
  "planned_cost": 300,
  "restricted_unspent": 200,
  "currency": "USD",
  "state": "draft-ready-for-human",
  "actual_delivery_proven": false,
  "impact_proven": false
}
```

## Human review and return handoff
Program lead releases safe operation; custodian hands over supplies; independent finance reviewer reconciles restriction; complaints have independent alternate.

## Failure, correction and recovered result
Failure input: qualified supervisor missing.
Expected hold: hold occurrence, no delivered-meals claim.
Correction: program owner verifies qualified alternate and exact revised occurrence review.
Recovered output: "draft readiness restored, actual delivery still requires human evidence".

## Quality checks
Match the exact input/output body and digest, mandatory domain lines, scope/revision and required qualification. Do not confuse local artifact construction with actual delivery, adoption or settlement. Tests: `test_repaired.test_method_service_delivery` validates the computed outputs and failure/correction. Language quality/model evaluation remains not run.

## Tools needed

- finance.prepare
- resources.reserve
- evidence.submit

## Limits

- Use only the capabilities the kit names for this skill: finance.prepare, resources.reserve, evidence.submit

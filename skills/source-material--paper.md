---
name: source-material-paper
description: Reconcile paper moisture and grade deductions for an exact permitted Source Material case.
---
# Reconcile paper moisture and grade deductions

## Purpose
Paper moisture-normalized mass and transparent deduction schedule. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "lot_id": "lot-1",
  "wet_kg": 8000.0,
  "moisture_fraction": 0.15,
  "reference_moisture": 0.1,
  "prohibitives_kg": 80.0,
  "unit_cents_per_kg": 12
}
```

## Steps
Confirm paper grade, source segregation, coatings and prohibited contaminants under exact buyer terms. Qualified inspector samples moisture across the load and records instrument calibration, locations and uncertainty; one surface reading cannot represent the bale. Record prohibitives separately and define whether deducted before moisture normalization. Here the proposed calculation removes prohibitives first, then normalizes remaining dry mass to agreed reference moisture. Retain wet mass, dry mass and settlement-equivalent mass so parties can audit. If moisture or contamination exceeds terms, preserve custody and do not silently regrade or double deduct. Independent inspector reviews the method and finance receives a proposed reconciliation, not a settled invoice.

## Output
Paper moisture-normalized mass and transparent deduction schedule. Accountable role: Paper quality inspector. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/paper.json. No generic digest substitutes for the service result.

## Worked decision
(8,000−80)×(1−0.15)/(1−0.10)=7,480kg normalized; at12cents/kg proposed89,760cents. Missing sampling positions blocks quality clearance; corrected report supplies representative positions and new review.

## Quality checks
grade-definition; moisture-sampling; prohibitives-inspection; agreed-deduction-terms. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_paper plus alternate-input and scope controls.

## Tools needed
Capability sm.paper; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.paper

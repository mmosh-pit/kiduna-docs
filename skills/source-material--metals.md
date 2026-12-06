---
name: source-material-metals
description: Prepare a segregated metals lot specification for an exact permitted Source Material case.
---
# Prepare a segregated metals lot specification

## Purpose
Metals lot mass/specification and proposed value statement. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "lot_id": "lot-1",
  "grade": "ferrous-turnings",
  "gross_kg": 12000.0,
  "tare_kg": 2000.0,
  "contamination_fraction": 0.02,
  "unit_cents_per_kg": 30
}
```

## Steps
Confirm seller title and whether the exact material is a product, byproduct or waste under local determination. Keep alloy families, source processes, coatings, oils, batteries and sealed containers separate; do not infer chemistry from a photo. Qualified specialist designs inspection/sampling and laboratory needs using buyer specification. Capture gross/tare, scale identity/calibration, units, time and retained sample; record contamination basis and deductions separately. Compare actual report to current buyer acceptance, quote validity and transport requirements. Prepare net eligible mass and price calculation; retain exceptions and title-transfer point in terms. Operator signs actual observations, independent metals reviewer checks sample/lot identity, then lot owner accepts a disposition decision. No remote purity certification.

## Output
Metals lot mass/specification and proposed value statement. Accountable role: Metals quality specialist. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/metals.json. No generic digest substitutes for the service result.

## Worked decision
12,000kg gross minus2,000kg tare gives10,000kg;2% deduction gives9,800kg and294,000cents at30cents/kg. Oil uncertainty holds dispatch; corrected scoped inspection changes the report and requires new exact review.

## Quality checks
title-chain; scale-calibration; alloy-and-contamination-report; buyer-grade-acceptance. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_metals plus alternate-input and scope controls.

## Tools needed
Capability sm.metals; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.metals

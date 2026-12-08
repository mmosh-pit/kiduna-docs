---
name: source-material-facilities
description: Plan shared sorting and processing capacity for an exact permitted Source Material case.
---
# Plan shared sorting and processing capacity

## Purpose
Facility mass balance, bottleneck and staged investment dossier. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "site_id": "site-1",
  "process": "sorting-baling",
  "input_tonnes": 120.0,
  "throughput_tonnes_per_hour": 3.0,
  "machine_hours": 32.0,
  "staff_hours": 100.0,
  "staff_hours_per_tonne": 0.8,
  "yield_fraction": 0.9,
  "capex_cents": 12000000
}
```

## Steps
Preserve future physical sorting, shredding, baling, washing, repair and actual processing as real services with premises, workforce, equipment and liability. Engineer evaluates process/layout, fire/dust/noise/water/emissions, maintenance, isolation, emergency response and residual disposal under applicable local rules. Obtain actual operating permits, insurance and competent staff before intake. Balance input, output, rejects and losses; bottleneck throughput by both machine and qualified labor, never free volunteer infinity. Price capex, commissioning, downtime, residues, rent and working capital. Independent engineer reviews design; facility owner signs staged commissioning and operating handoff separately. This plan cannot certify or start equipment.

## Output
Facility mass balance, bottleneck and staged investment dossier. Accountable role: Qualified facility engineer and operations lead. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/facilities.json. No generic digest substitutes for the service result.

## Worked decision
120t demand exceeds32h×3t/h=96t machine capacity while labor allows125t. Planned96t produces86.4t output at90%,9.6t residues and24t unmet demand. Purchased capacity must carry real cost even if unused.

## Quality checks
site-and-process-permits; engineered-safety-plan; equipment-maintenance-and-competence; input-and-output-classification; funded-capacity-and-residue-route. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_facilities plus alternate-input and scope controls.

## Tools needed
Capability sm.facilities; methods grant no tools. Dependencies: formation, transport. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.facilities

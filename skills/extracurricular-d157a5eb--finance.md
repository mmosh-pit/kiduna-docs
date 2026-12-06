---
name: extracurricular-finance
description: Calculate capacity and cash scenarios for the exact permitted Extracurricular Activities case.
---
# Calculate capacity and cash scenarios
## Purpose
Regenerable monthly and annual income/cash/capacity model with sensitivity.
## When to use
Use for calculate capacity and cash scenarios with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "records-1",
  "use": "planning",
  "scenario": "base",
  "capacity_factor": 1.0,
  "cost_factor": 1.0,
  "collection_lag": 0,
  "compute_factor": 1.0,
  "downtime": 0.1,
  "paid_expansion_hours": 0.0
}
```
## Steps
Load the single canonical assumptions input. Limit each service by qualified labor, inspected equipment, room seats, parts inventory, downtime and finite committed volunteer hours; funded purchased capacity costs money even when unused. Calculate price×fulfilled units, labor/parts/returns losses and genuine restricted funding separately. Reconcile monthly24 and annual5 flows versus closing stocks, central/Alliance eliminations, per-vintage depreciation and cash with collections lag. Negative unfinanced cash remains an explicit conditional funding gap, never a hidden financing assumption.
## Output
Regenerable monthly and annual income/cash/capacity model with sensitivity.
Human owner: finance steward. Actual output body example is in examples/methods/finance.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Zero qualified capacity reduces physical delivery revenue to zero while fixed costs persist. Purchased20h expansion incurs its cost even unused; parts shortage constrains repairs. Late collection lowers cash and increases receivables without falsely changing earned revenue.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: exact scoped artifact and applicable human judgment. Test the named test_finance case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.finance; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/finance.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Existing availability sensitivity is bounded0..1: finite volunteer, equipment and room capacity cannot be multiplied into free expansion. Separately purchased qualified hours remain charged even unused; installed equipment/room ceilings remain finite.

## Limits

- Use only the capabilities the kit allows: ea.finance

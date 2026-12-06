---
name: source-material-impact
description: Prepare defensible material-flow and public-benefit report for an exact permitted Source Material case.
---
# Prepare defensible material-flow and public-benefit report

## Purpose
Mass balance and distinctly modeled impact statement. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "period": "2027-01",
  "received_kg": 10000.0,
  "accepted_downstream_kg": 9000.0,
  "rejected_kg": 700.0,
  "inventory_change_kg": 300.0,
  "model_factor_tco2_per_tonne": 0.4
}
```

## Steps
Reconcile opening inventory plus received minus accepted/rejected/losses to closing stock; retain units and lot IDs to avoid double-counting transfers between Alliances. Distinguish eligible input, measured diverted mass and downstream acceptance; a listing or shipment alone is no outcome. Define counterfactual and material-specific model/version before estimating emissions; EPA WARM is a high-level comparison, not proof of site-specific avoided emissions. Report wage/hours and community outcomes with consent and uncertainty. Independent measurement reviewer checks complete mass balance, boundaries and claims; owner authorizes a reviewed aggregate public release separately.

## Output
Mass balance and distinctly modeled impact statement. Accountable role: Impact measurement lead. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/impact.json. No generic digest substitutes for the service result.

## Worked decision
10,000=9,000accepted+700rejected+300inventory; balanced. Illustrative0.4tCO2/t×9t=3.6modeled tCO2 only, not measured avoided emissions. Changed inventory200creates100kg unresolved mass and blocks verified impact wording.

## Quality checks
unique-custody-and-weight-evidence; downstream-acceptance; baseline-and-counterfactual-method; public-disclosure-review. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_impact plus alternate-input and scope controls.

## Tools needed
Capability sm.impact; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.impact

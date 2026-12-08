---
name: source-material-plastics
description: Prepare resin and contamination qualification for an exact permitted Source Material case.
---
# Prepare resin and contamination qualification

## Purpose
Resin qualification comparison and sorting/rejection alternatives. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "lot_id": "lot-1",
  "resin": "HDPE",
  "gross_kg": 5000.0,
  "contamination_fraction": 0.08,
  "moisture_fraction": 0.02,
  "buyer_max_contamination": 0.03
}
```

## Steps
Separate resin, color and prior use; label mixtures, additives, multilayer products and unknown residues. Obtain the buyer’s actual specification and end use before choosing tests. Qualified staff determine representative sample and lab analyses; a recycling symbol is insufficient. Compute usable mass transparently from agreed deduction basis; do not apply overlapping moisture and contamination deductions twice. Compare contamination to buyer maximum, describe rejection/sorting alternatives and who pays. Food-contact suitability and chemical recycling are separate qualified approval pathways, never inferred from resin identity. Independent polymer reviewer signs the exact report; owner selects sorting, rematch or rejection before transport.

## Output
Resin qualification comparison and sorting/rejection alternatives. Accountable role: Polymer quality specialist. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/plastics.json. No generic digest substitutes for the service result.

## Worked decision
5,000kg with8% contamination and2% moisture on distinct wet-mass fractions yields4,500kg indicative usable mass but fails a3% contamination cap. Sorting correction to2% contamination produces4,800kg; actual buyer acceptance remains required.

## Quality checks
resin-identification; additives-use-history; representative-sample; buyer-end-use-spec. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_plastics plus alternate-input and scope controls.

## Tools needed
Capability sm.plastics; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.plastics

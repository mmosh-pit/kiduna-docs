---
name: source-material-sampling
description: Prepare laboratory sampling and chain plan for an exact permitted Source Material case.
---
# Prepare laboratory sampling and chain plan

## Purpose
Lab sampling schedule, sample identifiers and custody form. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "lot_id": "lot-1",
  "lab_id": "lab-1",
  "strata": 4,
  "increments_per_stratum": 3,
  "sample_grams": 250,
  "test_panel": [
    "moisture",
    "metals"
  ]
}
```

## Steps
Ask the laboratory and buyer to define decision threshold, sampling unit, method, uncertainty and retention before collection. Qualified sampler identifies heterogeneity and safe access, stratifies the actual lot and chooses representative increments, blanks/duplicates and handling without exposing untrained people. Number containers and record lot, location, time, sampler, seals, conditions, custody transfers and lab acceptance. Record deviations and chain breaks immediately. Preserve the distinction between a sampling plan and actual sample results. Lab reports method/detection limits/uncertainty; independent quality reviewer checks lot identity and decision fitness, then commissioning owner closes the report and decides any resampling.

## Output
Lab sampling schedule, sample identifiers and custody form. Accountable role: Qualified sampler and laboratory lead. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/sampling.json. No generic digest substitutes for the service result.

## Worked decision
4strata×3increments=12containers at250g=3,000g planned. A broken custody seal invalidates affected evidentiary use; corrected new sample IDs and an actual reissued report require independent review. The old report remains history.

## Quality checks
sampling-design-approved; lab-method-scope; chain-of-custody; sample-preservation-and-safety. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_sampling plus alternate-input and scope controls.

## Tools needed
Capability sm.sampling; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Every nested resource
Resolve the actual lot/site/lab/destination/carrier/bid-buyer and all consolidated lots from validated inputs, including saved prepared bodies reached only by record_id. Current caller and case allowlists, tenant, owner, case and type constrain every disclosure. Capture the full nested resource identity/revision map in the prepared body. Scoped preparatory drafts may report current inactive/expired/held/revision gaps; they cannot claim administrative completeness with those gaps. Observe, independent review and closure require current nested eligibility and the exact prepared resource revisions. Wrong-case or revoked data scope denies before output or persistence. Historical accepted-order return/credit reconciliation uses immutable terms and current relevant account/payment authority; unrelated future lot listing holds/revisions do not erase its liability.

## Limits

- Use only the capabilities the kit allows: sm.sampling

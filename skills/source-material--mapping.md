---
name: source-material-mapping
description: Map institutional material and demand flows for an exact permitted Source Material case.
---
# Map institutional material and demand flows

## Purpose
Institutional flow map with stream-level potential and evidence gaps. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "site_id": "site-1",
  "streams": [
    {
      "stream": "metals",
      "monthly_tonnes": 20.0,
      "recoverable_fraction": 0.8
    },
    {
      "stream": "paper",
      "monthly_tonnes": 10.0,
      "recoverable_fraction": 0.6
    }
  ],
  "audit_hours": 12.5
}
```

## Steps
Obtain exact institutional site access and confidentiality permission. Interview facilities, purchasing, production and waste contractors; inspect existing invoices and weigh tickets with their owners. Walk only authorized areas with site supervision; list generation points, composition uncertainty, storage, seasonal peaks, incumbent contracts and current destinations. Avoid treating mixed-bin estimates as saleable stock. Calculate indicative recoverable quantities, then compare buyer specification, minimum loads and storage limits. Give the institution a resource map with measured versus estimated labels and a sampling/offtake backlog. Independent analyst reviews units and duplicates; site owner accepts the map, not a diversion claim.

## Output
Institutional flow map with stream-level potential and evidence gaps. Accountable role: Resource-mapping analyst. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/mapping.json. No generic digest substitutes for the service result.

## Worked decision
20t metals at80% plus10t paper at60% gives22t/month potential, explicitly unmeasured. A duplicate bin is removed in correction and buyer acceptance is still unknown.

## Quality checks
site-survey-consent; measurement-basis; offtake-demand-check. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_mapping plus alternate-input and scope controls.

## Tools needed
Capability sm.mapping; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.mapping

---
name: extracurricular-retrieve
description: Answer from current permitted knowledge for the exact permitted Extracurricular Activities case.
---
# Answer from current permitted knowledge
## Purpose
Cited lexical knowledge hits with source/status.
## When to use
Use for answer from current permitted knowledge with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "community-1",
  "use": "learning",
  "query": "qualification",
  "audience": "public"
}
```
## Steps
Filter authored approved chunks by tenant/audience/purpose/version and current withdrawals before matching. Return cited text, claim status and uncertainty; no embeddings or live-state answer is fabricated. Grounded answers and cached returns use the same current chunk path. Refuse private raw evidence and distinguish proposed policy from adopted fact.
## Output
Cited lexical knowledge hits with source/status.
Human owner: Guide and knowledge steward. Actual output body example is in examples/methods/retrieve.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Qualification query explains attendance is not qualification and cites authored method. Withdraw the matching chunk: both first search and cached request stop returning it. Restore an operational checkpoint does not restore current withdrawal.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: exact scoped artifact and applicable human judgment. Test the named test_retrieve case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.retrieve; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/retrieve.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.retrieve

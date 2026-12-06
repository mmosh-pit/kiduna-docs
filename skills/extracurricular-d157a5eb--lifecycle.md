---
name: extracurricular-lifecycle
description: Record scoped Alliance lifecycle transition for the exact permitted Extracurricular Activities case.
---
# Record scoped Alliance lifecycle transition
## Purpose
Revisioned lifecycle state with obligations preserved.
## When to use
Use for record scoped alliance lifecycle transition with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "community-1",
  "use": "alliance-lifecycle",
  "alliance_id": "alliance-1",
  "expected_revision": 1,
  "transition": "paused"
}
```
## Steps
Resolve current owner grant and whole Scout integrity, exact revision and obligations. Pause new work on departure/incident without erasing accepted contracts. Retirement requires a named handback plan; archive requires resolved obligations. Merge/split remains a proposal preserving source IDs, consent, liabilities and privacy; no implicit transfer of accounts. Preserve historical receipts distinct from current eligibility.
## Output
Revisioned lifecycle state with obligations preserved.
Human owner: Alliance owner. Actual output body example is in examples/methods/lifecycle.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Alliance-1 draft revision1 can become paused revision2. A stale revision1 retry cannot enact a new change. Archive with outstanding return obligation fails; explicit fulfilled handback permits archive under current owner authority.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: exact scoped artifact and applicable human judgment. Test the named test_lifecycle case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.lifecycle; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/lifecycle.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.lifecycle

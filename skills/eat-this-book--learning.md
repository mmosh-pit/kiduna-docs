---
name: learning
version: 1.0.0
description: Improve a publishing method without overwriting accepted work
---

# Improve a publishing method without overwriting accepted work

Trigger: New evidence, changed provider terms or recurring defect. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: Builder and Luminary reviewer.

Input contract: work/case-schemas/learning.input.json. Output contract: work/case-schemas/learning.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Pin imported baseline, current manually edited method and incoming source. Diff all three and mark overlapping changes as conflicts.

2. Reproduce the defect with a synthetic case; draft minimal method change, source claims and affected component pins. Quarantine imported code.

3. Run author tests, independent content review and model/live evaluations only when actually available. Publish immutable revision after approval.

4. Rebind future assignments explicitly; accepted work keeps old terms unless parties accept an amendment. Tombstones remain effective after rollback.

## Output
Complete synthetic worked case

Input values:

```json
{
  "baseline": "Return window: contract-specific.",
  "manual": "Return window: contract-specific; preserve invoice reference.",
  "incoming": "Return window: provider agreement revision required."
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "merge_status": "conflict",
  "preserved_manual": "Return window: contract-specific; preserve invoice reference.",
  "proposed_resolution": "Return window and agreement revision are contract-specific; preserve invoice reference.",
  "accepted_terms_changed": false,
  "review_required": true
}
```

The accountable human performs the actual editorial/physical service; qualified independent Builder and Luminary reviewer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:learning, project:river, reviewer-rin and owner-sam; review must bind operation learning, Domain Technology, artifact digest and evidence:synthetic:learning.

## Limits
A stale-base save is rejected. Rolling back the method does not restore withdrawn manuscript access or reverse already reconciled financial effects.

Acceptance: Three-way preservation and exact pins; No fabricated model/live pass. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Improve a publishing method without overwriting accepted work.

## When to use
New evidence, changed provider terms or recurring defect.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Three-way preservation and exact pins; No fabricated model/live pass.

## Tools needed
Declared Tool: etb.tool.learning; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "baseline": "Return window: contract-specific.",
    "manual": "Return window: contract-specific; preserve invoice reference.",
    "incoming": "Return window: provider agreement revision required."
  },
  "output": {
    "merge_status": "conflict",
    "preserved_manual": "Return window: contract-specific; preserve invoice reference.",
    "proposed_resolution": "Return window and agreement revision are contract-specific; preserve invoice reference.",
    "accepted_terms_changed": false,
    "review_required": true,
    "input_basis": {
      "baseline": "Return window: contract-specific.",
      "manual": "Return window: contract-specific; preserve invoice reference.",
      "incoming": "Return window: provider agreement revision required."
    }
  },
  "variability": {
    "mutable_fields": [],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/learning/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

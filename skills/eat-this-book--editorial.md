---
name: editorial
version: 1.0.0
description: Perform developmental and copy editing with creator control
---

# Perform developmental and copy editing with creator control

Trigger: Accepted editorial service with pinned manuscript. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: human developmental editor and separate copyeditor.

Input contract: work/case-schemas/editorial.input.json. Output contract: work/case-schemas/editorial.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Read the whole manuscript and construct a chapter/scene map; distinguish plot gaps, continuity and language choices. Preserve voice and mark suggestions rather than overwriting the master.

2. Write an editorial letter prioritizing structural issues before line edits. For copyediting maintain a style sheet, named-entity facts/query list and tracked changes. Do not silently correct claims of fact or culturally specific usage.

3. Creator accepts, rejects or revises each substantive change. A separate proofreader checks the revised master after layout; editor cannot approve their own final proof.

4. Package revised excerpt, change log and unresolved queries. Record exact revision/hash for the next production handoff; contested defamatory/private material goes to qualified counsel.

## Output
Complete synthetic worked case

Input values:

```json
{
  "work": "W-RIVER",
  "master_revision": 1,
  "excerpt": "The bell rang twice. Mara counted three notes.",
  "chapter_map": [
    {
      "chapter": 1,
      "purpose": "Mara hears the bell",
      "problem": "count mismatch"
    }
  ],
  "creator_decision": "use three rings"
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "editorial_letter": "The opening establishes sound as memory. Resolve the two/three inconsistency before tightening sentences; retain Mara’s uncertain perception later where intentional.",
  "corrected_excerpt": "The bell rang three times. Mara counted three notes.",
  "style_sheet": {
    "bell_count": 3,
    "character": "Mara",
    "spelling": "US English"
  },
  "queries": [
    {
      "id": "Q1",
      "resolution": "Creator requested three rings; synthetic decision CR1"
    }
  ],
  "revised_master_revision": 2,
  "proof_required": true
}
```

The accountable human performs the actual editorial/physical service; qualified independent human developmental editor and separate copyeditor reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:editorial, project:river, reviewer-rin and owner-sam; review must bind operation editorial, Domain Culture, artifact digest and evidence:synthetic:editorial.

## Limits
If creator rejects the edit, preserve r1 and record the rejection; do not claim r2 approved. If a layout introduces a new omission, reopen proof only and retain unaffected editorial decisions.

Acceptance: Actual letter and corrected body provided; Creator decision and revision pinned; Independent proof remains separate. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Perform developmental and copy editing with creator control.

## When to use
Accepted editorial service with pinned manuscript.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Actual letter and corrected body provided; Creator decision and revision pinned; Independent proof remains separate.

## Tools needed
Declared Tool: etb.tool.editorial; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "work": "W-RIVER",
    "master_revision": 1,
    "excerpt": "The bell rang twice. Mara counted three notes.",
    "chapter_map": [
      {
        "chapter": 1,
        "purpose": "Mara hears the bell",
        "problem": "count mismatch"
      }
    ],
    "creator_decision": "use three rings"
  },
  "output": {
    "editorial_letter": "The opening establishes sound as memory. Resolve the two/three inconsistency before tightening sentences; retain Mara’s uncertain perception later where intentional.",
    "corrected_excerpt": "The bell rang three times. Mara counted three notes.",
    "style_sheet": {
      "bell_count": 3,
      "character": "Mara",
      "spelling": "US English"
    },
    "queries": [
      {
        "id": "Q1",
        "resolution": "Creator requested three rings; synthetic decision CR1"
      }
    ],
    "revised_master_revision": 2,
    "proof_required": true,
    "input_basis": {
      "work": "W-RIVER",
      "master_revision": 1,
      "excerpt": "The bell rang twice. Mara counted three notes.",
      "chapter_map": [
        {
          "chapter": 1,
          "purpose": "Mara hears the bell",
          "problem": "count mismatch"
        }
      ],
      "creator_decision": "use three rings"
    }
  },
  "variability": {
    "mutable_fields": [],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/editorial/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.


## Mandatory operation contract — revision1.1.1
This accepted-service method requires an immutable service snapshot of kind service and operation editorial, between the reviewed creator and provider tenant, for this project/resource and the exact relevant manuscript/source and creator decision. Translation acceptance or a missing link cannot satisfy it. Current roots authenticate the snapshot; semantic source/party binding is checked separately even if a different snapshot has a valid root. The exact original accepted financial terms remain immutable; this check does not substitute future listings or change past royalties. Precontract service scoping remains intake, whose output is an offer draft and transfers no rights.

Executed missing/partial/substituted requirements, wrong acceptance and same-host correction controls are in tests/test_residuals.py and examples/residual-contract-traces.json.

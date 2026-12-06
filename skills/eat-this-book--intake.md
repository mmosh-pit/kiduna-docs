---
name: intake
version: 1.0.0
description: Scope a creator service without taking rights
---

# Scope a creator service without taking rights

Trigger: A creator brings a manuscript or a press seeks services. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: acquisitions editor.

Input contract: work/case-schemas/intake.input.json. Output contract: work/case-schemas/intake.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Identify work, manuscript revision, creator and contracting party separately. Ask whether the request is paid editorial help, submission to the list, or distribution; paying for help never buys acquisition.

2. Obtain permitted reading audience and purpose without broad AI-training rights. Compare genre/language capacity and conflicts. Record what is excluded and the creator’s right to decline.

3. Produce a scoped service brief, estimate and next finite contribution. Human editor decides literary fit; no model ranking of human worth or protected traits.

4. Creator reviews brief and separately chooses whether to accept an offer; membership, following and acceptance are separate.

## Output
Complete synthetic worked case

Input values:

```json
{
  "work": "W-RIVER",
  "revision": 1,
  "words": 40000,
  "language": "en",
  "service": "developmental edit",
  "creator": "creator-ada",
  "budget_usd": 2400,
  "ai_use": "none",
  "excerpt": "The river carried a bell that nobody remembered ringing."
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "service_brief": {
    "work": "W-RIVER",
    "scope": "Structure and character development, 40000 words, manuscript r1",
    "excluded": [
      "copyediting",
      "publication promise",
      "AI training"
    ],
    "deliverables": [
      "editorial letter",
      "chapter map",
      "60-minute author discussion"
    ],
    "quote_usd": 2400,
    "estimated_editor_hours": 40,
    "decision": "offer-draft",
    "next": "editorial",
    "rights_transferred": false
  }
}
```

The accountable human performs the actual editorial/physical service; qualified independent acquisitions editor reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:intake, project:river, reviewer-rin and owner-sam; review must bind operation intake, Domain Culture, artifact digest and evidence:synthetic:intake.

## Limits
If request silently includes a publishing guarantee, remove it and return revised scope for creator acceptance; if editor capacity is zero, offer a dated availability check rather than an invented slot.

Acceptance: Creator purpose and exclusions explicit; No rights acquired or commitment fabricated. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Scope a creator service without taking rights.

## When to use
A creator brings a manuscript or a press seeks services.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Creator purpose and exclusions explicit; No rights acquired or commitment fabricated.

## Tools needed
Declared Tool: etb.tool.intake; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "work": "W-RIVER",
    "revision": 1,
    "words": 40000,
    "language": "en",
    "service": "developmental edit",
    "creator": "creator-ada",
    "budget_usd": 2400,
    "ai_use": "none",
    "excerpt": "The river carried a bell that nobody remembered ringing."
  },
  "output": {
    "service_brief": {
      "work": "W-RIVER",
      "scope": "Structure and character development, 40000 words, manuscript r1",
      "excluded": [
        "copyediting",
        "publication promise",
        "AI training"
      ],
      "deliverables": [
        "editorial letter",
        "chapter map",
        "60-minute author discussion"
      ],
      "quote_usd": 2400.0,
      "estimated_editor_hours": 40.0,
      "decision": "offer-draft",
      "next": "editorial",
      "rights_transferred": false
    },
    "input_basis": {
      "work": "W-RIVER",
      "revision": 1,
      "words": 40000,
      "language": "en",
      "service": "developmental edit",
      "creator": "creator-ada",
      "budget_usd": 2400,
      "ai_use": "none",
      "excerpt": "The river carried a bell that nobody remembered ringing."
    }
  },
  "variability": {
    "mutable_fields": [
      "words",
      "budget_usd"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/intake/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.


## Mandatory operation contract — revision1.1.1
This is the explicit precontract quote path. No accepted service snapshot is required to estimate an offer; current case/audience/asset and exact permitted private reading rights remain necessary. If a snapshot is supplied it must describe the same intake parties/source, but words/budget may vary as prospective quote inputs and do not amend accepted terms. The returned offer-draft/budget-gap-draft never stands in for accepted editorial work or production readiness.

Executed missing/partial/substituted requirements, wrong acceptance and same-host correction controls are in tests/test_residuals.py and examples/residual-contract-traces.json.

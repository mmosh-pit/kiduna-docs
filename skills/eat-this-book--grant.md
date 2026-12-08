---
name: grant
version: 1.0.0
description: Prepare a restricted translation/library grant budget
---

# Prepare a restricted translation/library grant budget

Trigger: Funding opportunity for public-benefit publishing. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: grant manager and treasurer.

Input contract: work/case-schemas/grant.input.json. Output contract: work/case-schemas/grant.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Read funder eligibility, allowable costs, match, reporting, IP conditions and conflict clauses. Proposed identity cannot claim exemption or existing partners.

2. Build a costed project with independently quoted translation/editorial/accessibility/library copies and indirect costs only when allowed. Distinguish award, restricted cash, earned release and unspent liability.

3. Attach measurable outputs and voluntary privacy-preserving outcome plan; no invented beneficiary counts. Reviewer checks every narrative claim against evidence.

4. Prepare application and restricted ledger proposal; actual submission and award acceptance need authority. If conditions conflict with creator rights, negotiate or decline.

## Output
Complete synthetic worked case

Input values:

```json
{
  "translation_usd": 3000,
  "bilingual_review_usd": 800,
  "accessible_edition_usd": 700,
  "library_copies_usd": 500,
  "allowed_indirect_rate": 0.1,
  "requested_usd": 5500
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "direct_cost_usd": 5000,
  "indirect_usd": 500,
  "total_request_usd": 5500,
  "restricted_purpose": "One proposed translation edition and library access",
  "outputs": [
    "reviewed translation",
    "accessible edition",
    "documented library copy allocation"
  ],
  "status": "application-draft-no-award"
}
```

The accountable human performs the actual editorial/physical service; qualified independent grant manager and treasurer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:grant, project:river, reviewer-rin and owner-sam; review must bind operation grant, Domain Economics, artifact digest and evidence:synthetic:grant.

## Limits
An award forbidding creator-retained rights is escalated rather than accepted automatically. Unspent restricted cash cannot pay general deficits.

Acceptance: Eligibility and exact restricted purpose; Award not treated as revenue on receipt by default. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Prepare a restricted translation/library grant budget.

## When to use
Funding opportunity for public-benefit publishing.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Eligibility and exact restricted purpose; Award not treated as revenue on receipt by default.

## Tools needed
Declared Tool: etb.tool.grant; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "translation_usd": 3000,
    "bilingual_review_usd": 800,
    "accessible_edition_usd": 700,
    "library_copies_usd": 500,
    "allowed_indirect_rate": 0.1,
    "requested_usd": 5500
  },
  "output": {
    "direct_cost_usd": 5000.0,
    "indirect_usd": 500.0,
    "total_request_usd": 5500.0,
    "restricted_purpose": "One proposed translation edition and library access",
    "outputs": [
      "reviewed translation",
      "accessible edition",
      "documented library copy allocation"
    ],
    "status": "application-draft-no-award",
    "input_basis": {
      "translation_usd": 3000,
      "bilingual_review_usd": 800,
      "accessible_edition_usd": 700,
      "library_copies_usd": 500,
      "allowed_indirect_rate": 0.1,
      "requested_usd": 5500
    }
  },
  "variability": {
    "mutable_fields": [
      "translation_usd",
      "bilingual_review_usd",
      "accessible_edition_usd",
      "library_copies_usd",
      "allowed_indirect_rate",
      "requested_usd"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/grant/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

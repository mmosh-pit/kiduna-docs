---
name: license
version: 1.0.0
description: Prepare subsidiary-rights negotiation terms
---

# Prepare subsidiary-rights negotiation terms

Trigger: Translation/audio/adaptation license enquiry. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: rights agent and IP counsel.

Input contract: work/case-schemas/license.input.json. Output contract: work/case-schemas/license.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Identify exact rights requested, existing exclusivity, reversion triggers and agent authority. Separate licensee identity from caller identity.

2. Draft territory/language/format/term, advance/minimum guarantee, royalty base, reporting/audit, sublicensing, reserved rights, approval, credit and termination terms. Exclude AI use unless separately negotiated.

3. Compare offer to net alternative and opportunity cost; do not guarantee sales. Counsel and creator review precise agreement revision.

4. Record a negotiation draft and expiry; signing and rights-register update are separate effects. On reversion pause new licenses/distribution and preserve historical accounting obligations.

## Output
Complete synthetic worked case

Input values:

```json
{
  "work": "W-RIVER",
  "format": "audio",
  "language": "en",
  "territory": "US",
  "term_months": 24,
  "advance_usd": 1000,
  "royalty_rate": 0.25,
  "licensee": "synthetic-audio-co"
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "term_sheet": {
    "grant": "English audio, US only, 24 months from actual effective date",
    "advance_usd": 1000,
    "royalty": "25% of defined licensee net receipts, deductions enumerated in contract",
    "reserved": [
      "print",
      "ebook",
      "translation",
      "AI training"
    ],
    "reporting": "quarterly statement and audit access proposed",
    "termination": "defined breach/cure and reversion; actual counsel terms unresolved"
  },
  "signed": false
}
```

The accountable human performs the actual editorial/physical service; qualified independent rights agent and IP counsel reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:license, project:river, reviewer-rin and owner-sam; review must bind operation license, Domain Governance, artifact digest and evidence:synthetic:license.

## Limits
An overlapping exclusive audio grant blocks the proposal. Reversion does not erase unpaid royalty or retained audit evidence.

Acceptance: Specific rights matrix and reserved rights; No signature or license inferred. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Prepare subsidiary-rights negotiation terms.

## When to use
Translation/audio/adaptation license enquiry.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Specific rights matrix and reserved rights; No signature or license inferred.

## Tools needed
Declared Tool: etb.tool.license; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "work": "W-RIVER",
    "format": "audio",
    "language": "en",
    "territory": "US",
    "term_months": 24,
    "advance_usd": 1000,
    "royalty_rate": 0.25,
    "licensee": "synthetic-audio-co"
  },
  "output": {
    "term_sheet": {
      "grant": "English audio, US only, 24 months from actual effective date",
      "advance_usd": 1000,
      "royalty": "25% of defined licensee net receipts, deductions enumerated in contract",
      "reserved": [
        "print",
        "ebook",
        "translation",
        "AI training"
      ],
      "reporting": "quarterly statement and audit access proposed",
      "termination": "defined breach/cure and reversion; actual counsel terms unresolved"
    },
    "signed": false,
    "input_basis": {
      "work": "W-RIVER",
      "format": "audio",
      "language": "en",
      "territory": "US",
      "term_months": 24,
      "advance_usd": 1000,
      "royalty_rate": 0.25,
      "licensee": "synthetic-audio-co"
    }
  },
  "variability": {
    "mutable_fields": [],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/license/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

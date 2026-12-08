---
name: design
version: 1.0.0
description: Prepare cover and interior proof with separate asset rights
---

# Prepare cover and interior proof with separate asset rights

Trigger: Approved text entering design. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: book designer and independent proofreader.

Input contract: work/case-schemas/design.input.json. Output contract: work/case-schemas/design.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Freeze trim size, binding, extent, bleed, fonts and printer specification revision. Check licenses for each font/image and permitted territories; no inferred cover rights from manuscript rights.

2. Lay out styles, headings, running matter and pagination. Compare contents and page references; export print PDF and record its checksum rather than treating editable file ownership as approval.

3. Print or inspect a proof at intended dimensions. Record spine/bleed, text clipping, page order and legibility findings. Creator approves design, printer confirms manufacturability, independent proofreader clears text.

4. Return proof checklist with page-specific corrections and exact revised master. Changing page count requires recalculating spine and reapproving cover.

## Output
Complete synthetic worked case

Input values:

```json
{
  "edition": "E-PRINT-EN",
  "trim_inches": [
    5.5,
    8.5
  ],
  "pages": 160,
  "paper_inches_per_page": 0.00225,
  "bleed_inches": 0.125,
  "proof_findings": [
    {
      "page": 12,
      "issue": "heading orphan"
    }
  ]
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "spine_inches": 0.36,
  "cover_width_with_bleed_inches": 11.61,
  "cover_height_with_bleed_inches": 8.75,
  "corrections": [
    {
      "page": 12,
      "change": "Keep heading with following paragraph"
    }
  ],
  "master_revision": 3,
  "acceptance": "hold until corrected proof and creator approval",
  "font_asset": "synthetic-font-license-1"
}
```

The accountable human performs the actual editorial/physical service; qualified independent book designer and independent proofreader reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:design, project:river, reviewer-rin and owner-sam; review must bind operation design, Domain Culture, artifact digest and evidence:synthetic:design.

## Limits
If final extent becomes 176 pages, old spine approval expires; recalculate to 0.396 inches and rerun physical proof. Reject a missing image license before manufacturing.

Acceptance: Printer-spec revision and units explicit; Physical proof evidence is human attestation. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Prepare cover and interior proof with separate asset rights.

## When to use
Approved text entering design.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Printer-spec revision and units explicit; Physical proof evidence is human attestation.

## Tools needed
Declared Tool: etb.tool.design; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Complete illustration-commission delivery and handoff
The independent human service contract, exact deliverables, synthetic failure and corrected evidence are in work/handoff-contracts/illustration-commission.json. Read this entire contract before preparing this format. Its actual professional production remains human-owned; mock bytes/descriptions are never release assets.

```json
{
  "contract_id": "illustration-commission-1",
  "status": "complete synthetic human delivery contract, unactivated",
  "work": "W-RIVER",
  "asset_id": "ILLUSTRATION-RIVER-1",
  "artist": "synthetic-artist-ren",
  "brief": "An original bronze bell rests on a riverbank beside three ripples; subdued indigo/ochre palette, no text or identifiable real person. Leave clear cover-title area for separate typography.",
  "technical_delivery": {
    "trim_inches": [
      5.5,
      8.5
    ],
    "bleed_inches": 0.125,
    "printer_spec_ref": "actual-approved-print-spec-required",
    "files": [
      "editable original with embedded/licensed resources",
      "flattened print derivative",
      "accessible digital derivative",
      "creator-approved alt description"
    ]
  },
  "rights_contract": {
    "holder": "artist-ren",
    "licensee": "proposed-etb",
    "uses": [
      "print cover",
      "ebook cover"
    ],
    "territory": "US",
    "term": "exact signed start/end required",
    "exclusions": [
      "audio promotion",
      "merchandise",
      "AI training",
      "style/model cloning"
    ],
    "credit": "Cover illustration by Ren Example",
    "fee": "Accepted USD/USDC commercial/work terms required before commissioning; no free labor inferred"
  },
  "synthetic_output": {
    "visual_description": "Three ripples curve around a small bronze bell on the blue riverbank.",
    "alt_description": "A small bronze bell rests beside three ripples at a riverbank.",
    "delivery_asset_ref": "MOCK-ILLUSTRATION-DESCRIPTION-1",
    "actual_image_generated": false
  },
  "failure": {
    "issue": "Ebook cover use omitted from grant",
    "route": "hold ebook derivative; print only if separately approved"
  },
  "corrected": {
    "grant_revision": 2,
    "added_use": "ebook cover",
    "required_evidence": "Signed exact artist grant amendment and creator approval; synthetic example does not supply actual signature"
  },
  "handoff": "Artist submits licensed source/derivative manifest; designer verifies exact dimensions/bleed/credits and asset permissions; independent proofreader/accessibility reviewer checks placement and description; creator approves exact revision; owner closes separately."
}
```


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "edition": "E-PRINT-EN",
    "trim_inches": [
      5.5,
      8.5
    ],
    "pages": 160,
    "paper_inches_per_page": 0.00225,
    "bleed_inches": 0.125,
    "proof_findings": [
      {
        "page": 12,
        "issue": "heading orphan"
      }
    ]
  },
  "output": {
    "spine_inches": 0.36,
    "cover_width_with_bleed_inches": 11.61,
    "cover_height_with_bleed_inches": 8.75,
    "corrections": [
      {
        "page": 12,
        "change": "Keep heading with following paragraph"
      }
    ],
    "master_revision": 3,
    "acceptance": "hold until corrected proof and creator approval",
    "font_asset": "synthetic-font-license-1",
    "input_basis": {
      "edition": "E-PRINT-EN",
      "trim_inches": [
        5.5,
        8.5
      ],
      "pages": 160,
      "paper_inches_per_page": 0.00225,
      "bleed_inches": 0.125,
      "proof_findings": [
        {
          "page": 12,
          "issue": "heading orphan"
        }
      ]
    }
  },
  "variability": {
    "mutable_fields": [
      "pages",
      "trim_inches",
      "paper_inches_per_page",
      "bleed_inches"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/design/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

---
name: correction
version: 1.0.0
description: Contain an erratum, recall or rights complaint
---

# Contain an erratum, recall or rights complaint

Trigger: Reported error, accessibility defect or rights reversion. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: publisher duty editor and qualified counsel.

Input contract: work/case-schemas/correction.input.json. Output contract: work/case-schemas/correction.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Capture complaint privately with work/edition/master revision, evidence and reporter’s permitted audience. Do not expose the disputed quotation in public summaries.

2. Assess severity with qualified editor/counsel: erratum, safety/privacy/legal hold, recalled edition or routine improvement. Host places exact case/asset hold before any downstream release.

3. Prepare corrected master and edition/channel withdrawal or replacement plan; reconcile stock, existing orders, accessibility and royalty obligations. Takedown is separately authorized per channel.

4. Independently review corrected body and notify only entitled affected recipients. Tombstone obsolete retrieval chunks and cached derived answers; retain restricted audit evidence under actual retention rules.

## Output
Complete synthetic worked case

Input values:

```json
{
  "edition": "E-PRINT-EN",
  "master_revision": 3,
  "location": "page 12",
  "error": "Mara is named Maria",
  "corrected": "Mara",
  "severity": "erratum"
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "erratum": "Page 12: “Maria” should read “Mara”.",
  "new_master_revision": 4,
  "affected": [
    "E-PRINT-EN master r3"
  ],
  "containment": "Hold new manufacture pending proof; existing copies may receive errata slip after review",
  "source_projection": "withdraw r3 excerpt from current retrieval",
  "public_notice": "A character name has been corrected; no personal reporter details disclosed."
}
```

The accountable human performs the actual editorial/physical service; qualified independent publisher duty editor and qualified counsel reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:correction, project:river, reviewer-rin and owner-sam; review must bind operation correction, Domain Care, artifact digest and evidence:synthetic:correction.

## Limits
A privacy allegation triggers counsel hold rather than a routine public erratum. Cached output and grounded answers cannot disclose tombstoned text.

Acceptance: Whole-artifact privacy; Exact revised-master review and separate closure. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Contain an erratum, recall or rights complaint.

## When to use
Reported error, accessibility defect or rights reversion.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Whole-artifact privacy; Exact revised-master review and separate closure.

## Tools needed
Declared Tool: etb.tool.correction; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "edition": "E-PRINT-EN",
    "master_revision": 3,
    "location": "page 12",
    "error": "Mara is named Maria",
    "corrected": "Mara",
    "severity": "erratum"
  },
  "output": {
    "erratum": "Page 12: “Maria” should read “Mara”.",
    "new_master_revision": 4,
    "affected": [
      "E-PRINT-EN master r3"
    ],
    "containment": "Hold new manufacture pending proof; existing copies may receive errata slip after review",
    "source_projection": "withdraw r3 excerpt from current retrieval",
    "public_notice": "A character name has been corrected; no personal reporter details disclosed.",
    "input_basis": {
      "edition": "E-PRINT-EN",
      "master_revision": 3,
      "location": "page 12",
      "error": "Mara is named Maria",
      "corrected": "Mara",
      "severity": "erratum"
    }
  },
  "variability": {
    "mutable_fields": [],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/correction/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

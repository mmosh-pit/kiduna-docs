---
name: reporting
version: 1.0.0
description: Prepare aggregate publishing benefit and resource reports without exposing creators.
---

# Prepare a privacy-preserving publishing benefit and resource report

## Purpose
Prepare a privacy-preserving publishing benefit and resource report.

## When to use
A funder, library, researcher or member requests aggregate access/production outcomes.

## Inputs
Exact trusted reporting case and reviewed aggregate values:

```json
{
  "accepted_editions": 2,
  "languages": [
    "en",
    "es"
  ],
  "library_copies_delivered": 30,
  "printed_copies": 200,
  "good_copies": 194,
  "damaged_copies": 4,
  "missing_copies": 2,
  "documented_recycled_content_percent": 30,
  "contributor_cell_size": 3,
  "observation": "synthetic closed production batch"
}
```

## Steps
1. Define exact observation window, rights to use each source and report audience; paid aggregate data service never grants manuscript, contact or sensitive-person data. Require reviewed aggregate inputs only.

2. Count distinct accepted editions/languages/library copies from canonical IDs. Report unknown baseline and avoid claiming reader benefit from shipment alone. Voluntary sensitive-group reporting requires lawful purpose and protected aggregation; omit it from this default method.

3. Reconcile good/damaged/pulped copies, paper recycled-content supplier evidence, print/freight boundaries and missing data. Do not invent carbon reductions or certify environmental claims from a model.

4. Suppress small contributor cells under a proposed minimum-five reporting rule, reviewed separately for actual deployment. Produce a body-bearing aggregate report and licensed-use terms for any data-service customer; an independent reviewer checks whole output and owner releases separately.

## Output
Complete synthetic report:

```json
{
  "report": "Two accepted synthetic editions in English and Spanish; 30 library copies delivered, with reader use not yet measured. Of 200 ordered copies,194 are good,4 damaged and2 missing. Supplier documentation states30% recycled content; no carbon-saving claim is made.",
  "accepted_editions": 2,
  "language_count": 2,
  "library_copies_delivered": 30,
  "damaged_per_ordered_copy": 0.02,
  "recycled_content_percent": 30,
  "contributor_cell": "suppressed: fewer than five",
  "baseline": {
    "value": null,
    "status": "unknown actual"
  },
  "data_service_terms": "Aggregate report only for agreed research purpose; no personal/manuscript data or reidentification; actual license and fee require review",
  "publication": "not-released"
}
```

## Quality checks
Counts reconcile and no outcome/carbon claim exceeds evidence; Whole artifact contains only reviewed aggregate fields; small cells suppressed. Independent data/privacy and production reviewers bind exact artifact hash, Ecology Domain, case:reporting revision1 and evidence:synthetic:reporting; owner-sam separately closes. No release or payment follows.

## Limits
A buyer requests contributor identities or a three-person language/demographic breakdown. Decline that field, retain suppression and offer nonsensitive aggregate publication counts. Missing paper evidence changes recycled-content to unknown rather than using a marketing assertion.

## Tools needed
Tool etb.tool.reporting; current host case/audience/source permission and actual qualified review. Method grants no permission. Actual publication/data license is a separate authorized effect. Test test_all_domain_outputs and whole-artifact privacy tests; no model/live quality claim.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "accepted_editions": 2,
    "languages": [
      "en",
      "es"
    ],
    "library_copies_delivered": 30,
    "printed_copies": 200,
    "good_copies": 194,
    "damaged_copies": 4,
    "missing_copies": 2,
    "documented_recycled_content_percent": 30,
    "contributor_cell_size": 3,
    "observation": "synthetic closed production batch"
  },
  "output": {
    "report": "Two accepted synthetic editions in English and Spanish; 30 library copies delivered, with reader use not yet measured. Of 200 ordered copies,194 are good,4 damaged and2 missing. Supplier documentation states30% recycled content; no carbon-saving claim is made.",
    "accepted_editions": 2,
    "language_count": 2,
    "library_copies_delivered": 30,
    "damaged_per_ordered_copy": 0.02,
    "recycled_content_percent": 30,
    "contributor_cell": "suppressed: fewer than five",
    "baseline": {
      "value": null,
      "status": "unknown actual"
    },
    "data_service_terms": "Aggregate report only for agreed research purpose; no personal/manuscript data or reidentification; actual license and fee require review",
    "publication": "not-released",
    "input_basis": {
      "accepted_editions": 2,
      "languages": [
        "en",
        "es"
      ],
      "library_copies_delivered": 30,
      "printed_copies": 200,
      "good_copies": 194,
      "damaged_copies": 4,
      "missing_copies": 2,
      "documented_recycled_content_percent": 30,
      "contributor_cell_size": 3,
      "observation": "synthetic closed production batch"
    }
  },
  "variability": {
    "mutable_fields": [],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/reporting/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

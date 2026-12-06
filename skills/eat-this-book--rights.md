---
name: rights
version: 1.0.0
description: Clear an exact edition and use against a rights matrix
---

# Clear an exact edition and use against a rights matrix

Trigger: Any print, ebook, translation, audio, excerpt or license request. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: rights administrator with IP counsel.

Input contract: work/case-schemas/rights.input.json. Output contract: work/case-schemas/rights.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Build rows by work, contribution, rights holder, licensee, format, language, territory, channel, term and master revision. Include cover, illustrations, quoted text and narrator performance separately.

2. Inspect actual grants and exclusions. Distinguish ownership from permission and fair-use questions from signed licenses. Translation, audio and AI training are separate uses; omission is not permission.

3. Check current revocations, disputes, expiry in UTC and exact entity/channel. Counsel resolves contested rights. Prepare only the uses entirely supported by current grants.

4. Creator and authorized rights signers approve the exact matrix revision; downstream preparation and cached artifacts must recheck current grants before disclosure or release.

## Output
Complete synthetic worked case

Input values:

```json
{
  "work": "W-RIVER",
  "edition": "E-PRINT-EN",
  "format": "print",
  "language": "en",
  "territory": "US",
  "channel": "direct",
  "master_revision": 2,
  "requested_use": "reproduce",
  "asset": "ASSET-MASTER-2"
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "rights_matrix": [
    {
      "work": "W-RIVER",
      "edition": "E-PRINT-EN",
      "holder": "creator-ada",
      "licensee": "proposed-etb",
      "format": "print",
      "language": "en",
      "territory": "US",
      "channel": "direct",
      "use": "reproduce",
      "term": "2026-11-08T00:00:00Z to 2027-11-08T00:00:00Z",
      "grant": "GRANT-PRINT-1",
      "status": "synthetic-cleared"
    }
  ],
  "excluded_uses": [
    "audio",
    "translation",
    "AI training"
  ],
  "release_status": "prepare-only"
}
```

The accountable human performs the actual editorial/physical service; qualified independent rights administrator with IP counsel reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:rights, project:river, reviewer-rin and owner-sam; review must bind operation rights, Domain Governance, artifact digest and evidence:synthetic:rights.

## Limits
An audio request using GRANT-PRINT-1 is denied; obtain a separately reviewed audio grant. Revoked or changed master approval invalidates prepared and cached results without erasing the historic matrix.

Acceptance: Every asset/use matches current scoped grant; Rights uncertainty blocks release only, not safe research. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Clear an exact edition and use against a rights matrix.

## When to use
Any print, ebook, translation, audio, excerpt or license request.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Every asset/use matches current scoped grant; Rights uncertainty blocks release only, not safe research.

## Tools needed
Declared Tool: etb.tool.rights; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "work": "W-RIVER",
    "edition": "E-PRINT-EN",
    "format": "print",
    "language": "en",
    "territory": "US",
    "channel": "direct",
    "master_revision": 2,
    "requested_use": "reproduce",
    "asset": "ASSET-MASTER-2",
    "grant_id": "GRANT-PRINT-1",
    "grant_revision": 1,
    "holder": "creator-ada",
    "licensee": "proposed-etb",
    "not_before": "2026-11-08T00:00:00Z",
    "expires": "2027-11-08T00:00:00Z"
  },
  "output": {
    "rights_matrix": [
      {
        "work": "W-RIVER",
        "edition": "E-PRINT-EN",
        "holder": "creator-ada",
        "licensee": "proposed-etb",
        "format": "print",
        "language": "en",
        "territory": "US",
        "channel": "direct",
        "use": "reproduce",
        "term": "2026-11-08T00:00:00Z to 2027-11-08T00:00:00Z",
        "grant": "GRANT-PRINT-1",
        "status": "synthetic-cleared",
        "asset": "ASSET-MASTER-2",
        "master_revision": 2,
        "grant_revision": 1
      }
    ],
    "excluded_uses": [
      "audio",
      "translation",
      "ai-processing",
      "ai-training"
    ],
    "release_status": "prepare-only",
    "input_basis": {
      "work": "W-RIVER",
      "edition": "E-PRINT-EN",
      "format": "print",
      "language": "en",
      "territory": "US",
      "channel": "direct",
      "master_revision": 2,
      "requested_use": "reproduce",
      "asset": "ASSET-MASTER-2",
      "grant_id": "GRANT-PRINT-1",
      "grant_revision": 1,
      "holder": "creator-ada",
      "licensee": "proposed-etb",
      "not_before": "2026-11-08T00:00:00Z",
      "expires": "2027-11-08T00:00:00Z"
    }
  },
  "variability": {
    "mutable_fields": [
      "work",
      "edition",
      "format",
      "language",
      "territory",
      "channel",
      "master_revision",
      "requested_use",
      "asset",
      "grant_id",
      "grant_revision",
      "holder",
      "licensee",
      "not_before",
      "expires"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/rights/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

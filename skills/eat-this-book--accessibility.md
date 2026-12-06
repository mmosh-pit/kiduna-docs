---
name: accessibility
version: 1.0.0
description: Review EPUB and audiobook usability before acceptance
---

# Review EPUB and audiobook usability before acceptance

Trigger: Digital or audio edition ready for testing. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: accessibility specialist and audio producer.

Input contract: work/case-schemas/accessibility.input.json. Output contract: work/case-schemas/accessibility.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. For EPUB inspect headings, language, reading order, landmarks, link labels, image descriptions and accessibility metadata; pair automated validation with keyboard/screen-reader sampling.

2. For audio verify narrator/performance rights, pronunciation list, chapter boundaries, spoken credits, absence of missing/duplicate passages and provider-specific technical specification.

3. Log defects with location, expected behavior, observed behavior and severity. Repair source then regenerate derivative files; never assert conformance from a green checker alone.

4. Qualified reader/listener reviews repaired edition and exact file hashes. Publish only the supported conformance statement and accommodation contacts; keep an accessible alternative route.

## Output
Complete synthetic worked case

Input values:

```json
{
  "edition": "E-EPUB-EN",
  "headings": 3,
  "images": 2,
  "described_images": 1,
  "reading_order_checked": true,
  "audio_chapters": 4,
  "audio_chapters_reviewed": 4
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "epub_gate": "hold",
  "defects": [
    {
      "location": "chapter-2/image-2",
      "severity": "blocking",
      "expected": "Meaningful description",
      "observed": "Missing description",
      "repair": "Add author-reviewed description: Mara stands beside a river holding a small bronze bell."
    }
  ],
  "audio_gate": "review-ready",
  "claim": "No overall conformance claimed until qualified human testing"
}
```

The accountable human performs the actual editorial/physical service; qualified independent accessibility specialist and audio producer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:accessibility, project:river, reviewer-rin and owner-sam; review must bind operation accessibility, Domain Care, artifact digest and evidence:synthetic:accessibility.

## Limits
After described_images becomes 2, remove this missing-description defect but still require actual screen-reader and audio listening attestations. A wrong-language tag is a separate blocker.

Acceptance: Specific defect/repair body; No automated conformance claim. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Review EPUB and audiobook usability before acceptance.

## When to use
Digital or audio edition ready for testing.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Specific defect/repair body; No automated conformance claim.

## Tools needed
Declared Tool: etb.tool.accessibility; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Complete audio-production delivery and handoff
The independent human service contract, exact deliverables, synthetic failure and corrected evidence are in work/handoff-contracts/audio-production.json. Read this entire contract before preparing this format. Its actual professional production remains human-owned; mock bytes/descriptions are never release assets.

```json
{
  "contract_id": "audio-production-1",
  "status": "complete synthetic human delivery contract, unactivated",
  "work": "W-RIVER",
  "edition": "E-AUDIO-EN",
  "master_text_revision": 2,
  "rights": [
    {
      "asset": "ASSET-MASTER-2",
      "use": "audio-adaptation",
      "holder": "creator-ada",
      "licensee": "proposed-etb",
      "language": "en",
      "territory": "US",
      "term": "actual signed term required"
    },
    {
      "asset": "VOICE-LUZ-1",
      "use": "record-and-distribute-performance",
      "holder": "narrator-luz",
      "licensee": "proposed-etb",
      "AI_voice_clone": "excluded unless separately explicitly licensed"
    }
  ],
  "statement_of_work": {
    "narrator": "synthetic-luz",
    "producer": "synthetic-audio-producer",
    "independent_listener": "synthetic-sol",
    "script": "The bell rang three times. Mara counted three notes.",
    "pronunciation": [
      {
        "term": "Mara",
        "pronunciation": "MAH-rah, creator-reviewed synthetic choice"
      }
    ],
    "deliverables": [
      "Four chapter WAV masters and distribution derivatives",
      "Cue/retake sheet",
      "Spoken author/narrator/rights credits",
      "QC and independent full-listen report"
    ],
    "technical_spec": "Bind exact provider specification revision before recording; no invented universal loudness/bitrate standard",
    "fee": "Actual accepted amount/currency/milestones required; no payment promise"
  },
  "synthetic_delivery": {
    "files": [
      {
        "id": "AUDIO-CH1",
        "bytes_descriptor": "mock-silent-fixture-only; not publishable narration",
        "chapter": 1,
        "duration_seconds": 12
      },
      {
        "id": "AUDIO-CH2",
        "bytes_descriptor": "mock-silent-fixture-only",
        "chapter": 2,
        "duration_seconds": 14
      },
      {
        "id": "AUDIO-CH3",
        "bytes_descriptor": "mock-silent-fixture-only",
        "chapter": 3,
        "duration_seconds": 11
      },
      {
        "id": "AUDIO-CH4",
        "bytes_descriptor": "mock-silent-fixture-only",
        "chapter": 4,
        "duration_seconds": 15
      }
    ],
    "cue_sheet": [
      {
        "chapter": 3,
        "cue": "00:04",
        "issue": "Synthetic missing sentence",
        "retake": "Restore approved sentence; regenerate chapter3 derivative"
      }
    ],
    "credits": "River of Bells by Ada Example; narrated by Luz Example. Synthetic workbench only."
  },
  "failure": {
    "audio_chapters": 4,
    "audio_chapters_reviewed": 3,
    "expected_route": "qualified-review-hold"
  },
  "corrected": {
    "audio_chapters": 4,
    "audio_chapters_reviewed": 4,
    "expected_route": "qualified-quality-review",
    "review_claim": "Human full listening must attest exact nonmock files before actual acceptance"
  },
  "handoff": "Audio producer submits file manifest/cues; independent listener checks every chapter against text and provider spec; creator approves adaptation; authorized owner separately closes; metadata uses an audio-specific distribution grant."
}
```


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "edition": "E-EPUB-EN",
    "headings": 3,
    "images": 2,
    "described_images": 1,
    "reading_order_checked": true,
    "audio_chapters": 4,
    "audio_chapters_reviewed": 4
  },
  "output": {
    "epub_gate": "hold",
    "defects": [
      {
        "location": "image-description-review",
        "severity": "blocking",
        "expected": "2 described images",
        "observed": "1 described images",
        "repair": "Qualified reviewer supplies missing meaningful descriptions and retests exact edition"
      }
    ],
    "audio_gate": "review-ready",
    "claim": "No overall conformance claimed until qualified human testing",
    "reviewed_counts": {
      "headings": 3,
      "images": 2,
      "described_images": 1,
      "audio_chapters": 4,
      "audio_chapters_reviewed": 4
    },
    "input_basis": {
      "edition": "E-EPUB-EN",
      "headings": 3,
      "images": 2,
      "described_images": 1,
      "reading_order_checked": true,
      "audio_chapters": 4,
      "audio_chapters_reviewed": 4
    }
  },
  "variability": {
    "mutable_fields": [
      "images",
      "described_images",
      "headings",
      "reading_order_checked",
      "audio_chapters",
      "audio_chapters_reviewed"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/accessibility/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

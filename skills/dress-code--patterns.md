---
name: dress-code-patterns
version: 1.0.0
---
# Fit-corrected sample, grade rules and export

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for fit-corrected sample, grade rules and export. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. Verify the licensed tech-pack hash, garment measurement units, fabric test data, grain line, notches and seam allowance. Record actual wash/shrink and stretch observations; do not infer them from fiber name. The synthetic woven sample reports 3% length and 2% width shrink, with no functional stretch allowance.

2. Draft the M base using finished dimensions and the recorded shrink compensation method. Mark 1 cm seams consistently and identify cut quantity/direction. Produce a toile on consented adult fit form or model; record the fitting method, movements and actual observed ease without storing unnecessary body images.

3. The first toile has 55.2 cm half chest against 56±0.5 and restricted reach. Do not grade this failed base. Revise the side seam and armscye, make/check the affected sample, and record second-fit 56.1 half chest, 70.2 back length and 60.0 sleeve. Qualified patternmaker and consenting wearer accept the corrected fit evidence; a CAD check alone cannot approve it.

4. After base approval, apply per-size increments to garment dimensions: half chest ±2, length ±1 and sleeve ±0.5 cm for S/M/L. Recheck adjacent size measurement table, seam matches, notch pairs, allowance consistency and cutting labels. Export only the approved revision with file hash, unit metadata, license and intended software format.

5. If fabric lot behavior changes or an export loses unit metadata, pause cutting, create a new pattern revision and re-fit affected sizes. Preserve original fit consent and acceptance; unknown dimensions are mandatory review failures, not a numeric average.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/patterns.json. Filled result is examples/domain/patterns/result.json, and all ordered atomic payloads/evidence are examples/domain/patterns/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:patterns:open-day:3",
    "revision": 3,
    "tech_pack_ref": "spec:design:open-day:2",
    "sample_size": "M",
    "unit": "cm",
    "seam_allowance_cm": 1.0,
    "fabric_test": {
      "length_shrink_percent": 3.0,
      "width_shrink_percent": 2.0,
      "stretch_percent": 0.0,
      "method": "synthetic washed swatch, same proposed lot"
    },
    "grade_rules_cm": {
      "half_chest": 2.0,
      "back_length": 1.0,
      "sleeve_length": 0.5
    },
    "grade_table": [
      {
        "size": "S",
        "half_chest": 54.0,
        "back_length": 69.0,
        "sleeve_length": 59.5
      },
      {
        "size": "M",
        "half_chest": 56.0,
        "back_length": 70.0,
        "sleeve_length": 60.0
      },
      {
        "size": "L",
        "half_chest": 58.0,
        "back_length": 71.0,
        "sleeve_length": 60.5
      }
    ],
    "tolerance_cm": 0.5,
    "fit_consent": "synthetic:fit-form-consent",
    "export_format": "DXF with cm unit manifest"
  },
  "result": {
    "pattern_revision": 3,
    "toile_1": {
      "half_chest_cm": 55.2,
      "reach": "restricted",
      "status": "failed"
    },
    "correction": "revise side seam and armscye; no grade from failed base",
    "toile_2": {
      "half_chest_cm": 56.1,
      "back_length_cm": 70.2,
      "sleeve_length_cm": 60.0,
      "reach": "accepted",
      "status": "met"
    },
    "base_approved": true,
    "qualified_signoff": "synthetic:patternmaker-QA",
    "fit_acceptance": "synthetic:wearer-choice",
    "grade_approved_after_base": true,
    "export": {
      "filename": "open-day-pattern-r3.dxf",
      "units": "cm",
      "seam_allowance_cm": 1.0,
      "notch_pairs_checked": true,
      "license": "10 adult units US",
      "status": "draft-file-not-created-by-real-CAD"
    }
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: base_fit_before_grade, grade_deltas_match, unit_and_allowance. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

## Purpose

- Fit-corrected sample, grade rules and export

## When to use

- Versioned pattern and fit assessment
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- Approved tech pack, model or fit-form consent, size chart, fabric stretch/shrink data

## Output

- Versioned pattern and fit assessment
- evidence index
- blockers

## Quality checks

- {"scenario": "Three-size adult shirt pattern", "expected": "Qualified patternmaker signs dimensions and fit test; no claim AI certifies fit"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: fit specialist

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope

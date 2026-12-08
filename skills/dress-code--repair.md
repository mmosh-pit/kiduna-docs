---
name: dress-code-repair
version: 1.0.0
---
# Custody-controlled zipper replacement and remedy

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for custody-controlled zipper replacement and remedy. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. At intake issue custody receipt identifying owner, garment, existing fray/stains, care label and requested result. Photograph only with permission; the synthetic jacket has a broken50 cm front zipper and intact surrounding woven fabric with one preexisting cuff fray. Inspect seam allowance and test a hidden area before removing the old zipper.

2. Quote a50 cm matching coil zipper plus low-force pull, 0.75h labor and materials; clarify that removal of old stitching and any trimming are irreversible. Owner accepts exact zipper/material/color and maximum intervention. No structural fabric cutting beyond the agreed allowance; if fabric is brittle or replacement length differs, stop and re-quote.

3. Protect garment and hardware, carefully unpick old zipper without cutting base cloth, retain it until owner disposition is chosen, align and baste new zipper, test opening/closing before final stitching, then stitch using suitable needle/thread and seam allowance. These are separately attributable physical steps; a recorded checkbox is not an AI inspection.

4. Independent repair check: ten open/close cycles, aligned hem, no caught lining, secure stitching, no new holes and appearance accepted against agreed brief. In the worked first check the lining catches on cycle3; pause return, unpick only affected lining stitch, resew and repeat all ten cycles. Preserve first failure and rework0.25h disposition under agreed no-wage-deduction terms.

5. Owner receives the garment under a signed custody-return receipt, sees preexisting fray and care guidance: avoid excessive heat/force and follow existing care label. A proposed30-day workmanship remedy does not override applicable rights and must be part of actual service terms. Unexpected damage routes to independent remedy review with evidence; do not conceal or impose unilateral liability waiver.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/repair.json. Filled result is examples/domain/repair/result.json, and all ordered atomic payloads/evidence are examples/domain/repair/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:repair:jacket:1",
    "revision": 1,
    "garment_id": "garment:jacket-01",
    "owner_id": "synthetic:client",
    "custody_intake": "custody:repair-in",
    "condition_before": {
      "zipper": "broken",
      "cuff": "preexisting-fray",
      "base_fabric": "intact-woven"
    },
    "zipper_length_cm": 50.0,
    "replacement": {
      "type": "coil",
      "color": "navy",
      "pull": "low-force"
    },
    "material_consent": "synthetic:zipper-and-trim-consent",
    "irreversible_consent": "remove-old-stitches-only; no-base-cloth-cut",
    "agreed_labor_hours": 1.0,
    "return_terms": "agreed workmanship remedy; applicable consumer rights preserved"
  },
  "result": {
    "method_record": [
      "hidden-area-test-met",
      "old-zipper-unpicked",
      "replacement-basted",
      "replacement-final-stitched"
    ],
    "initial_check": {
      "cycles": 3,
      "lining_catch": true,
      "status": "failed"
    },
    "rework": {
      "scope": "affected lining stitch only",
      "hours": 0.25,
      "damage_disposition": "no new base-fabric damage; old fray unchanged"
    },
    "final_check": {
      "cycles": 10,
      "lining_catch": false,
      "hem_aligned": true,
      "stitches_secure": true,
      "new_holes": false,
      "appearance": "customer-accepted",
      "status": "met"
    },
    "labor_hours_actual": 1.0,
    "reviewer": "synthetic:repair-QA",
    "custody_return": "custody:repair-out-owner-ack",
    "care": "follow original care label; avoid force/overheating zipper",
    "payment": "separate-not-settled"
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: repair_consent_and_function, repair_hours_and_custody. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

## Purpose

- Custody-controlled zipper replacement and remedy

## When to use

- Scoped repair estimate and condition evidence
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- Garment custody receipt, existing damage, care label, customer desired outcome and allowed alterations

## Output

- Scoped repair estimate and condition evidence
- evidence index
- blockers

## Quality checks

- {"scenario": "Replace adult jacket zipper", "expected": "Repairer and customer check function and appearance; independent reviewer handles disputed damage"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: repair QA reviewer

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope

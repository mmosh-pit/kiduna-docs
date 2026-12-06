---
name: dress-code-learning
version: 1.0.0
---
# Accessible repair workshop and guarded tool loan

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for accessible repair workshop and guarded tool loan. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. Create an adult beginner hand-repair session with explicit learning goal: safely thread a needle, secure a stitch and mend a practice seam. Confirm trainer competence, consent, access requirements, first-aid/incident route and venue before inviting. No learner is required to repair a customer order or produce a commercial output for free.

2. Worked90-minute lesson:0–10 orientation/consent and safe needle/scissor handling;10–25 trainer demonstrates threading, knot and running/back stitch;25–45 learner practices on scrap with optional adapted grip and seated table;45–65 supervised practice patch;65–80 learner-chosen repair planning or observation;80–90 reflection and counted tool return. A person may observe, stop or decline photos without penalty.

3. Tool loan pairs one named custodian with kit needle1/scissors1/hoop1, condition-before and due-return receipt. Check guards/cords/needle disposal and competent supervision before any powered machine; if a guard is missing, disable machine use and continue hand sewing. Never describe a draft safety checklist as certified training.

4. Learner A consents to hand practice, uses large-eye needle and grip aid, demonstrates secure knot and three backstitches on scrap; trainer records those observed criteria. Learner B chooses observation only, which is a valid occurrence result without forced proof of enjoyment or productivity. Minor participation requires a separate safeguarding plan, absent here.

5. Close with needle/scissors/hoop count. Scissors are returned with bent tip; stop lending, record damage, notify actual custodian through permitted channel and use approved repair/replacement disposition rather than automatic learner charge. Productive paid apprenticeship later needs separate classification, funded exact USDC scope, supervisor and worker rights; attendance grants no credential or work acceptance.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/learning.json. Filled result is examples/domain/learning/result.json, and all ordered atomic payloads/evidence are examples/domain/learning/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:learning:hand-repair:1",
    "revision": 1,
    "session_id": "workshop:hand-repair-adult",
    "duration_minutes": 90,
    "adult_only": true,
    "trainer": "synthetic:qualified-hand-repair-trainer",
    "learning_goals": [
      "safe needle handling",
      "secure knot",
      "three backstitches on scrap"
    ],
    "lesson_minutes": [
      10,
      15,
      20,
      20,
      15,
      10
    ],
    "equipment_mode": "hand-tools-only",
    "loan_kit": {
      "needles": 1,
      "scissors": 1,
      "hoops": 1
    },
    "machine_guard_present": false,
    "machine_enabled": false,
    "photo_required": false,
    "productive_customer_work": false
  },
  "result": {
    "learner_A": {
      "consent": "hand-practice-only",
      "adaptations": [
        "large-eye needle",
        "grip aid",
        "seated table"
      ],
      "observations": {
        "safe_handling": "met",
        "secure_knot": "met",
        "three_backstitches": "met"
      },
      "evidence": "synthetic:trainer-observation-no-photo"
    },
    "learner_B": {
      "choice": "observe-only",
      "completion": "consented observation; no enjoyment proof"
    },
    "tool_return": {
      "needles": 1,
      "scissors": 1,
      "hoops": 1,
      "scissors_condition": "bent-tip",
      "custodian_disposition": "quarantine-and-repair-before-reloan"
    },
    "apprenticeship": "not-created; separate paid productive contract required",
    "credential_awarded": false
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: lesson_time_and_machine_safety, learner_choice_and_paid_work_separation, tool_loan_conservation. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

## Purpose

- Accessible repair workshop and guarded tool loan

## When to use

- Accessible session plan and supervised practice record
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- Learning goals, adult/minor status, trainer qualifications, venue access, machine safety, tool availability

## Output

- Accessible session plan and supervised practice record
- evidence index
- blockers

## Quality checks

- {"scenario": "Adult zipper repair workshop", "expected": "Trainer checks safety and learner consent; no unreviewed credential claim"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: training safety lead

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope

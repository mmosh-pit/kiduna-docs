---
name: dress-code-governance
version: 1.0.0
---
# Onboarding, conflicts, draft authority, fair-pay ledger and appeal

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for onboarding, conflicts, draft authority, fair-pay ledger and appeal. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. Receive membership request, verify linked person/organization and requested role facets separately from consent to contact. Check the actual adopted eligibility policy if one exists; Dress Code has none supplied, so the real request stays pending and no voting rights or role grant is invented. A source proposal cannot appoint its own administrator.

2. Prepare a bounded fair-pay/resource proposal with exact scope, USDC amount, budget source, payee, cancellation/rework terms and conflicts. Identify proposer’s supplier relationship and recuse them from supplier/criterion review. Pin prior authority, electorate, notice/challenge and decision mechanism; all are unresolved for actual Dress Code and block adoption/execution.

3. A separately isolated synthetic governance fixture supplies fictional prior authority ONLY to test a10-unit150USDC worker payable and funded200USDC resource envelope. Record fictional notice/eligible decision and adoption evidence as synthetic, never operational Dress Code governance. A passed decision prepares an execution intent; it does not itself transfer money, accept work or update membership.

4. Reconcile synthetic approved budget200 − worker payable150 =50 unspent; worker earned approval150 is distinct from approved settlement0/not sent. Refund reserve20 and restricted donation30 remain segregated and cannot be spent as unallocated50 without their own rules. KI compute8 units is a separate usage record, not payable compensation or fundraising.

5. Handle a maker’s contested rework charge by preserving original terms/evidence, pausing disputed deduction, assigning independent reviewer and appeal role, recording reasoned correction and separate case closure. Owner departure pauses new effects; actual succession authority must appoint a successor and explicitly preserve obligations. No Scout self-appointment or private-corpus transfer.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/governance.json. Filled result is examples/domain/governance/result.json, and all ordered atomic payloads/evidence are examples/domain/governance/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:governance:case:1",
    "revision": 1,
    "real_duna_authority": "unadopted-unresolved",
    "membership_request": {
      "principal": "synthetic:maker-applicant",
      "requested_role": "repairer",
      "contact_consent": false,
      "state": "pending-no-admission"
    },
    "proposal": {
      "id": "synthetic-proposal:fair-pay",
      "amount_usdc": 150.0,
      "payee": "synthetic:maker",
      "conflicted_person": "synthetic:supplier-proposer",
      "recusal_required": true
    },
    "isolated_test_authority": {
      "data_class": "synthetic-only",
      "prior_policy": "fictional:policy-r1",
      "notice": "fictional:notice-complete",
      "decision": "fictional:eligible-decision",
      "adoption": "fictional:adoption-receipt"
    },
    "budget_usdc": 200.0,
    "refund_reserve_usdc": 20.0,
    "restricted_funds_usdc": 30.0,
    "KI_compute_units": 8
  },
  "result": {
    "real_membership_state": "pending",
    "real_policy_adopted": false,
    "real_effects": 0,
    "synthetic_recusal": "supplier-proposer-excluded",
    "synthetic_payable_usdc": 150.0,
    "synthetic_unspent_budget_usdc": 50.0,
    "synthetic_settlement_usdc": 0.0,
    "dispute": {
      "case_id": "synthetic:rework-charge",
      "initial": "proposed-deduction-disputed",
      "independent_review": "deduction-not-in-accepted-terms",
      "appeal": "upheld-no-deduction",
      "closure": "reasoned-case-closure-only"
    },
    "succession": {
      "old_owner_departed": true,
      "new_effects": "paused",
      "successor": null,
      "obligations": "retained"
    }
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: governance_no_real_adoption, governance_funds_separate, governance_recusal_appeal_succession. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

## Purpose

- Onboarding, conflicts, draft authority, fair-pay ledger and appeal

## When to use

- Typed charter/policy proposal and eligibility questions
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- Current registry, proposed charter, conflicts declarations, decision authority evidence, budget and consent

## Output

- Typed charter/policy proposal and eligibility questions
- evidence index
- blockers

## Quality checks

- {"scenario": "Fair-pay and reserve policy packet", "expected": "Independent governance reviewer and counsel identify applicable adoption path"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: governance reviewer

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope

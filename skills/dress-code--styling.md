---
name: dress-code-styling
version: 1.0.0
---
# Accessible budgeted wardrobe consultation and image withdrawal

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for accessible budgeted wardrobe consultation and image withdrawal. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. Ask the person’s chosen expression, occasion, existing garments, spending cap, comfort/fit needs and access preferences. Do not infer gender, wealth, body worth or health needs. The worked adult asks for a creative interview outfit, seated comfort, easy closures and budget90; they permit text and optional one reference photo for this session only.

2. Build three usable options with actual item choices and totals: existing navy trousers+existing white shirt+zipper repair35 =35; existing trousers+secondhand soft cardigan45+existing tee =45; made-to-order snap shirt80+existing trousers =80. Existing items cost0 incremental. Taxes/shipping and availability are unknown and must fit the remaining cap before purchase; a suggestion is not stock availability or a fit guarantee.

3. Discuss silhouette/ease/closure and seated movement using person-provided descriptions. Avoid appearance scores. The client selects option1 but asks for a lower-force zipper pull; revise the repair brief before acceptance. Record session time, person-selected option, budget caveats and a separate provider handoff only with consent.

4. If image consent is withdrawn, tombstone optional image-derived notes and remove cached projection references; retain a minimum consent receipt separately if required. Rebuild the plan from text rather than requiring a new photo. No retailer or tailor receives the image by default.

5. Finish when the person acknowledges the plan is useful or elects to stop. No compulsory proof of enjoyment, purchase or membership. Any booking, image transfer or purchase is a separate exact action with actual authority.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/styling.json. Filled result is examples/domain/styling/result.json, and all ordered atomic payloads/evidence are examples/domain/styling/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:styling:interview:2",
    "revision": 2,
    "person_id": "synthetic:client",
    "occasion": "creative interview",
    "budget_cap_usd": 90.0,
    "access_preferences": [
      "seated comfort",
      "easy low-force closures"
    ],
    "input_mode": "text-plus-optional-reference-photo",
    "image_consent": {
      "id": "consent:image:1",
      "purpose": "this-session-only",
      "sharing": false
    },
    "existing_garments": [
      "navy trousers",
      "white shirt",
      "plain tee"
    ],
    "options": [
      {
        "id": "option-1",
        "items": [
          "existing navy trousers",
          "existing white shirt",
          "zipper repair with easy pull"
        ],
        "incremental_usd": 35.0
      },
      {
        "id": "option-2",
        "items": [
          "existing trousers",
          "secondhand soft cardigan",
          "existing tee"
        ],
        "incremental_usd": 45.0
      },
      {
        "id": "option-3",
        "items": [
          "made-to-order snap shirt",
          "existing trousers"
        ],
        "incremental_usd": 80.0
      }
    ],
    "purchase_authorized": false
  },
  "result": {
    "session_minutes": 40,
    "fit_caveat": "text-based draft; try seated movement and actual garment before purchase",
    "cost_caveat": "tax/shipping/stock unknown; confirm within remaining cap",
    "selected_option": "option-1",
    "customer_revision": "add easy zipper pull",
    "accepted_revision": 2,
    "customer_acceptance": "synthetic:client-plan-r2",
    "image_withdrawn": true,
    "image_tombstone": "tombstone:image:1",
    "retained_plan_mode": "text-only",
    "handoff": "repair brief draft; no booking or photo transfer"
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: styling_three_options_budget, styling_withdrawal_no_image_transfer. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

## Purpose

- Accessible budgeted wardrobe consultation and image withdrawal

## When to use

- Consented style brief and wardrobe options
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- Person-selected fit/preferences, occasion, budget, accessibility needs and consented images only

## Output

- Consented style brief and wardrobe options
- evidence index
- blockers

## Quality checks

- {"scenario": "Three accessible wardrobe options using existing garments", "expected": "Client reviews suitability; stylist validates practical fit and access needs"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: qualified stylist

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope

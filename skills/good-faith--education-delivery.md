---
name: good-faith-education-delivery
description: an educator proposes learning or publication; prepare bounded proposed work using reviewed templates.
version: 1.0.0
---
# Education Delivery

Trigger: an educator proposes learning or publication. Nontrigger: unrequested contact, automatic enrollment, unknown executable behavior or professional certification.
Inputs: Community approval, curriculum source/rights, audience and accessible format.
Outputs: the complete education-session body and exact domain failure/handoff shown below, with no inferred authority.

Procedure: Verify educator role and content authority with each community. Check rights, translation, age/safeguarding and room/format needs. Set optional participation and feedback. Human facilitator delivers approved content; record occurrence only. Review feedback and resource edits without credential or enjoyment inference. Publication needs exact rights and separate release confirmation.

Preconditions: current principal/representation, exact catalog pins, purpose-limited evidence and actual resource/qualification review for affected operations. Missing production grants still permits public explanation/local authoring.
Allowed capabilities: draft.prepare, evidence.submit, review.request. Each is a typed offline capability with production binding absent; the method grants no access.
Reviewer: activity-specific qualified independent role in work/activities.json. Return material exceptions with owner and acceptance criterion.

## Purpose
Produce the concrete education-session result below while preserving Good Faith autonomy, actual scope and professional boundaries.

## When to use
Use the trigger and nontrigger above. This case is synthetic; it does not appoint operators or activate services.

## Inputs
The complete input and resulting artifacts are in [worked-case.json](worked-case.json).

```json
{
  "asset_id": "synthetic:gf:glossary-A",
  "asset_digest": "45604f4077bbe389b386e33380cb7f03c6990fc1dd3b8511f7b14c806ab17236",
  "revision": 1,
  "required_rights": [
    "author",
    "translation"
  ],
  "rights": [
    {
      "kind": "author",
      "asset_digest": "45604f4077bbe389b386e33380cb7f03c6990fc1dd3b8511f7b14c806ab17236",
      "license": "community-session-only",
      "audience": "session-A"
    },
    {
      "kind": "translation",
      "asset_digest": "45604f4077bbe389b386e33380cb7f03c6990fc1dd3b8511f7b14c806ab17236",
      "license": "community-session-only",
      "audience": "session-A"
    }
  ],
  "audience": "session-A",
  "educator": "synthetic:gf:educator",
  "community_content_approval": true,
  "youth": true,
  "supervisor": "synthetic:gf:qualified-supervisor",
  "feedback_optional": true
}
```

## Steps
1. Bind author and translation permissions to this exact glossary digest, audience and revision; online text alone is not permission.
2. Each community’s delegate reviews its own terminology; educator checks scope and accessible large-type format.
3. Confirm actual named safeguarding supervisor for youth session; absence holds delivery.
4. Prepare session resource and occurrence form; optional feedback and attendance never create certification.

## Output
```json
{
  "kind": "education-session",
  "asset_id": "synthetic:gf:glossary-A",
  "rights_complete": true,
  "missing_rights": [],
  "delivery_state": "draft-ready-for-human",
  "attendance_proven": false,
  "credential_issued": false,
  "feedback_optional": true
}
```

## Human review and return handoff
Educator/content delegates and qualified supervisor own actual delivery; rights editor approves publication separately.

## Failure, correction and recovered result
Failure input: translation permission concerns a different asset digest.
Expected hold: missing translation rights; hold resource release.
Correction: rights holder supplies exact version/audience translation license; qualified editor rechecks.
Recovered output: "rights_complete true; external publishing remains unexecuted".

## Quality checks
Match the exact input/output body and digest, mandatory domain lines, scope/revision and required qualification. Do not confuse local artifact construction with actual delivery, adoption or settlement. Tests: `test_repaired.test_method_education_delivery` validates the computed outputs and failure/correction. Language quality/model evaluation remains not run.

## Tools needed

- draft.prepare
- evidence.submit
- review.request

## Limits

- Use only the capabilities the kit names for this skill: draft.prepare, evidence.submit, review.request

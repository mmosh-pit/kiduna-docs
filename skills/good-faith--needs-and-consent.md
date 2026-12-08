---
name: good-faith-needs-and-consent
description: a person asks for practical support; prepare bounded proposed work using reviewed templates.
version: 1.0.0
---
# Needs And Consent

Trigger: a person asks for practical support. Nontrigger: unrequested contact, automatic enrollment, unknown executable behavior or professional certification.
Inputs: Only one consented burden and permitted contact purpose.
Outputs: the complete needs-summary body and exact domain failure/handoff shown below, with no inferred authority.

Procedure: Separate service buyer, religious community, beneficiary and person representative; verify actual role before access. Capture burden/output and accessibility without belief/pastoral data. Show proposed options and cancellation/export. Draft membership separately from service request. Return the redacted summary for approval.

Preconditions: current principal/representation, exact catalog pins, purpose-limited evidence and actual resource/qualification review for affected operations. Missing production grants still permits public explanation/local authoring.
Allowed capabilities: identity.verify, draft.prepare. Each is a typed offline capability with production binding absent; the method grants no access.
Reviewer: activity-specific qualified independent role in work/activities.json. Return material exceptions with owner and acceptance criterion.

## Purpose
Produce the concrete needs-summary result below while preserving Good Faith autonomy, actual scope and professional boundaries.

## When to use
Use the trigger and nontrigger above. This case is synthetic; it does not appoint operators or activate services.

## Inputs
The complete input and resulting artifacts are in [worked-case.json](worked-case.json).

```json
{
  "organization_id": "synthetic:gf:temple-A",
  "representative": "synthetic:gf:treasurer-A",
  "authority": {
    "issuer": "synthetic:gf:temple-board",
    "scope": [
      "needs-summary"
    ],
    "revision": 1
  },
  "consent": {
    "purpose": "administration-needs",
    "contact": false
  },
  "burden": "Monthly volunteer rota takes four hours",
  "desired_output": "One draft rota with backup slots",
  "access": "Printable large type"
}
```

## Steps
1. Check representative scope contains needs-summary, without interpreting it as contract/signing authority.
2. Record one burden and requested output, no belief/pastoral/donor narrative.
3. Keep contact choice false; prepare local summary and printable service options, no invite or enrollment.

## Output
```json
{
  "kind": "needs-summary",
  "organization_id": "synthetic:gf:temple-A",
  "result": "One draft rota with backup slots",
  "access": "Printable large type",
  "estimated_current_hours": 4,
  "contact_permitted": false,
  "membership": "not-requested",
  "service_acceptance": null
}
```

## Human review and return handoff
Organizer returns redacted summary to the treasurer; actual service contract and membership each require separate decision.

## Failure, correction and recovered result
Failure input: authority scope becomes [].
Expected hold: hold delegated summary; public explanation remains available.
Correction: board supplies scope needs-summary revision 2; member reconfirms purpose.
Recovered output: "same local needs output, no contact permission".

## Quality checks
Match the exact input/output body and digest, mandatory domain lines, scope/revision and required qualification. Do not confuse local artifact construction with actual delivery, adoption or settlement. Tests: `test_repaired.test_method_needs_and_consent` validates the computed outputs and failure/correction. Language quality/model evaluation remains not run.

## Tools needed

- identity.verify
- draft.prepare

## Limits

- Use only the capabilities the kit names for this skill: identity.verify, draft.prepare

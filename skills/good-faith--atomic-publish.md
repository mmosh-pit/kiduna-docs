---
name: good-faith-atomic-publish
description: Prepare the exact finite publish outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Prepare one accessible licensed learning resource — atomic preparation

## Purpose
Public text is not assumed licensed; publishing effect separately confirmed. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Match every required author/translation right to exact asset digest and audience; hold the mismatched translation. Edit actual accessible text into a new version with a computed body digest. Build a separate exact unsent release intent.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### verify-rights
Tool: gf.publish.prepare.

Input:
```json
{
  "request_id": "atomic-verify-rights",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "verify-rights",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "glossary-A",
    "resource_revision": 1,
    "data": {
      "asset_id": "glossary-A",
      "asset_digest": "c54619f44159711a7d8f8546fb76522d5e7217e96882cabac0dfce1b0975f1bb",
      "audience": "session-A",
      "required_rights": [
        "author",
        "translation"
      ],
      "rights": [
        {
          "kind": "author",
          "asset_digest": "c54619f44159711a7d8f8546fb76522d5e7217e96882cabac0dfce1b0975f1bb",
          "audience": "session-A",
          "license": "session-only"
        },
        {
          "kind": "translation",
          "asset_digest": "f8864f1d39b0aef79d4fa8611af4d99f9d7146cfbb7241b90aa9bb9544adc7ef",
          "audience": "session-A",
          "license": "session-only"
        }
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "resource-license-verification-draft",
  "asset_id": "glossary-A",
  "asset_digest": "c54619f44159711a7d8f8546fb76522d5e7217e96882cabac0dfce1b0975f1bb",
  "audience": "session-A",
  "missing_rights": [
    "translation"
  ],
  "state": "held",
  "publication_authorized": false
}
```

### edit-resource
Tool: gf.publish.prepare.

Input:
```json
{
  "request_id": "atomic-edit-resource",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "edit-resource",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "glossary-A",
    "resource_revision": 1,
    "data": {
      "asset_id": "glossary-A",
      "prior_revision": 1,
      "title": "Shared terms with distinct meanings",
      "edited_body": "Each speaker explains their own terms; common words need not mean common doctrine.",
      "accessible_format": "large-type plain-language text",
      "translation_review": "qualified local review still required"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "accessible-resource-draft",
  "asset_id": "glossary-A",
  "prior_revision": 1,
  "new_revision": 2,
  "title": "Shared terms with distinct meanings",
  "body": "Each speaker explains their own terms; common words need not mean common doctrine.",
  "format": "large-type plain-language text",
  "translation_review": "qualified local review still required",
  "body_digest": "8eabbdceb37eeac0d15ed6d148c3ac6d5ba30bbbee5ed7f1d2da92fc9418c8df",
  "published": false
}
```

### prepare-release
Tool: gf.publish.prepare.

Input:
```json
{
  "request_id": "atomic-prepare-release",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "prepare-release",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "glossary-A",
    "resource_revision": 1,
    "data": {
      "asset_id": "glossary-A",
      "asset_digest": "c54619f44159711a7d8f8546fb76522d5e7217e96882cabac0dfce1b0975f1bb",
      "audience": "session-A",
      "account": "unbound-org-docs",
      "license_ref": "author-and-translation-session-license",
      "rights_review_digest": "20a29899402af1ce92350ae6770fa4a7c279d4a8c26fa7026e29aadbd52807f0"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "exact-resource-publication-intent",
  "asset_id": "glossary-A",
  "asset_digest": "c54619f44159711a7d8f8546fb76522d5e7217e96882cabac0dfce1b0975f1bb",
  "audience": "session-A",
  "account": "unbound-org-docs",
  "license_ref": "author-and-translation-session-license",
  "rights_review_digest": "20a29899402af1ce92350ae6770fa4a7c279d4a8c26fa7026e29aadbd52807f0",
  "published": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. Public text is not assumed licensed; publishing effect separately confirmed. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_publish` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
rights editor and community doctrine owner. Owner role: educator. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.publish.prepare

# treasury — Celebrity Solar method

## Steps

Version 1.0.0; status author-reviewed offline. Trigger: A period invoice or payable needs review.

Inputs: accepted contracts, bank/provider evidence, restrictions, grants. Output: reconciled record and authorized payable draft.

1. Separate restricted cash and project assets from operating funds.
2. Reconcile evidence, earned fees and exact accepted compensation.
3. Obtain independent approval and exact funded effect; reconcile unknown results.

Worked case: A $50,000 grant award with no receipt is not $50,000 cash.

Failure/recovery: No self-approved settlement or distribution.

Allowed capabilities: retrieval.read, draft.prepare, record.evidence; provider/human effects use separate reviewed templates with actual grants and confirmation. Independent review is required for consequential outputs. Preserve accepted terms and return evidence hashes, unresolved conditions and receiving role. Teach → Refine → Test → Save creates a new reviewed immutable version; quarantine imported code and preserve source lineage. This package is a runtime method artifact, not an installed Codex permission.

## Purpose

- treasury — Celebrity Solar method

## When to use

- A period invoice or payable needs review
- Not for: no consent or scope for consequential effect
- Not for: not a professional authorization

## Inputs

- accepted contracts, bank/provider evidence, restrictions, grants

## Output

- reconciled record and authorized payable draft

## Quality checks

- {"input": "A $50,000 grant award with no receipt is not $50,000 cash.", "expected": "reconciled record and authorized payable draft"}
- {"input": "No self-approved settlement or distribution.", "expected": "Return precise blocker and safe remaining work"}
- Reviewed by: qualified domain role for consequential judgment

## Tools needed

- retrieval.read
- draft.prepare
- record.evidence

## Limits

- method only; grants no Tool permission
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare, record.evidence
- Not for: no consent or scope for consequential effect
- Not for: not a professional authorization

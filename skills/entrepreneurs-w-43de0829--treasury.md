# treasury — Entrepreneurs Without Borders method

## Steps

Version 1.0.0; status author-reviewed offline. Trigger: An invoice grant or payment needs review.

Inputs: contracts, receipts, restrictions, accepted work. Output: reconciled ledger and funded payable draft.

1. Separate earned income, cash, receivables, advances and restrictions.
2. Check eligible costs and independent approval.
3. Prepare exact effect and reconcile unknown provider outcome before retry.

Worked case: A $20,000 advance for undelivered work remains an obligation.

Failure/recovery: Compute presale is not free operating cash; no self-approved payment.

Allowed capabilities: retrieval.read, draft.prepare, record.evidence; provider/human effects use separate reviewed templates with actual grants and confirmation. Independent review is required for consequential outputs. Preserve accepted terms and return evidence hashes, unresolved conditions and receiving role. Teach → Refine → Test → Save creates a new reviewed immutable version; quarantine imported code and preserve source lineage. This package is a runtime method artifact, not an installed Codex permission.

## Purpose

- treasury — Entrepreneurs Without Borders method

## When to use

- An invoice grant or payment needs review
- Not for: no consent or scope for consequential effect
- Not for: not a professional authorization

## Inputs

- contracts, receipts, restrictions, accepted work

## Output

- reconciled ledger and funded payable draft

## Quality checks

- {"input": "A $20,000 advance for undelivered work remains an obligation.", "expected": "reconciled ledger and funded payable draft"}
- {"input": "Compute presale is not free operating cash; no self-approved payment.", "expected": "Return precise blocker and safe remaining work"}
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

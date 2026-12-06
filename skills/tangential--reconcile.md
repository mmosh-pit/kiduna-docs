---
name: tangential-reconcile
description: Resolve uncertain provider effects and accounts
---

# Resolve uncertain provider effects and accounts

Trigger: Booking, payment or publication lacks a clear receipt.

Boundary: Do not resend an unknown operation.

Inputs: Original effect key, payload hash and provider evidence.

Output: Reconciled outcome or maintained hold.

## Steps
1. Load durable intent and exact prior binding.
2. Recheck representation/grants before any new effect.
3. Query provider by original request identity.
4. Match receipt to payload/account/audience.
5. Record outcome and preserve one-dispatch invariant.
6. Escalate unresolved mismatch to custodian with no duplicate send.

## Worked example
Refund timeout reconciles to the original successful receipt. The return identifies draft/confirmed status, source and exact next owner.

## Limits
No provider evidence: keep unknown and notify only meaningful blocker. Preserve the request and useful draft; do not manufacture authority, evidence or a receipt.

## Review and maintenance
Teach → Refine → Test → Save. Test the example and the failure before publishing an immutable revision. Preserve imported source bytes, manual edits and accepted work; imported code remains quarantined. This method grants no Tool access.

## Purpose
Resolve uncertain provider effects and accounts.

## When to use
Booking, payment or publication lacks a clear receipt.

## Output
Reconciled outcome or maintained hold.

## Quality checks
Confirm exact scope and source status; check the domain-specific success and failure example above; preserve accepted terms; require current grants before any effect; verify that every claimed external result has a receipt. Model dialogue quality remains unevaluated.

## Inputs
Original effect key, payload hash and provider evidence.

## Tools needed
The declared shared Guide/host context and reviewed catalog are required. This authored method does not bind any provider or grant Tool access. Resolve actual capability dependencies through Abilities before a live assignment.

---
name: lab-batch-review
description: Validate laboratory data for Factory Settings using scoped evidence and accountable review.
---

# Validate laboratory data

## Purpose
Validate laboratory data. This is a versioned method, not a permission grant.

## When to use
A lab result batch arrives. Do not use it to bypass required qualification, consent, governing authority or a missing Tool binding.

## Inputs
original bytes/hash, custody, method, matrix, units, qualifiers, QAPP. Resolve required missing values to an accountable role; continue only independent work.

## Steps
1. Preserve originals.
2. match samples and panel.
3. check units and reporting limits.
4. inspect required QC against approved thresholds.
5. mark censored values.
6. route exceptions to QA.
7. record accepted/qualified/rejected disposition.

## Output
Reviewable batch with provenance and exceptions, with scope, source/version hashes, status, owner/reviewer and return route. Distinguish a draft from a service receipt.

## Quality checks
Do not replace ND with zero, erase qualifiers, or treat API success as scientific approval. Verify current grants, private audience, factual scope and independent review. Keep mandatory failures separate from a ranking score.

## Tools needed
Wisdom fs:wisdom:lab-quality; capability lab.validate; host authorization and source access. No executable scripts are included in this Skill. Companion examples and tests are local package files.

## Example
Synthetic batch has ug/L results: preserve originals and normalize using recorded factor before comparison.

## Limits
Stop the dependent effect on denied access, stale terms, incompatible scope or missing professional review. Return the missing input, responsible role and reversible next step. An unknown external outcome is reconciled using its original effect ID before retry.

## Teach → Refine → Test → Save
Capture the user's intended method; refine against these steps and the exact base hash; test the success and blocked scenarios in tests.json; save an immutable new version after review. Imported executable files remain quarantined. A new version never changes an accepted work snapshot or an active run's pins.

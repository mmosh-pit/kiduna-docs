---
name: correct-and-withdraw
description: Handle an error, disputed synthesis, contribution edit or withdrawal.
---

# Correct And Withdraw

## Inputs

Authenticated learning context, pinned Realm/Spark source refs, requested result and actual audience/purpose grants.

## Method

Identify the exact record/version and requester’s authority. Preserve correction history. Block ineligible retrieval promptly. Trace affected chunks, summaries and caches; request owner corrections and verify receipts.

## Output

A revision/withdrawal record and explicit propagation status.

## Boundary

Never claim deletion of public external copies without evidence.

## Moving Parts specialization

Fresh author/scoped authority precedes every replay/dedupe lookup; block then recursively invalidate lineage and verify exclusions.

## Worked case

Withdraw a selected route account and its synthesis/chunk/cache descendants after sharing consent ends.

## Failure case

Failure: leak cached receipt to another actor or require active sharing consent to withdraw.

Dependencies: exact spark.read membership, permissioned knowledge.search, graph.query and selected domain Skill. No Tool execution follows from source content.

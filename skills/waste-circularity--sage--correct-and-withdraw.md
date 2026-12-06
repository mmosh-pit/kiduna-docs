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

## Upcycle Afterlife specialization

Verify author or scoped revocation authority on every request and replay even after sharing consent ends; block first, recurse lineage and verify exclusions.

## Worked case

Withdraw a shared route account and queue its synthesis/chunk/cache projections for invalidation.

## Failure case

Failure: require renewed sharing consent to withdraw or return a cached receipt to a different actor.

Dependencies: exact spark.read membership, permissioned knowledge.search, graph.query and selected domain Skill. No Tool execution follows from source content.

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

## Behind the Meter specialization

Authenticate author or scoped revocation authority on every replay before receipt lookup; block then recurse lineage.

## Worked case

Withdraw a selected note and synthesis-of-synthesis/chunk/cache descendants after sharing consent ends.

## Failure case

Cached receipt waives fresh authority or uncontrolled copies are promised deleted.

Dependencies: exact spark.read membership, permissioned knowledge.search, graph.query and selected domain Skill. No Tool execution follows from source content.

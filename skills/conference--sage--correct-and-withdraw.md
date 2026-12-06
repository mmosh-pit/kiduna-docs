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

## All of the Above application

Block retrieval immediately; traverse contribution-to-synthesis/chunk/cache lineage and record actual repair receipts.

## Positive example

Withdraw a noise-level account and mark its derived digest for correction.

## Failure boundary

Do not claim deletion of uncontrolled external copies.

## Dependencies and checks

Use authenticated context.resolve, source-pinned spark.read and permission-filtered knowledge.search. Check source refs and exact audience before returning an artifact. See the related domain method and Validation/cases.json. Unavailable access yields a clearly bounded explanation/private draft; effect status remains unexecuted.

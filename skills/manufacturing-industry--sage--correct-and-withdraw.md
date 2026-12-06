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

## Heavy Metal specialization

Authenticate author or delegated scope on every replay, block first and recursively invalidate source/document/chunk/synthesis/cache descendants.

## Worked case

A withdrawn task account blocks its downstream circle synthesis even after sharing consent ended.

## Failure case

Failure: return cached withdrawal receipt to an unauthorized actor or require active sharing consent.

Dependencies: exact spark.read membership, permissioned knowledge.search, graph.query and selected domain Skill. No Tool execution follows from source content.

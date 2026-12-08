---
name: face-value-apprenticeship
description: "Prepare accepted-placement proposal, supervised review and exit/transfer record with current scope, exact accepted terms and qualified independent review."
version: 1.0.2
---
# Multi-city apprenticeship placement and supervised progression

## Purpose
accepted-placement proposal, supervised review and exit/transfer record. Fully authored inactive pathway.

## When to use
Use only on an explicit scoped request or accepted delegated Activity; offer decline/save/adapt. No automatic enrollment or grants.

## Inputs
learner choice, host and supervisor qualifications, city jurisdiction, lawful work/learning scope, pay and insurance agreement, learning plan, supervision capacity, accessible schedule. [Specification](specification.schema.json) and [planning input](domain-input.schema.json) define draft shapes.

## Steps
1. Collect learner-chosen goals, city/time/access preferences and minimum necessary qualifications. Find permitted host offers; compare multiple eligible choices without assigning a learner from a recommendation.
2. Validate each host establishment and named supervisor against actual local licensing, training-program status, insurance and supervision capacity. Distinguish registered apprenticeship, other paid learning and observation; never promise registration or license credit from a workshop.
3. Prepare a finite placement plan with exact tasks, prohibited activities, mentor ratio/capacity, hours, learning milestones, compensation/payroll responsibility, insurance, accommodation, consent, complaint route and start/end review dates. Learner, host and supervisor separately accept the same revision before any work.
4. Collect attributed supervised progress and independent check-ins; stop unsafe or out-of-scope work, preserve earned pay and route incidents. Learner may exit; transfer to another city/host requires new local verification and acceptance, with consented learning records and no automatic permission portability.
Read the complete [operating procedure](PROCEDURE.md) before using this method.

## Output
accepted-placement proposal, supervised review and exit/transfer record. [Method result](result.schema.json), [planning result](domain-result.schema.json), [worked record](worked-example.json) and [positive/negative case](domain-worked.json). Actual accepted plan or ledger event needs separate host authority.

## Quality checks
- learner host and supervisor independently accept exact placement
- local scope pay insurance and supervision evidence current
- progress incidents exit and transfer preserve learner rights and earned obligations
Host supervisor capacity of0 blocks placement. A missing insurance/pay agreement or unilateral task change pauses start; learner retains the choice to decline, exit or seek another host without losing already earned pay.

## Tools needed
Declared typed Tool IDs: authorized.retrieve, work.draft, evidence.append, review.prepare. No imported grant. Exact effect schemas/resources are in manifest.json. Use independent qualified-placement-reviewer, labor-and-licensing-reviewer. Current host identity, records, consent, funding and qualifications are separate activation requirements. KI is compute; legitimate pay obligations require exact lawful terms.

[Actual atomic draft results and negative examples](atomic-drafts.worked.json) use four strict action-specific receipt schemas. These preparation receipts never replace the separate result.schema.json method outcome or its actual criterion evidence.

Read [current consumer and complete envelope contract](LOCAL-RUNTIME.md) before invoking the offline reference or exporting a Scout.

The [immutable named dependency contract](dependency-contract.json) defines every required current fact for this method and its recovery operations. Missing names cannot reduce these requirements.

## Limits

- Use only the capabilities the kit allows: authorized.retrieve, work.draft, evidence.append, review.prepare

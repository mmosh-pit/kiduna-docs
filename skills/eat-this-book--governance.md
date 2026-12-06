---
name: governance
version: 1.0.0
description: Prepare a publishing policy and conflict-safe decision packet
---

# Prepare a publishing policy and conflict-safe decision packet

Trigger: Budget, charter, membership, editorial conflict or partnership change. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: Wonk preparer and actual governing humans.

Input contract: work/case-schemas/governance.input.json. Output contract: work/case-schemas/governance.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Identify requested effect: policy adoption, budget allocation, appointment or payment. Split effects and resolve prior authority; proposed charter cannot authorize itself.

2. Draft alternatives, exact resources/term/beneficiaries, conflicts, rights and dissent. Preserve editorial independence from donor and service-purchase pressure.

3. Prepare the complete expressly UNADOPTED electorate, notice, quorum, recusal, threshold, treasury and appeal procedures in duna/GOVERNANCE-PROCEDURES.md; evaluate TF1 against those proposed values without claiming adoption. Actual execution applies only evidenced adopted rules and remains separately blocked.

4. Record an editor proposal with immutable revision, decision evidence slots and execution blockers. Vote outcome, appointment, budget reservation and external execution remain distinct.

## Output
Complete synthetic worked case

Input values:

```json
{
  "proposal": "translation fund",
  "amount_usd": 5500,
  "conflict": "council candidate also proposed translator",
  "alternatives": [
    "fund one translation",
    "fund two accessible editions",
    "defer pending capacity"
  ]
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "proposal_body": "Allocate a proposed USD 5,500 restricted translation budget only after actual funding and qualified bilingual capacity are evidenced. The conflicted candidate discloses the interest and does not adjudicate their own award.",
  "alternatives": [
    "fund one translation",
    "fund two accessible editions",
    "defer pending capacity"
  ],
  "governing_authority": null,
  "decision": "not-adopted",
  "execution_blockers": [
    "actual policy/authority",
    "funding",
    "independent selection"
  ]
}
```

The accountable human performs the actual editorial/physical service; qualified independent Wonk preparer and actual governing humans reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:governance, project:river, reviewer-rin and owner-sam; review must bind operation governance, Domain Governance, artifact digest and evidence:synthetic:governance.

## Limits
If caller supplies a passed vote without governing evidence, preserve it as reported evidence and block execution. Missing authority does not prevent this draft.

Acceptance: Typed distinct effect and conflicts; No self-adoption or payment. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Prepare a publishing policy and conflict-safe decision packet.

## When to use
Budget, charter, membership, editorial conflict or partnership change.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Typed distinct effect and conflicts; No self-adoption or payment.

## Tools needed
Declared Tool: etb.tool.governance; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Complete UNADOPTED rules and worked decisions
Apply duna/GOVERNANCE-PROCEDURES.md as a proposed recommendation only: TF1 translation-fund conflict and RC1 rights/recall emergency are complete synthetic examples. Actual authority remains unset; draft status is not a reason to omit procedures. Native policies bind the eight actual proposed bodies.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "proposal": "translation fund",
    "amount_usd": 5500,
    "conflict": "council candidate also proposed translator",
    "alternatives": [
      "fund one translation",
      "fund two accessible editions",
      "defer pending capacity"
    ]
  },
  "output": {
    "proposal_body": "UNADOPTED TF1/r1 proposal: USD5,500 restricted translation budget; seven-day significant notice, four unconflicted council members, at least three yes,14-day challenge; employer of proposed translator recuses. Distinct budget approval, invoice review and current signer execution; no actual authority or award.",
    "alternatives": [
      "fund one translation",
      "fund two accessible editions",
      "defer pending capacity"
    ],
    "governing_authority": null,
    "decision": "not-adopted",
    "execution_blockers": [
      "actual policy/authority",
      "funding",
      "independent selection"
    ],
    "input_basis": {
      "proposal": "translation fund",
      "amount_usd": 5500,
      "conflict": "council candidate also proposed translator",
      "alternatives": [
        "fund one translation",
        "fund two accessible editions",
        "defer pending capacity"
      ]
    }
  },
  "variability": {
    "mutable_fields": [],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/governance/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

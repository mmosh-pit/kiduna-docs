---
name: translation
version: 1.0.0
description: Commission and review a translation with credit and term control
---

# Commission and review a translation with credit and term control

Trigger: Rights-cleared translation edition. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: qualified translator and independent bilingual reviewer.

Input contract: work/case-schemas/translation.input.json. Output contract: work/case-schemas/translation.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Pin source edition/revision, target language, dialect/audience, glossary, style, delivery milestones, credit and payment; verify separate translation/adaptation rights.

2. Translator renders a sample with notes for untranslatable references, then completes the commissioned text. No machine tool receives unpublished material without exact permission.

3. Bilingual reviewer checks meaning, omissions, names and voice against source; creator reviews authorized adaptations. Resolve disagreements in a decision log without erasing translator authorship.

4. Produce translation manuscript, glossary, query decisions and credit line. Copyedit/proof the target language after layout and revalidate translated metadata.

## Output
Complete synthetic worked case

Input values:

```json
{
  "source": "The river carried a bell.",
  "source_language": "en",
  "target_language": "es",
  "glossary": {
    "river": "río",
    "bell": "campana"
  },
  "review_note": "retain carried as metaphor"
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "translation": "El río llevaba una campana.",
  "glossary": {
    "river": "río",
    "bell": "campana"
  },
  "query_log": [
    {
      "query": "Literal floating bell or memory?",
      "decision": "Retain ambiguity; no explanatory sentence added."
    }
  ],
  "credit": "Synthetic translation by Luz Example; reviewed by Sol Example",
  "status": "sample-ready-for-human-acceptance"
}
```

The accountable human performs the actual editorial/physical service; qualified independent qualified translator and independent bilingual reviewer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:translation, project:river, reviewer-rin and owner-sam; review must bind operation translation, Domain Culture, artifact digest and evidence:synthetic:translation.

## Limits
If review finds an omitted sentence, return only the affected passage with source location; no final acceptance until reconciled. A translated edition cannot reuse the English print grant.

Acceptance: Source and target revisions linked; Bilingual review and translator credit recorded. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Commission and review a translation with credit and term control.

## When to use
Rights-cleared translation edition.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Source and target revisions linked; Bilingual review and translator credit recorded.

## Tools needed
Declared Tool: etb.tool.translation; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "source": "The river carried a bell.",
    "source_language": "en",
    "target_language": "es",
    "glossary": {
      "river": "río",
      "bell": "campana"
    },
    "review_note": "retain carried as metaphor"
  },
  "output": {
    "translation": "El río llevaba una campana.",
    "glossary": {
      "river": "río",
      "bell": "campana"
    },
    "query_log": [
      {
        "query": "Literal floating bell or memory?",
        "decision": "Retain ambiguity; no explanatory sentence added."
      }
    ],
    "credit": "Synthetic translation by Luz Example; reviewed by Sol Example",
    "status": "sample-ready-for-human-acceptance",
    "input_basis": {
      "source": "The river carried a bell.",
      "source_language": "en",
      "target_language": "es",
      "glossary": {
        "river": "río",
        "bell": "campana"
      },
      "review_note": "retain carried as metaphor"
    }
  },
  "variability": {
    "mutable_fields": [],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/translation/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.

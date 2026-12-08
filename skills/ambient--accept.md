---
name: ambient-accept
description: Accept one exact finite Ambient contribution under current authenticated person intent and offer terms.
---
# Accept one exact finite contribution
## Purpose
Preserve what the participant actually agreed to and prevent oversubscribed offers or silent changes.
## When to use
A person explicitly chooses an exact currently available finite offer. Following, saving, joining or orientation is not acceptance.
## Inputs
Synthetic offer-1 revision1, represented person guest-1 and exact current confirmation. The trusted offer contains title, site, owner, reviewer, one slot, scope, evidence, handoff and zero-USDC voluntary terms; a paid offer additionally needs actual funding.
## Steps
Resolve authenticated person representation and current offer/case/site/owner rights. Compare exact offered revision and expiry, current reviewer readiness, resource/slot availability and funded terms. Show the complete accepted terms. Atomically consume one slot and store a deep immutable terms snapshot plus SHA-256 and person/offer revision. Retried same request returns the same commitment only after current gates. A new offer revision never changes the old snapshot; altered commitments require affected acceptance and separate amendment.
## Output
Commitment-1 referencing offer-1 revision1, terms digest, accepted-synthetic state and settled=false. No real enrollment, paid work, legal obligation or payment is created by this fixture.
## Worked case and correction
Guest-1 voluntarily accepts the one-slot condition-documentation offer with zero USDC, site-tree and qualified reviewer slot. The runtime reserves the slot and stores the full terms. Another request for that slot fails. The owner changes future offer title and revision to2; the stored revision1 terms remain identical. A later actual scope expansion requires an amended offer and new consent, never a silent rewrite.
## Quality checks
Assert exact representation/revision, slot uniqueness, current closure and confirmation, snapshot hash and unchanged accepted terms after source mutation; no settlement or Cycle outcome follows.
## Tools needed
ambient.accept; current trusted host identity/representation/offer/confirmation and resources. This method grants no Tool permission.

## Limits

- Use only the capabilities the kit allows: ambient.accept

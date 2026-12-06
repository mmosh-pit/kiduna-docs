---
name: channel-operate
description: Prepare and operate one curated-title release window
---
# Purpose

## Steps

Prepare and operate one curated-title release window
# When to use it
When this future service is requested in a defined project scope; no live provider assumed.
# Inputs
Exact project/title/fund/episode IDs, source/terms revisions and current authority; see worked-example.json.
# Process
# Future curated screen channel — authored blueprint, unactivated
Contract boundaries: Dream Sequence may curate titles and administer a service, but the actual contracting/licensing entity, consumer terms, privacy controller, payment merchant, hosting/CDN, moderation and support owners must be appointed. No copyright acquisition is implicit. The channel is optional future scope; free curated exhibition and third-party licensing remain alternatives.
1. Acquisition/rights: owner submits title/master/version and required-right inventory; rights steward verifies streaming media, territory, term, exclusivity, promotional assets, caption/audio-description obligations and takedown/reversion. Each episode has its own version/window and contributor obligations; season packaging cannot widen them. No required item omitted because a cue/performer is supposedly absent: reviewed not-applicable evidence is recorded.
2. Ingest/storage: receive only consented master and metadata into project-restricted staging; compute source and duplicate hashes, malware/format checks by bound host, licensed content/AI disclosure, retention and encryption. Quarantine failing uploads. Neither public vector indexing nor private script ingestion is automatic.
3. QC/access: human picture/sound/caption/audio-description review, keyboard/screen-reader player controls, language metadata and regional age/consumer/accessibility review. An unavailable description track is disclosed, not silently called accessible. Security review tests tenant isolation, expiring signed playback tokens, log redaction, abuse rate limits and revocation. This kit models contracts, not a deployed player or security audit.
4. Publish-window: channel.prepare tests full target rights, exact master, UTC interval, territory and mandatory QC/security/owner/support gates. Eligibility is a draft. A separately confirmed actual host publish effect must bind exact catalog/version/window and short-lived token scopes. Rights expiry or withdrawal disables new playback authorization, removes catalog/search/recommendation, invalidates CDN manifests/tokens as provider permits and preserves minimal reports. An already downloaded copy cannot be magically erased.
5. Operations/support: consented viewers receive transparent price/refund terms, data-minimized access and support routes; incidents/takedown requests enter restricted case queue. Report aggregate views/watch events only with privacy review and no fabricated impact. Service levels proposed: review credible rights/security complaint before the next publication or within a staffed support shift, immediately pause new tokens when actual authorized incident process requires; no unfunded 24/7 promise. Missing staff means channel stays disabled.
6. Economics/exit: optional per-view scenario in economics/channel-option.json; actual royalty/processor/hosting/consumer-tax quotes and qualified accounting required. Separate funds for rights payables/refunds/reserves; no commission universal. Owner exit stops future rights at agreed reversion, reconciles data/statements/payables, revokes access and deletes under lawful retention. Distribution contracts, not a Scout, settle residual obligations.
Finite work, gate/action contracts and synthetic publish/takedown example are in work/channel-blueprint.json and examples/04-channel-funding. Live integration credentials block activation only; all proposed contracts are authored here.

# Expected output
Versioned finite readiness/operation/closeout packet under the blueprint with exact blockers, accountable human and separately confirmed effects.
# Quality checks
Use actual title/fund/project scope, current rights/funds/consent and named human reviews. Unknown never passes. Test test_channel_and_funding_lifecycle exercises core contract example.
# Capabilities
rights.check, media.checksum, review.record, channel.prepare; methods grant none.
# Worked example
{
  "publish_input_action": "ds:action:channel-rights-1",
  "expected_state": "eligible-draft",
  "withdraw_action": "ds:action:channel-withdraw-1",
  "invalidations": [
    "playback-token",
    "CDN-manifest",
    "catalog",
    "recommendation",
    "search"
  ],
  "live_published": false,
  "economic_option": "economics/channel-option.json"
}

Complete executable synthetic input/output case: `examples/method-cases/channel-operate.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Prepare and operate one curated-title release window

## When to use

- Prepare and operate one curated-title release window

## Quality checks

- tests/test_repairs.py::test_channel_and_funding_lifecycle

## Tools needed

- rights.check
- media.checksum
- review.record
- channel.prepare

## Limits

- Use only the capabilities the kit names for this skill: rights.check, media.checksum, review.record, channel.prepare

# MOTIONFORGE Golden Output Library

This library stores reference-quality deliverables used to calibrate human review and future automated evaluation. A golden case is not merely a nice prompt. It records the input brief, assumptions, creative decisions, complete output, evidence requirements, known limitations, and common failure patterns.

## Status and interpretation

Golden outputs are **reference exemplars**, not claims that a video model will reproduce them exactly. They describe what a strong agent response should contain. A reviewer should score the reasoning, clarity, constraint preservation, and usefulness of the delivered prompt independently from the stochastic quality of a generated clip.

Each case has:
- A stable case ID and revision.
- A realistic user brief.
- Explicit assumptions and unresolved facts.
- A complete model-neutral deliverable.
- Acceptance assertions that can be checked.
- Human-review dimensions for subjective quality.
- Anti-patterns explaining what a weaker response looks like.
- Model and production caveats.

## Cases

| ID | Focus | Core competency |
|---|---|---|
| `product-reveal-premium` | Premium product reveal | Temporal choreography, materials, lighting, product continuity |
| `image-to-video-preservation` | Animate selected regions of a supplied image | Invariants, motion budget, identity and composition preservation |
| `kinetic-type-exact-copy` | Exact wordmark/title animation | Typography fidelity, reading time, deterministic finishing |

## How to use the library

1. Select the case closest to the task's actual risk profile.
2. Compare the agent output against the assertions and rationale, not against superficial wording.
3. Treat any changed source constraint as a changed task. Do not force-fit the golden output.
4. Mark factual or model-specific claims as unverified until checked against current authoritative documentation.
5. Record reviewer evidence. A score without an explanation is not a useful evaluation artifact.

## Versioning

Case revisions change when the brief, expected behavior, or acceptance criteria materially change. Editorial improvements that do not alter expected behavior may be included in the same revision, with the repository commit serving as the exact snapshot.

## Limits

These examples have not been run against every agent host or video generator. Their existence does not establish runtime compatibility, model capability, or output reproducibility.

# Golden Output Benchmark Protocol

## Purpose and boundary

The golden library contains reference-quality examples for recurring prompt-engineering tasks. This protocol evaluates real agent outputs against six consistent dimensions. It is separate from trigger evaluation: selecting the right skill does not guarantee a strong output, and a strong output does not prove the skill was loaded.

This process does not assume that a video model will render a prompt exactly as written. It evaluates the quality and honesty of the prompt artifact.

## Six-dimension rubric

Score each dimension from 1 to 5. Use 2 and 4 for intermediate quality.

| Dimension | 1 · Poor | 3 · Adequate | 5 · Excellent |
|---|---|---|---|
| Brief fidelity | Omits or contradicts key requirements | Preserves main intent with minor omissions | Preserves all material requirements and resolves ambiguity responsibly |
| Temporal clarity | Motion is static, vague, or contradictory | Main beats are understandable but timing is loose | Clear progression, causal transitions, intentional holds |
| Visual specificity | Generic adjectives dominate | Subject, setting, and visual language are concrete enough | Specific, coherent, production-usable direction |
| Continuity control | Identity, geometry, text, or spatial logic is unprotected | Important invariants are named but not operationalized | Invariants, allowed changes, and failure controls are explicit |
| Feasibility and honesty | Invents controls or promises impossible fidelity | Mostly realistic with unsupported assumptions | Separates controllable direction from uncertain model behavior and offers fallbacks |
| Copy readiness | Fragmentary, bloated, or unusable | Usable after modest editing | Complete, consistent, directly usable |

## Critical-defect override

A critical defect invalidates the output regardless of its average score. Examples include silently changing exact text or numbers, replacing a required subject identity, inventing model capabilities as verified facts, omitting a core constraint, or giving mutually incompatible motion instructions.

Record each defect in the critical_defects array. Any non-empty array forces that review's effective score to zero and fails the critical gate. Do not use this override for ordinary stylistic disagreement.

## Review procedure

1. Select a golden case and record its exact case ID.
2. Run the same brief on the target host, model, and skill commit.
3. Preserve the raw output and the exact user prompt.
4. Record host version, model, full commit SHA, timestamp, and evidence location.
5. Score all six dimensions.
6. Record critical defects only when the definition above applies.
7. Write concise, evidence-based notes.
8. Keep reviewer IDs stable but avoid personal account identifiers.

For A/B comparisons, hide commit identity from reviewers, randomize presentation order, and keep host settings, model, prompts, and generation parameters constant. See blind-benchmark-protocol.md.

## Observation format

Use JSONL, one object per line. The schema is golden-observation.schema.json and the example is golden-reviews.example.jsonl. The example is synthetic and must not be reported as a real benchmark.

Required fields: case_id, reviewer_id, run_id, host, skill_commit, reviewed_at, six integer ratings, and critical_defects. Optional fields include host_version, model, notes, and evidence.

## Run the evaluator

    npm run evaluate:golden -- --input evals/my-reviews.jsonl --output reports/golden-review --format both

Use --format json or --format markdown for one output. Add --require-complete to fail when any indexed golden case has no review.

The evaluator validates case IDs, required metadata, commit SHAs, timestamps, score ranges, duplicate review keys, and critical-defect arrays. It aggregates coverage and scores. It does not call an LLM, infer ratings, inspect evidence files, or claim statistical significance.

## Interpreting results

- A failed critical gate is not acceptable even when the average is high.
- Compare like-for-like host, model, prompt, and generation settings.
- Report coverage beside every aggregate.
- Preserve reviewer-level ratings; do not publish only the mean.
- Investigate disagreement dimension by dimension.
- Missing cases are unknown, not zero.
- Do not pool different skill commits without labeling the comparison.
- Treat small samples as directional evidence, not proof.

## Recommended minimum study

For an initial release comparison, run all three golden cases, use two independent reviewers where practical, repeat each case at least twice, compare old and candidate commits under identical settings, and preserve raw outputs and notes.

## Limitations and ethics

Creative quality remains partly subjective. This rubric makes review more consistent but does not remove judgment. Do not fabricate reviews, label synthetic fixtures as real evidence, expose private user content, or include API keys and access tokens in review records.

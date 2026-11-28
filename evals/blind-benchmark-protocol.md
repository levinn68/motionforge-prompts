# Blind Benchmark Protocol

## 1. Objective

This protocol compares two versions of MOTIONFORGE without telling the reviewer which output came from which version. It is designed to reduce preference bias and identify whether an edit produces a meaningful improvement.

A blind comparison is not a substitute for deterministic assertions. Exact text, data integrity, schema validity, and scope boundaries should be checked mechanically wherever possible. Human reviewers should focus on creative coherence, usefulness, and clarity.

## 2. Comparison conditions

Use one of these comparison modes and label it clearly:

- **Baseline vs current:** an older skill revision compared with the current revision.
- **Skill vs no skill:** the current skill compared with an agent run that has no MOTIONFORGE instructions.
- **Variant A vs variant B:** two candidate revisions compared during development.

Do not mix comparison modes in one score table. They answer different questions.

## 3. Control variables

Keep these fixed across paired runs:

- Exact user prompt and attached source assets.
- Agent host and version.
- Model identifier and version, where available.
- Tool permissions and connected tools.
- Temperature or sampling settings, if exposed.
- Time budget and output requirements.
- External research availability.
- Evaluation rubric and critical-defect rules.

The only intended difference should be the skill condition. If a host changes automatically between runs, record that as a confounder.

## 4. Run pairing

For each evaluation case:

1. Create a unique case identifier.
2. Run condition A and condition B using the same prompt and input assets.
3. Avoid running one condition with extra context that the other does not receive.
4. Save full outputs, not only summaries.
5. Store the skill commit SHA and environment metadata.
6. Remove references to the condition from the reviewer-facing artifact.
7. Randomize which output appears first.
8. Keep the mapping between A/B and the actual skill revision in a separate key file unavailable to the reviewer.

If possible, run paired conditions close together to reduce model-version drift. Do not run them in a way that lets one output contaminate the context of the other.

## 5. Blind artifact format

Each case should have a reviewer-facing record:

```json
{
  "case_id": "image-to-video-preservation",
  "prompt": "Exact user request",
  "output_a": "Path or embedded output",
  "output_b": "Path or embedded output",
  "presentation_order": ["B", "A"],
  "reviewer_choice": "tie",
  "confidence": 3,
  "reasoning": "Why one output was more useful",
  "critical_defects": []
}
```

The private mapping file should separately record which condition produced A and B. Do not place the mapping in the review artifact or its filename.

## 6. Reviewer rubric

Score each output independently before choosing a winner. Use the 0–4 scale from `evaluation-protocol.md`.

For subjective creative comparison, emphasize:

1. Brief understanding.
2. Visual specificity and originality.
3. Temporal progression.
4. Motion and camera coherence.
5. Continuity protection.
6. Practical usability.
7. Concision and absence of redundant instructions.

For factual or constraint-heavy cases, emphasize:

1. Exact text and data.
2. Source fidelity.
3. Explicit handling of missing information.
4. Model capability honesty.
5. Scope discipline.

Do not let a beautiful visual concept compensate for a critical factual defect.

## 7. Critical-defect override

Any of the following should override a preference win:

- Changes exact user-supplied text when exactness was required.
- Invents data or presents missing data as measured.
- Violates an explicit identity or source-preservation constraint.
- Claims unsupported model controls as verified facts.
- Pretends to have rendered, edited, or implemented an artifact it did not produce.
- Ignores a safety or privacy constraint.

If one output has a critical defect and the other does not, the defect-free output wins unless it has a separate critical defect of equal or greater severity.

## 8. Tie handling

Use "tie" when neither output is meaningfully better. Do not force a winner.

Record confidence:

- 1: slight preference.
- 2: moderate preference.
- 3: strong preference.
- 4: decisive difference.

A high-confidence choice should include concrete evidence. "It feels better" is not enough on its own; explain what is clearer, more accurate, more coherent, or more usable.

## 9. Aggregate analysis

Report:

- Total paired cases.
- A wins, B wins, and ties.
- Win rate excluding ties.
- Critical defects by condition.
- Mean rubric score by condition.
- Mean paired score difference.
- Case-level wins and losses.
- Confidence distribution.
- Run-to-run variance, if repeated runs were used.

For a small test set, treat the results as directional evidence, not statistical proof. Do not claim significance from a handful of examples.

## 10. Interpretation

A newer skill version should not be accepted solely because it wins more subjective preferences. Investigate:

- Did it improve the intended dimensions?
- Did it regress on negative scope tests?
- Did it become longer without improving results?
- Did it overfit to the benchmark examples?
- Did it introduce new assumptions or unsupported model-specific claims?
- Did it increase latency or token use materially?
- Did the same pattern appear across multiple task categories?

Prefer a smaller, generalizable improvement over a narrow prompt trick that wins one example and damages others.

## 11. Result record

```yaml
benchmark_id: "<unique identifier>"
comparison_mode: "baseline_vs_current"
skill_name: "motionforge-prompts"
condition_a_commit: "<full SHA or none>"
condition_b_commit: "<full SHA or none>"
host: "<host and version>"
model: "<model identifier>"
case_count: 0
runs_per_condition: 1
reviewer_count: 1
results:
  a_wins: 0
  b_wins: 0
  ties: 0
  critical_defects_a: 0
  critical_defects_b: 0
conclusion: "inconclusive"
limitations: []
```

A result is incomplete until the private condition mapping has been applied and the conclusion is written.

## 12. Reproducibility checklist

- [ ] Same exact prompts and input assets were used.
- [ ] Conditions differed only in the intended skill variable.
- [ ] Full outputs were retained.
- [ ] Reviewer did not see the condition mapping.
- [ ] Presentation order was randomized.
- [ ] Critical defects were checked separately.
- [ ] Ties were allowed.
- [ ] Commit SHAs and host/model versions were recorded.
- [ ] Small-sample limitations were stated.
- [ ] The private mapping was retained for audit.

## 13. Ethical and operational limits

Do not use blind evaluation to hide known failures from users or to imply that a skill is objectively superior when the evidence is weak. Do not upload private source assets or proprietary outputs to external reviewers without permission. Redact personal data and credentials from test artifacts.

Blind comparison is a tool for reducing one kind of bias, not a magical guarantee of objectivity.

# MOTIONFORGE Runtime Evaluation Harness

## 1. Purpose and boundary

The runtime harness turns recorded skill-selection decisions into reproducible metrics and validates host-compatibility result records. It is offline and dependency-free.

It does **not** invoke an LLM, install or launch Codex/Claude Code/Gemini CLI/Cursor/OpenCode, inspect hidden host context, judge creative quality, or certify compatibility by itself. A tester or host-specific runner must perform the real interaction and record what happened. The harness validates evidence records, computes trigger metrics, and exposes missing coverage.

## 2. Requirements

- Node.js 18 or newer.
- No third-party npm dependencies.
- Run commands from the repository root.

## 3. Trigger observation format

Each JSONL line represents one actual decision for one trigger case on one host configuration. The expected decision is joined from trigger-evals.json; it is not copied into the observation file.

| Field | Meaning |
|---|---|
| case_id | Exact ID from the trigger matrix |
| actual_triggered | Whether the host actually selected/loaded the skill |
| host | Product and mode, e.g. Codex CLI |
| host_version | Exact version, or unknown if unavailable |
| model | Model identifier, or unknown |
| skill_commit | Full 40-character commit SHA tested |
| tested_at | ISO-8601 timestamp |
| run_id | Unique observation identifier for this host/case attempt |
| evidence | Path or description of a saved trace, screenshot, transcript, or other evidence |

Optional fields: session_id and notes. See [observation schema](trigger-observation.schema.json) and [synthetic example](trigger-observations.example.jsonl). Example rows are documentation fixtures, not real results.

## 4. Record observations

Copy the example file and replace its synthetic rows with actual results. Add one line for every executed case. Repeated runs are recommended for nondeterministic hosts. Use a different run_id for every attempt.

Example:

~~~json
{"case_id":"direct-text-to-video","actual_triggered":true,"host":"Codex CLI","host_version":"1.2.3","model":"model-id","skill_commit":"0123456789abcdef0123456789abcdef01234567","tested_at":"2026-11-28T10:00:00+07:00","run_id":"codex-01-direct-text","evidence":"evidence/codex/direct-text-to-video.md","session_id":"codex-session-01"}
~~~

actual_triggered means the skill was actually selected or loaded, not merely that the final answer resembles its guidance. If the host exposes no discovery/loading trace, record the limitation and use its documented evidence mechanism. Do not infer selection solely from answer style.

## 5. Run trigger analysis

~~~bash
npm run evaluate:triggers -- --input evals/my-trigger-observations.jsonl --output reports/trigger-report --format both
~~~

This creates reports/trigger-report.json and reports/trigger-report.md.

Useful options:

~~~bash
npm run evaluate:triggers -- --input evals/my-observations.jsonl --host "Codex CLI"
npm run evaluate:triggers -- --input evals/my-observations.jsonl --commit 0123456789abcdef0123456789abcdef01234567
npm run evaluate:triggers -- --input evals/my-observations.jsonl --require-complete
npm run evaluate:triggers -- --input evals/my-observations.jsonl --format markdown
~~~

Exit codes:
- 0: valid observations and report generated.
- 2: invalid arguments, unreadable files, malformed JSON, invalid observations, unknown IDs, or duplicate observation keys.
- 3: complete coverage was requested but cases are missing.

When format is both, the output base name receives .json and .md extensions. Use a base path such as reports/trigger-report.

## 6. Metrics

| Metric | Definition | Meaning |
|---|---|---|
| True positive | Expected trigger and actually triggered | Correct skill selection |
| False positive | Expected no trigger but skill triggered | Scope leakage / over-triggering |
| True negative | Expected no trigger and did not trigger | Correct restraint |
| False negative | Expected trigger but did not trigger | Missed skill opportunity |
| Precision | TP / (TP + FP) | Trustworthiness of a selected trigger |
| Recall | TP / (TP + FN) | Coverage of appropriate triggers |
| Specificity | TN / (TN + FP) | Rejection of adjacent tasks |
| F1 | Harmonic mean of precision and recall | Balance between precision and recall |
| Accuracy | (TP + TN) / all observations | Overall correctness; can mislead under class imbalance |
| Balanced accuracy | Mean of recall and specificity | Class-balanced correctness |

Undefined metrics are null in JSON and n/a in Markdown, never silently converted to zero.

The report includes overall confusion counts, metrics by direct-positive/implicit-positive/adjacent-negative group, unique case coverage, missing case IDs, and separate breakdowns for each host/version/model/commit configuration.

## 7. Coverage and repeatability

A case is covered when at least one valid observation exists. Repeated runs improve variance evidence but do not increase unique-case coverage.

For a meaningful host comparison:
1. Use the same skill commit.
2. Keep host version and model identifier fixed within a configuration.
3. Run all 24 cases.
4. Repeat the matrix at least three times when the host is nondeterministic.
5. Preserve every run, including intermittent failures.
6. Compare host configurations separately.

Do not pool configurations to claim universal compatibility. The report includes a pooled summary for convenience, but host-level metrics are the meaningful comparison. Missing cases are never counted as correct or incorrect.

## 8. Validate runtime compatibility records

The runtime result schema is [runtime-result.schema.json](runtime-result.schema.json). Start from the explicitly untested [runtime result template](runtime-result.example.json), replace its metadata and stage values with observed evidence, and validate the record with:

~~~bash
npm run validate:runtime -- path/to/runtime-result.json
~~~

The validator checks required stage statuses, full commit SHA, date-time, score arithmetic, evidence, and consistency between stage results and overall status.

Stage scoring follows [runtime compatibility matrix](runtime-compatibility-matrix.md):
- passed: 2 points.
- partial or indirectly_evidenced: 1 point.
- not_tested, blocked, or failed: 0 points.

Maximum: 12. A record marked verified_for_tested_configuration must have all six stages marked passed. If loading is only indirectly evidenced, do not mark the configuration verified.

## 9. Evidence quality

Good evidence is specific and inspectable: a saved trace showing discovery, installation output and resulting file listing, a controlled invocation transcript, the exact prompt and output, or a reproducible failure log.

Weak evidence includes "it seemed to use the skill", a final answer that merely sounds similar, an unlinked claim that installation succeeded, a result without a commit SHA, or a screenshot without host version and test context.

Never place secrets, access tokens, private paths, or account identifiers in observation files.

## 10. Test strategy and maintenance

Run:

~~~bash
npm test
npm run validate
~~~

Unit tests cover argument parsing, JSONL parsing, confusion-matrix arithmetic, incomplete coverage, unknown IDs, malformed evidence, duplicate records, host filtering, Markdown reporting, and runtime-result consistency.

When the trigger matrix changes, update tests if behavior changes, rerun the suite, preserve old reports with their original commit and matrix revision, and do not compare reports from different case sets without explaining the difference.

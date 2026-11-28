# Prompt Pattern System: Authoring, Selection, and Reuse

## 1. Purpose
A prompt pattern is a reusable structure for a recurring visual problem. It is more than a prompt sentence with blanks. A good pattern defines when to use it, what inputs it needs, what output it should produce, how to adapt it, what can go wrong, and how to review the result.

## 2. Pattern anatomy
Every production-grade pattern should include:
- ID: stable unique identifier.
- Name: short descriptive title.
- Intent: the communication or visual problem it solves.
- Use when: positive selection conditions.
- Avoid when: situations where another pattern is safer.
- Inputs: required and optional information.
- Invariants: properties that must remain stable.
- Sequence: temporal phases or shot structure.
- Prompt skeleton: copy-ready structure with explicit placeholders.
- Filled example: a realistic example using concrete values.
- Adaptation notes: variation for duration, aspect ratio, subject, and model.
- Failure modes: likely defects and their causes.
- Review checks: observable acceptance criteria.
- Fallback: deterministic approach when generative behavior is unreliable.

## 3. Pattern selection
Select patterns by communication intent: reveal, demonstration, explanation, transformation, comparison, identity, atmosphere, or loop.

Do not select a pattern because its name sounds fashionable. Choose it because its structure fits the brief.

## 4. Input completeness
Classify inputs as required, optional, protected, or unknown. If a required input is unknown, ask one concise question or state a reversible assumption. Never fabricate protected copy, data, logos, or product features.

## 5. Prompt skeleton rules
Use descriptive placeholders such as [SUBJECT], [START STATE], [MOTION PATH], [END STATE], and [EXACT COPY]. Avoid ambiguous placeholders such as [THING] or [COOL EFFECT].

A skeleton should be specific enough to guide behavior, flexible enough for different subjects, free of hidden model-specific parameters, explicit about temporal order, and clear about invariants and final state.

## 6. Filled examples
A filled example must demonstrate how placeholders are resolved. It should not merely repeat the skeleton with one noun changed. Include a short rationale explaining why the framing, motion, and transition serve the intended goal.

## 7. Pattern quality tiers
- Draft: intent and skeleton exist, but adaptation or failure guidance may be incomplete.
- Reviewed: inputs, invariants, example, failure modes, and checks are present.
- Golden: complete worked output, reviewer rationale, and critical assertions.

These labels describe editorial completeness, not actual model performance.

## 8. Pattern versioning
Keep the ID stable when intent remains the same. Increment its revision when prompt logic changes materially. Create a new ID when the communication problem or sequence structure differs.

Do not overwrite a pattern's history with a silent semantic change. Record major changes in the catalog changelog.

## 9. Quality scoring
Score each dimension from 0 to 2: intent clarity, input completeness, temporal logic, continuity protection, prompt portability, example quality, failure diagnosis, and reviewability. Maximum score: 16.

- 0–5: incomplete draft.
- 6–10: usable starting point with gaps.
- 11–13: reviewed pattern.
- 14–16: strong reusable pattern.

A high score does not prove a specific video model will execute it accurately. Model behavior must be evaluated separately.

## 10. Pattern review checklist
- Is the intended problem clear?
- Are use and avoid conditions specific?
- Are required and protected inputs separated?
- Is the temporal structure explicit?
- Are invariants stated?
- Is the prompt skeleton copy-ready?
- Does the filled example demonstrate real adaptation?
- Are failure modes actionable?
- Are review checks observable?
- Is the fallback appropriate?
- Is catalog metadata consistent?

## 11. Required and optional input policy

Required inputs define the core result. Optional inputs may be inferred only when the assumption is low-risk and reversible. Protected inputs are copied exactly from the user's source and must not be normalized, paraphrased, or replaced. Unknown inputs remain unknown until clarified or explicitly assumed.

When a pattern is missing a required input, ask only the question that most changes the visual plan. Do not interrupt the user to collect every optional preference. A good default is a concrete assumption that can be changed without rewriting the whole sequence.

## 12. Pattern output contract

A pattern entry should help an agent produce a complete deliverable. The result should normally contain:
- A concise creative direction explaining the chosen mechanism.
- A master prompt that can be copied without editing hidden placeholders.
- A shot or beat plan when temporal order is important.
- Negative constraints tied to likely failure modes.
- Suggested format and duration, clearly separated from verified model parameters.
- Model adaptation notes only when a target model is named and its behavior can be checked.
- A short feasibility note for exact typography, data, geometry, or timing.

The pattern should not force every task into an oversized report. Scale the deliverable to the brief while preserving all critical requirements.

## 13. Placeholder semantics

Use uppercase descriptive placeholders for values that must be supplied. A placeholder should describe one value or a tightly related group of values. Do not place multiple unrelated decisions inside one placeholder.

Good examples:
- [SUBJECT IDENTITY AND MATERIAL]
- [OPENING FRAME AND CONCEALMENT]
- [CAMERA TRAVEL DIRECTION]
- [EXACT ON-SCREEN COPY]
- [FINAL COMPOSITION]

Weak examples:
- [STYLE]
- [COOL MOTION]
- [DETAILS]
- [MAKE IT CINEMATIC]

If a value is protected, label it as exact or immutable in the pattern documentation. If a value is optional, provide a reasonable default in adaptation notes rather than leaving the final prompt full of unresolved brackets.

## 14. Pattern composition and chaining

Patterns may be combined when the sequence has distinct phases. For example, a product feature demonstration may use a silhouette reveal as its opening, then a macro feature proof, and finally a hero hold.

When chaining patterns:
1. Select one primary pattern that defines the overall communication goal.
2. Add secondary patterns only for a separate beat or production need.
3. Define the transition between pattern states.
4. Carry forward shared continuity invariants.
5. Remove duplicate instructions.
6. Check that two patterns do not demand incompatible camera, lighting, or timing behavior.

Do not concatenate two full prompt skeletons blindly. Merge their logic into one coherent temporal plan.

## 15. Pattern portability and model adaptation

The catalog is model-neutral by default. Avoid embedding provider-specific parameter names, prompt tokens, or duration claims in canonical entries. If a model-specific variant is needed, store it as a clearly labeled adaptation note with a verified model/version and a source reference.

Separate creative instructions from interface parameters. Aspect ratio, duration, seed, reference image, audio toggle, and resolution may be structured settings rather than prompt prose. Their availability must be checked against the target model and mode.

## 16. Editorial maintenance

Review patterns when:
- A repeated user request exposes a missing reusable structure.
- A failure mode appears across multiple independent examples.
- A pattern's required inputs are consistently unavailable.
- The prompt skeleton produces ambiguity or contradictory instructions.
- A new deterministic fallback is discovered.
- The pattern is split or merged with another entry.

Keep a short changelog for material revisions. Do not inflate the catalog with near-duplicate patterns that differ only in the subject noun. Prefer a flexible pattern with meaningful adaptation notes.

## 17. Pattern anti-patterns

Avoid:
- **Placeholder soup:** a skeleton containing dozens of unresolved fields.
- **Style-only pattern:** a list of adjectives without action or timing.
- **No end state:** a prompt that never defines how motion resolves.
- **Unbounded randomness:** a system with no limits on particle, shape, or camera variation.
- **Fake precision:** numerical controls presented as guaranteed when the model does not expose them.
- **Generic negative lists:** constraints unrelated to the actual failure risk.
- **Example laundering:** a filled example that merely repeats the skeleton with different nouns.
- **False validation:** describing an editorially complete pattern as tested or model-certified.

## 18. Catalog review record

For major pattern revisions, record:
- Pattern ID and revision.
- Change summary.
- Reason for change.
- Known trade-offs.
- Related patterns affected.
- Whether the catalog schema changed.
- Whether existing examples and tests were updated.

A catalog change is complete only when the pattern entry, schema validation, index documentation, and regression tests agree.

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

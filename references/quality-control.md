# Prompt Quality Control and Debugging

Use this checklist before delivering a prompt and when diagnosing a weak generation.

## 1. The eight-point review

Score each dimension from 0 to 2:
- **Subject clarity:** 0 unclear, 1 partly defined, 2 unmistakable.
- **Action clarity:** 0 no concrete action, 1 vague action, 2 observable action.
- **Temporal structure:** 0 no progression, 1 partial progression, 2 clear beginning/development/ending.
- **Composition:** 0 undefined, 1 partially described, 2 clear hierarchy and spatial layout.
- **Camera coherence:** 0 contradictory, 1 incomplete, 2 coherent and purposeful.
- **Visual direction:** 0 generic, 1 some useful choices, 2 concrete palette/light/material/style.
- **Continuity:** 0 ignored, 1 implied, 2 explicit where needed.
- **Constraints:** 0 absent or bloated, 1 partly relevant, 2 concise and targeted.

Maximum score: 16. The score is a review aid, not a claim of guaranteed generation quality. A prompt scoring below 11 should usually be revised before delivery.

## 2. Common symptoms and likely causes

| Symptom | Likely cause | Prompt correction |
|---|---|---|
| Subject changes shape | Identity details are weak or conflicting | Define silhouette, proportions, and invariant details |
| Random extra objects | Scene boundaries are vague | Specify object count and what remains absent |
| Motion feels static | Prompt describes appearance, not action | Add verbs, paths, timing, and visible consequences |
| Camera moves unpredictably | Too many movement instructions | Choose one primary move and define its stop |
| Text is distorted | Exact text is delegated to generative video | Use exact copy, stable hold, or add text in post |
| Lighting flickers | No lighting continuity | State which sources remain stable |
| Scene changes unexpectedly | One prompt contains unrelated beats | Split into shots or simplify the sequence |
| Particles obscure subject | Effects have no hierarchy or density limit | Reduce density and keep the hero silhouette clear |
| Ending feels unfinished | No final state | Define the last composition and hold |
| Style is generic | Style words are not grounded in visible traits | Add palette, materials, lighting, composition, and motion rhythm |

## 3. Debug in the right order

When a result is poor, do not rewrite every sentence at once. Diagnose the most important failure:
1. Subject and scene correctness.
2. Main action.
3. Temporal sequence.
4. Camera.
5. Visual direction.
6. Secondary details and effects.

Change one or two causes per iteration when possible. This makes it easier to identify which correction helped.

## 4. Remove conflicting instructions

Search for contradictions such as:
- "static camera" and "camera circles the subject."
- "one continuous shot" and "cut to a new location."
- "minimal clean frame" and "dense layers of particles everywhere."
- "exactly one object" and "objects multiply into a cluster."
- "keep the label readable" and "rotate the product rapidly."
- "no text" and a required title.

Resolve them by choosing one instruction or assigning them to separate time beats.

## 5. Exact text and brand protection

For exact titles, names, numbers, or product labels:
- Quote the exact string.
- Define capitalization.
- Define placement and orientation.
- Avoid unnecessary perspective distortion.
- Give the text a stable reading interval.
- If exact typography is mission-critical, recommend post-production compositing.

Do not promise perfect text rendering from a generative video model.

## 6. Final delivery gate

Before sending:
- Is the master prompt copy-ready?
- Does it include an observable action?
- Is the shot or beat progression understandable?
- Is the camera move coherent?
- Are subject and object continuity protected?
- Are negative constraints concise?
- Are model settings separated from prompt prose?
- Are unverified capabilities labeled as unknown?
- Does the output match the user's requested language and format?

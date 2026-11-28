# Prompt Library Entry Schema and Editorial Standard

This document defines how MOTIONFORGE's reusable prompt library is structured, reviewed, maintained, and extended. It is not only a metadata list. It is the editorial contract that prevents the library from becoming a pile of disconnected prompt fragments.

## Table of contents

1. Purpose of a structured prompt library
2. What qualifies as a reusable entry
3. Required entry structure
4. Field definitions
5. Prompt pattern design
6. Placeholder conventions
7. Filled examples
8. Adaptation notes
9. Failure-mode documentation
10. Cross-references and taxonomy
11. Model-specific metadata
12. Editorial quality gates
13. Duplication and variation policy
14. File organization
15. Review and maintenance workflow
16. Entry template
17. Example complete entry
18. Rejection criteria

## 1. Purpose of a structured prompt library

A prompt library should preserve reusable creative knowledge. It should not merely collect attractive sentences. A useful entry explains the problem it solves, the visual mechanism behind the result, the decisions that must be made, the variables that can be changed, and the failure modes that are likely to occur.

The library serves the agent that selects and adapts a pattern, the creator who wants to understand why the pattern works, and the maintainer who needs to extend the system without duplicating or contradicting existing knowledge.

Each entry should be self-contained enough to be useful when loaded independently, while also pointing to related entries for deeper treatment.

## 2. What qualifies as a reusable entry

An entry is reusable when its underlying visual logic can be applied to more than one subject or project. A one-off prompt for a specific bottle, school event, or logo may belong in examples rather than the general library.

A reusable pattern must have a recognizable creative problem, a visual or motion mechanism, replaceable inputs, stable invariants, a complete prompt structure, adaptation guidance, known failure modes and remedies, and at least one filled example when the pattern is not self-explanatory.

Do not add an entry merely because it uses a new adjective or color palette. A variation deserves a separate entry only when it changes the underlying visual behavior, production constraint, or use case.

## 3. Required entry structure

Every substantial entry should contain:
1. Title.
2. Category and intended use.
3. Problem statement.
4. Visual logic.
5. Required inputs.
6. Decision process.
7. Core prompt pattern.
8. Placeholder definitions.
9. Adaptation notes.
10. Continuity and constraint notes.
11. Common failure modes.
12. Filled example.
13. Quality checklist.
14. Related references.

This structure gives the agent enough context to reason rather than blindly copy a template.

## 4. Field definitions

**Title:** a short name that identifies the visual mechanism, not just the mood.

**Category:** one primary category such as 2D motion, 3D motion, cinematic, typography, product, infographic, transition, or abstract.

**Use cases:** production situations where the pattern is appropriate. State both suitable and unsuitable cases.

**Problem statement:** what the creator is trying to communicate or achieve.

**Visual logic:** why the pattern works. Explain the relationship between form, motion, timing, and viewer attention.

**Required inputs:** information that must be supplied, such as subject, target state, exact copy, source data, reference image, or destination.

**Decision process:** how the agent selects parameters and resolves ambiguity.

**Prompt pattern:** a complete copy-ready prompt with placeholders. It should describe a moving sequence rather than a still image.

**Placeholder definitions:** what each placeholder means, acceptable values, and whether it is required.

**Adaptation notes:** how to change the pattern for aspect ratio, duration, style, audience, or generator.

**Continuity constraints:** which visual properties must remain stable.

**Failure modes:** likely errors, causes, and specific corrections.

**Filled example:** one complete prompt using realistic values. It should demonstrate how placeholders are resolved.

**Quality checklist:** observable criteria for deciding whether the result is usable.

**Related references:** links to deeper guides and adjacent patterns.

## 5. Prompt pattern design

A prompt pattern should be complete enough that a new agent can use it without guessing the intended sequence. It should normally include subject and environment, composition and focal hierarchy, primary action, movement path and timing, camera behavior, lighting and material response, continuity rules, final state and hold, and exact-text or data requirements where relevant.

Do not overload the pattern with every possible option. Use a small number of meaningful placeholders. Too many optional fields create a form that is difficult to complete and encourage vague output.

## 6. Placeholder conventions

Use square-bracket placeholders with uppercase descriptive names, such as [SUBJECT], [DIRECTION], [FINAL_STATE], and [EXACT_COPY].

Every placeholder must be defined in the entry. State whether it is required or optional. Avoid placeholders that merely invite generic adjectives such as [COOL_STYLE]. Prefer observable inputs such as [PRIMARY_MATERIAL], [CAMERA_START_ANGLE], or [MOTION_PATH].

A placeholder should have a bounded role. DURATION should represent clip length, not a general request to invent a sequence. PALETTE should specify color roles or a defined palette, not unrelated colors.

When a placeholder is missing, the agent should choose a clearly labeled safe default or ask one targeted clarification if the choice materially changes the output.

## 7. Filled examples

A filled example demonstrates a realistic use case. It should not be a superficial replacement of bracketed words. Show the complete creative direction and final prompt.

Include the original short brief, important assumptions, chosen visual strategy, completed prompt, explanation of why the decisions fit, and known limitations or post-production requirements.

Examples should vary in subject and context. Do not use the same product reveal as the only example for every category.

## 8. Adaptation notes

Explain how the pattern changes for vertical versus horizontal composition, short versus longer duration, single-shot versus multi-shot delivery, reference image versus text-only generation, high-fidelity versus expressive interpretation, different levels of camera movement, and audio or silent delivery.

Keep creative intent separate from provider-specific syntax. If a generator has a documented limitation, cite the official source and record when it was checked. If capability is unknown, label it unknown.

## 9. Failure-mode documentation

A failure note should describe an observable symptom, a likely cause, and a targeted correction.

Weak: "Avoid bad motion."

Strong: "If the subject rotates while the camera is also orbiting, the logo may leave view and the geometry may drift. Keep the product stationary and move only the camera, or sequence the two rotations separately."

Avoid generic advice that cannot be acted on. Include a fallback when prompting alone is unlikely to solve the problem.

## 10. Cross-references and taxonomy

Use one canonical entry for each visual mechanism. Link to related entries instead of copying the same prompt into multiple files.

A useful taxonomy can include discipline, motion behavior, production risk, reference mode, and output context. Production risk tags may include identity-sensitive, text-sensitive, data-sensitive, geometry-sensitive, and timing-sensitive. Reference modes may include text-only, image-to-video, multi-reference, and first/last frame.

Do not create a large taxonomy that nobody uses. Add a tag only when it helps discovery, routing, or evaluation.

## 11. Model-specific metadata

Model notes are optional and must be evidence-based. When included, record provider and exact model identifier, task mode, official documentation source, date checked, verified parameters, known restrictions, prompt adaptation notes, and unknown or untested behavior.

Do not treat community anecdotes as official capability guarantees. Community evidence may be useful, but label its source and confidence.

## 12. Editorial quality gates

Score each candidate entry against these questions:
1. Is the problem recognizable?
2. Is the visual logic explained?
3. Are inputs explicit?
4. Is the motion observable?
5. Is the camera coherent?
6. Are continuity constraints meaningful?
7. Is the prompt complete?
8. Are placeholders defined?
9. Is there a filled example?
10. Are failure modes actionable?
11. Are related references correct?
12. Is the entry distinct from existing material?

Revise any entry that fails a critical item: no observable motion, undefined placeholder, contradictory camera, unverified model syntax, or missing final state.

## 13. Duplication and variation policy

Before adding a new entry, search the existing library for the same visual mechanism. If a similar entry exists, decide whether the new material belongs as a deeper section in the existing entry, a new filled example, a distinct variant with a different production constraint, or a separate entry because the underlying visual behavior is genuinely different.

Do not split one concept into many tiny files merely to increase file count. Conversely, do not force unrelated techniques into one giant file when they need different decision processes.

## 14. File organization

Use domain-oriented files when several patterns share a common discipline. Use separate files when a topic has enough unique decision logic to justify independent loading.

Keep the root skill focused on routing and workflow. Keep deep domain explanations in library and references. Keep user-fillable forms in templates, complete worked examples in examples, and measurable behavior tests in evals.

Use relative links. Avoid absolute local paths and dependencies on a specific agent runtime.

## 15. Review and maintenance workflow

For each proposed library change:
1. Search for existing related entries.
2. Identify the gap in current material.
3. Write the new explanation and example.
4. Check that all placeholders are defined.
5. Check all internal links.
6. Review for duplicated instructions.
7. Add or update an evaluation prompt if the new behavior is important.
8. Record the change in repository history.
9. Re-read the file after committing it.

For significant changes, compare the previous and updated prompt behavior against the same evaluation case. Do not claim performance improvement without a test.

## 16. Entry template

~~~markdown
# [Pattern Name]

## Category
[One primary category]

## Problem statement
[What the creator needs to achieve]

## Use cases
[Suitable cases and cases where this pattern is not appropriate]

## Visual logic
[Explain why the visual mechanism works]

## Required inputs
[List the source information needed]

## Decision process
[Explain how to choose the variables]

## Prompt pattern
[Complete prompt with defined placeholders]

## Placeholder definitions
[Meaning, required status, and valid values]

## Adaptation notes
[Aspect ratio, duration, reference mode, and model adaptation]

## Continuity and constraints
[What must remain stable]

## Common failure modes
[Symptom, cause, correction, fallback]

## Filled example
[Realistic completed example]

## Quality checklist
[Observable acceptance criteria]

## Related references
[Relative links]
~~~

## 17. Example complete entry: Controlled light sweep

### Category
Product motion and lighting.

### Problem statement
Reveal a product's surface material without changing its geometry or moving it.

### Use cases
Use for polished electronics, glass containers, metal tools, and premium packaging. Do not use it when the main goal is to demonstrate a mechanical action or show hidden sides of the object.

### Visual logic
A traveling reflection creates visible change across a stationary surface. The viewer notices the material response while the product's silhouette remains stable. The movement comes from the light, not from the product.

### Required inputs
Product reference, material type, sweep direction, background, and the surface detail to emphasize.

### Decision process
Choose one light source and one direction. Keep the camera fixed. Select a final light position that reveals the feature without creating an uncontrolled flare.

### Prompt pattern
"Use the supplied [PRODUCT] as the exact design reference. Keep its geometry, logo, controls, and position unchanged. The camera remains locked. A broad soft reflection travels from [SWEEP_DIRECTION] across the [MATERIAL] surface, revealing [FEATURE]. Maintain stable exposure and a consistent background. The reflection slows and settles near [FINAL_LIGHT_POSITION]. End with the full product visible and held."

### Placeholder definitions
- [PRODUCT]: exact product identity or reference.
- [SWEEP_DIRECTION]: left-to-right, top-to-bottom, or another single direction.
- [MATERIAL]: the actual surface material.
- [FEATURE]: the surface property to reveal.
- [FINAL_LIGHT_POSITION]: the location where the highlight ends.

### Common failure modes
- Product rotates: explicitly lock product position and camera.
- Reflection becomes a flare: reduce intensity and define a broad soft source.
- Material changes: state that material properties remain constant.
- Logo becomes distorted: composite the original logo as a deterministic layer.

### Filled example
"Use the supplied black anodized aluminum wireless speaker as the exact design reference. Preserve its cylindrical silhouette, perforated grille pattern, end caps, logo position, and dark graphite finish. Keep the camera locked in a front three-quarter view. A broad softbox reflection travels slowly from left to right across the curved metal surface, revealing the fine directional anodized texture. Maintain stable exposure, a matte charcoal background, and a grounded contact shadow. The reflection settles along the upper-right edge. End with the entire speaker visible and held."

## 18. Rejection criteria

Reject or rewrite an entry when it is only a list of style adjectives, has no observable action or visual logic, does not identify the viewer information, contains contradictory camera instructions, has undefined placeholders, depends on undocumented model syntax, copies protected material, duplicates an existing entry without a meaningful new use case, or lacks a stable ending and acceptance criteria.

The library should become more useful with every addition. Its value is measured by the quality of decisions it enables, not the number of Markdown files it contains.
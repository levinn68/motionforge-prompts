# Prompt Production Workflow: From Brief to Delivery

## 1. Purpose

This document defines a repeatable workflow for turning a loose idea into a complete prompt deliverable. It prevents two common problems: writing prose before the creative decision is clear, and polishing a prompt whose central idea is still unresolved.

The workflow is model-neutral. Model adaptation comes after the portable creative plan is sound.

## 2. Intake and classification

Classify the request:
- Text-to-video.
- Image-to-video.
- Reference-guided generation.
- Multi-shot sequence.
- Single-shot visual.
- Motion-graphics design.
- Typography or logo animation.
- Factual explainer or infographic.
- Prompt diagnosis or revision.

Record requested aspect ratio, duration, output platform, audience, exact text, reference assets, and any known target generator. Mark missing information as unknown rather than inventing it.

Do not turn every missing detail into a question. Ask only when the answer would materially change the creative direction, compliance, or output format. Otherwise state a reasonable reversible assumption.

## 3. Brief normalization

Convert the user request into a compact creative brief:
- Goal and audience.
- Subject and action.
- Core message.
- Visual world.
- Tone and energy.
- Duration and format.
- Required elements.
- Protected elements.
- Prohibited outcomes.
- Delivery format.

Separate user requirements from assistant interpretation. This makes it possible to revise the interpretation without accidentally changing the brief.

## 4. Identify the central creative decision

Choose:
- One narrative engine.
- One dominant visual metaphor or organizing principle.
- One primary motion behavior.
- One camera strategy.
- One material and lighting direction.

Secondary ideas must support the central decision. Remove ideas that merely add complexity.

## 5. Build the time structure

Create a beat sheet:
- Time range.
- Viewer information.
- Subject state.
- Main action.
- Camera behavior.
- Lighting/effect behavior.
- Text or narration.
- End state.

Use exact timing only as planning guidance unless the target system exposes deterministic timing. For strict edit timing, specify post-production or timeline assembly.

## 6. Design shots and transitions

For each shot, define:
- Purpose.
- Framing and angle.
- Subject placement.
- Screen direction.
- Camera movement.
- Subject movement.
- Start and end states.
- Transition mechanism.

If the sequence contains only one shot, still define the progression within that shot.

## 7. Define visual system

Establish:
- Color palette.
- Lighting roles and direction.
- Material response.
- Depth and spatial design.
- Texture density.
- Motion style.
- Graphic language.
- Typography hierarchy.

Use a small number of consistent design rules. The prompt should read as one visual system, not a shopping list of styles.

## 8. Continuity contract

Define invariants:
- Subject identity and proportions.
- Product geometry and label.
- Logo and exact wording.
- Object count and arrangement.
- Material and base color.
- Spatial relationships.
- Screen direction.
- Camera axis.
- Light direction where continuity matters.

Define permitted changes separately: movement, lighting intensity, camera distance, background reveal, or intentional transformation.

## 9. Feasibility and model uncertainty

Separate:
- Creative intent.
- Likely model behavior.
- Verified controls.
- Uncertain behavior.
- Deterministic finishing requirements.

Do not claim a model supports exact text, exact camera paths, fixed seed behavior, or physical simulation unless verified for the named version and interface. When exactness is mandatory, recommend deterministic tools for compositing, typography, editing, or 3D.

## 10. Prompt drafting

Draft in a stable order:
1. Core scene and subject.
2. Visual style and environment.
3. Temporal action and beat progression.
4. Camera and composition.
5. Lighting and materials.
6. Effects and atmosphere.
7. Continuity constraints.
8. Output format and negative constraints.

Use direct, visual language. Replace vague adjectives with observable behavior. Use positive descriptions of the desired result before a short, prioritized list of failure constraints.

## 11. Prompt compression

Remove:
- Repeated adjectives.
- Duplicate constraints.
- Conflicting instructions.
- Long lists of synonyms.
- Technical terms that do not change the desired output.
- Details that belong in a production note rather than the generation prompt.

Preserve:
- Subject identity.
- Main action.
- Temporal logic.
- Camera path.
- Visual hierarchy.
- Continuity requirements.
- Exact text and factual values.
- Output constraints.

A short prompt is not automatically better. The goal is maximum useful information per instruction, not minimum word count.

## 12. Model adaptation

Only after the master prompt is stable:
1. Identify target model and exact version if supplied.
2. Check current official documentation for supported controls.
3. Map generic instructions to available parameters.
4. Mark unsupported or uncertain instructions.
5. Adjust prompt length and syntax.
6. Preserve the creative intent when syntax changes.
7. Document any trade-off.

If no target model is named, deliver a model-neutral master prompt and offer a clearly labeled adaptation path only as a separate future action.

## 13. Delivery packaging

A professional response may include:
- Creative summary.
- Master prompt.
- Shot or beat breakdown.
- Negative constraints.
- Continuity notes.
- Model-specific adaptation, if requested and verified.
- Post-production notes for exact typography or finishing.
- Known limitations and assumptions.

Do not bury the copy-ready prompt beneath extensive explanation. Label it clearly and make it easy to copy.

## 14. Revision protocol

When the user requests a change:
1. Identify which requirement or creative decision is changing.
2. Preserve every unaffected constraint.
3. Update dependent shots, timing, camera, and continuity notes.
4. Remove stale conflicting language.
5. Recheck exact text and dimensions.
6. Return the complete revised deliverable when the user needs a usable prompt, not only a patch fragment.

## 15. Production handoff

When another person or tool will implement the prompt, make the handoff unambiguous:
- Assets and references.
- Scene/shot IDs.
- Timing expectations.
- Camera and motion direction.
- Typography source and exact copy.
- Sound/narration requirements.
- Render format.
- Finishing responsibilities.
- Known risks and unresolved decisions.

Distinguish creative directions from technical implementation instructions. A video-generation prompt is not a complete compositing or editing specification.

## 16. Quality gates

### Gate A: Intent
The goal and audience are understood.

### Gate B: Narrative
The sequence has one coherent central change.

### Gate C: Visual system
Camera, lighting, materials, color, and effects support the same concept.

### Gate D: Continuity
Important subject and spatial invariants are protected.

### Gate E: Feasibility
Unverified model behaviors are not presented as guarantees.

### Gate F: Delivery
The final output is complete, readable, copy-ready, and correctly labeled.

## 17. Common production failure patterns

| Failure | Why it happens | Repair |
|---|---|---|
| Over-interviewing | Every ambiguity becomes a question | Ask only for material decisions |
| Premature prompting | Prompt drafted before central concept | Normalize the brief and choose narrative engine first |
| Style collision | Many references with no hierarchy | Select one dominant visual system |
| Timing drift | Narrative beats have no temporal order | Use an explicit beat sheet |
| Identity drift | Constraints are vague or scattered | Build a continuity contract |
| False model certainty | Generic ideas described as supported parameters | Verify documentation and mark uncertainty |
| Prompt bloat | Duplicates and excessive adjectives | Compress around causal instructions |
| Incomplete handoff | Prompt omits assets or finishing requirements | Add production notes and quality gates |

## 18. Final delivery checklist

- Does the brief preserve the user's actual request?
- Is one central creative idea obvious?
- Does every beat advance the idea?
- Are framing, camera, and subject motion distinguishable?
- Do lighting and materials support the same visual world?
- Are effects motivated and controlled?
- Are continuity invariants explicit?
- Are unknown model behaviors labeled honestly?
- Is the prompt copy-ready?
- Are production and finishing responsibilities clear?

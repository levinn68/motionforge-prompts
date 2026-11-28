# Prompt Debugging Casebook: Symptoms, Causes, and Targeted Revisions

This casebook turns common AI video generation failures into a practical diagnostic workflow. It helps an agent improve a prompt based on evidence rather than rewriting everything after every disappointing result.

## Table of contents

1. How to use this casebook
2. Subject identity failures
3. Motion failures
4. Camera failures
5. Composition and continuity failures
6. Text and information failures
7. Lighting and material failures
8. Effects and particle failures
9. Style consistency failures
10. Model and workflow failures
11. Revision record template
12. Prioritize the failure by impact
13. Separate prompt defects from model limits
14. Controlled revision matrix
15. When to stop prompt iteration
16. Revision log template
17. Example: wrong screen direction
18. Example: effects obscure the hero subject
19. Example: wrong material response
20. Final debugging principles

## How to use this casebook

1. Describe the visible failure without interpretation.
2. Find the closest symptom category.
3. Identify the likely missing or conflicting instruction.
4. Choose the smallest targeted revision.
5. Keep unrelated prompt variables stable.
6. Compare the next output against the same criteria.
7. Record any remaining model limitation.

Do not assume every failure is caused by prompting. Some problems require a better reference, a different model, a shorter shot, or post-production.

## 1. Subject identity failures

**Product changes shape while rotating.** Likely causes include missing geometry invariants, long duration, or weak reference control. Revise: "Preserve the exact silhouette, proportions, component count, logo position, and surface details throughout. Change only the camera angle and lighting." If it persists, reduce movement to a small push or light sweep.

**Character face changes between frames.** Likely causes include too many actions, rapid camera movement, weak identity reference, or long duration. Revise: "Keep the same facial structure, hairstyle, clothing, and body proportions. Limit the action to one subtle blink and a small head turn. Keep the camera locked." If it persists, use stronger reference controls or shorter clips.

**Logo mutates into a different symbol.** Likely cause is vague transformation language. Revise: "Use the supplied logo as the exact final design. Animate only a light reveal and a subtle scale settle. Do not redraw, reinterpret, or morph the mark." If it persists, animate the logo with vector or compositing tools.

## 2. Motion failures

**Subject does not visibly move.** The prompt probably describes appearance and style but not an observable action. Replace "dynamic cinematic shot" with a specific action, direction, and endpoint. Example: "The mechanical arm rotates clockwise from its resting position until the gripper aligns with the marked slot, then stops."

**Movement feels weightless.** Add acceleration, contact, resistance, or settling behavior. Example: "The object begins with a brief pause, accelerates gradually, makes firm contact with the surface, then settles with a small controlled vibration."

**Motion is too frantic.** Reduce simultaneous actions, shorten secondary movement, and add a deliberate pause before the final state.

**Animation looks like a slideshow.** The prompt defines static states but no paths between them. Describe how elements travel between states: "The panels slide along a shared horizontal axis, overlap, and lock into a single grid."

## 3. Camera failures

**Camera spins unpredictably.** Avoid using orbit, rotate, pan, and push as synonyms. State one camera move and its endpoint: "The camera performs a slow quarter-orbit from front-left to front-right and stops."

**Camera and subject both rotate when only one should.** Distinguish the moving object: "Keep the product stationary. Move only the camera." Or: "Keep the camera locked. Rotate only the product."

**Subject leaves the frame.** Define the framing relationship: "Keep the subject centered in the frame throughout the lateral tracking movement."

## 4. Composition and continuity failures

**Background objects appear or disappear.** Identify key background anchors and state that their number, position, and shape remain stable.

**Screen direction reverses.** State travel direction and camera crossing behavior: "The vehicle continues traveling from left to right throughout the shot. The camera does not cross to the opposite side."

**Final frame is not composed.** Specify final subject position, camera angle, and stable hold.

## 5. Text and information failures

**Text is misspelled or changes between frames.** Generate the background and motion without text, then composite exact typography in a deterministic renderer.

**Chart values are wrong.** Do not delegate numeric data to video generation. Render axes, values, and labels from verified source data.

**Captions cover important content.** Define the content-safe region and add captions in post-production when exact accessibility placement matters.

## 6. Lighting and material failures

**Product reflections flicker.** Keep material properties fixed and specify one light source traveling in a single direction.

**Transparent object looks opaque.** Explain what is visible through it, how strongly the background is distorted, and how edge reflections appear.

**Everything glows.** Identify one emissive accent and keep all other surfaces non-emissive.

## 7. Effects and particle failures

**Particles appear from nowhere.** State where particles originate, their direction, and where they end.

**Particles hide the subject.** Limit density and protect the subject's silhouette zone.

**Smoke or liquid changes direction randomly.** State a consistent flow direction and remove conflicting wind or camera cues.

## 8. Style consistency failures

**Flat illustration becomes photorealistic.** Protect the original flat style, crisp outlines, solid fills, and limited palette. Do not introduce realistic materials or volumetric lighting.

**Material style changes halfway through.** Choose one material language and explicitly preserve it throughout the clip.

## 9. Model and workflow failures

**Model ignores a complex sequence.** Reduce the shot to one primary event or split the full sequence into multiple clips.

**Wrong aspect ratio or duration.** Set aspect ratio, duration, resolution, and frame rate in model controls when available. Prose may not override interface settings.

**Audio does not align with visual events.** Generate the visual sequence and align sound in post-production using the actual timeline.

## 10. Revision record template

**Task:** What was the intended visual result?

**Model and settings:** Which model, duration, aspect ratio, and relevant controls were used?

**Observed result:** What visibly happened?

**Failure category:** Prompt, model, reference, workflow, or evaluation.

**Likely cause:** What instruction or capability appears responsible?

**Single revision:** What one major change was made?

**Comparison:** Did the change improve the target dimension? Did it damage anything else?

**Next step:** Keep, revert, or test a different approach.

## 11. Final debugging principles

- Prefer a specific action over a mood adjective.
- Prefer one coherent camera move over a list of camera verbs.
- Protect identity-critical details explicitly.
- Define the final state, not only the opening.
- Use fewer effects when the subject is already complex.
- Separate exact text and data from generative imagery.
- Shorten a shot when too many events compete for time.
- Switch tools when the task requires deterministic fidelity.

The goal of debugging is not to create the longest prompt. It is to identify the missing decision and express it clearly.

## 12. Prioritize the failure by impact

Not all defects deserve equal attention. Rank them by whether they damage the user's core objective.

**Critical:** wrong subject, identity drift, incorrect logo, changed required text, wrong data, missing main action, or unsafe factual implication.

**Major:** camera path contradicts the brief, important feature is hidden, scene continuity breaks, or final frame is unusable.

**Moderate:** material response is inconsistent, secondary effects are distracting, or pacing feels slightly rushed.

**Minor:** small stylistic differences that do not change meaning or usability.

Fix critical failures before polishing minor visual details. A beautiful clip with the wrong product identity is still the wrong clip.

## 13. Separate prompt defects from model limits

Use evidence to classify the likely source:
- Prompt defect: instruction missing, contradictory, or ambiguous.
- Reference defect: low-resolution, incomplete, or conflicting input.
- Model limitation: unsupported or unstable behavior.
- Parameter defect: wrong duration, aspect ratio, or mode.
- Workflow defect: poor compositing, edit timing, or audio sync.
- Evaluation defect: success criteria were never defined.

If the prompt already states the correct instruction clearly and the model repeatedly ignores it, stop expanding the prompt. Change the generation strategy or use deterministic post-production.

## 14. Controlled revision matrix

When testing a revision, keep the same source reference, model, task mode, duration, aspect ratio, and other settings wherever possible. Change one major variable at a time.

| Test | Change | Keep fixed | Question answered |
|---|---|---|---|
| A | Lock camera | Action, reference, duration | Is camera motion causing drift? |
| B | Reduce action count | Camera, reference, duration | Is action complexity too high? |
| C | Shorten clip | Prompt structure, reference | Does drift accumulate over time? |
| D | Add reference angle | Prompt and settings | Is hidden geometry underdetermined? |
| E | Composite exact text | Background and timing | Is text rendering the only failure? |

Do not compare outputs from different models and settings as if they isolate one variable.

## 15. When to stop prompt iteration

Stop prompt iteration when:
- The same failure persists after targeted revisions.
- The model lacks the required control.
- The required accuracy is deterministic.
- Further prompt length adds no new decision.
- A different tool or production method is clearly more appropriate.

Record the limitation and recommend the smallest reliable alternative. This is more useful than promising that one more negative prompt will fix everything.

## 16. Revision log template

**Project and shot:** Identify the clip or shot being revised.

**Source and settings:** Record the reference, model, task mode, duration, aspect ratio, and any relevant controls.

**Intended behavior:** State what should happen.

**Observed defect:** Describe only what is visible or audible.

**Impact level:** Critical, major, moderate, or minor.

**Root-cause hypothesis:** Prompt, reference, model, parameter, workflow, or evaluation.

**Single change:** Record the main variable changed.

**Result:** Improved, unchanged, regressed, or inconclusive.

**Decision:** Keep, revert, test another variable, or change production method.

## 17. Example: wrong screen direction

**Observed result:** The subject travels left to right in the opening but appears to reverse direction after the camera move.

**Likely cause:** The prompt does not preserve the action axis or describes an orbit that crosses the subject's path.

**Targeted revision:** "Keep the camera on the same side of the action axis throughout the shot. The subject continues traveling from left to right. Do not cross behind the subject or reverse screen direction."

**Fallback:** Split the sequence at a deliberate cut and establish the new direction in the following shot.

## 18. Example: effects obscure the hero subject

**Observed result:** A particle field becomes so dense that the product is difficult to see.

**Likely cause:** No density limit or protected silhouette zone.

**Targeted revision:** "Keep particles sparse and outside the product's central silhouette. Allow only a few particles to cross the far background. Preserve a clear outline around the product throughout the reveal."

**Fallback:** Generate the particle field separately and composite it behind the product.

## 19. Example: wrong material response

**Observed result:** A matte black object becomes glossy and reflective halfway through the clip.

**Likely cause:** The prompt uses inconsistent material adjectives or changes lighting without defining a stable surface.

**Targeted revision:** "Keep the surface matte black with broad low-intensity highlights and no mirror-like reflections. The light source may move, but the material roughness and base color remain constant."

**Fallback:** Use a deterministic material render or composite the original product asset.

## 20. Final debugging principles

- Fix the highest-impact defect first.
- Describe observable symptoms rather than emotional judgments.
- Change one major variable at a time.
- Preserve comparable settings between tests.
- Do not confuse model limitations with prompt defects.
- Stop when further wording does not improve control.
- Use deterministic tools for exact data, typography, logos, and geometry.
- Record the result so future revisions do not repeat failed experiments.

# Prompt Debugging Casebook: Symptoms, Causes, and Targeted Revisions

This casebook turns common AI video generation failures into a practical diagnostic workflow. It helps an agent improve a prompt based on evidence rather than rewriting everything after every disappointing result.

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
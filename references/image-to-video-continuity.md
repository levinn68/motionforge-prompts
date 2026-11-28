# Image-to-Video and Reference Continuity Handbook

This handbook explains how to turn a still image or set of visual references into a coherent moving shot while protecting the identity and composition of the source. It applies to product images, portraits, illustrations, environments, logos, and designed frames. The central challenge is deciding what should move, what should remain fixed, and what the model is allowed to invent.

## Table of contents

1. The image-to-video problem
2. Inspect the reference before prompting
3. Classify visual elements by motion permission
4. Protect subject identity
5. Protect composition and camera
6. Choose motion that fits the image
7. Camera motion versus subject motion
8. Multi-reference consistency
9. First-frame and last-frame planning
10. Common artifacts and their causes
11. Prompt templates
12. Production workflow
13. QA checklist

## 1. The image-to-video problem

A still image contains one visible state. Video generation must infer what happens before, during, and after that state. If the prompt does not define the intended change, the model may invent new actions, alter the subject, move the camera unpredictably, or redesign the scene.

The task is not simply to say "animate this image". Decide which parts are alive, which parts are static, and what the camera should do. A portrait may need only subtle breathing and a small head turn. A product image may need a light sweep and a slow camera push while the product remains completely still. A landscape may need cloud movement, water motion, and a very gentle camera drift.

The best motion is often smaller than the model's default interpretation. When preserving a reference matters, start with one primary motion and a stable camera.

## 2. Inspect the reference before prompting

Identify the primary subject and silhouette, face or logo details, main object positions, camera angle, lighting direction, shadow placement, background structure, depth layers, existing motion cues, and safe areas for new movement. Do not infer hidden details that are not visible. If the reference is cropped, do not invent missing geometry unless the user asks for reconstruction.

## 3. Classify visual elements by motion permission

Assign each element to one of three groups.

**Locked elements** must remain unchanged. Examples include logos, product geometry, exact text, facial identity, background architecture, and fixed layout.

**Allowed-motion elements** may move in a controlled way. Examples include hair, fabric, leaves, water, smoke, light, reflections, or a character's hand.

**Camera-only changes** allow the viewpoint to change while the subject remains stable. Examples include a subtle push-in, a small lateral truck, or a restrained orbit.

This classification is more useful than a long generic negative prompt. It tells the model exactly where motion is permitted.

## 4. Protect subject identity

For people, preserve facial structure, hairstyle, clothing, body proportions, and distinctive features. Avoid unnecessary transformations or multiple actions in a short clip. If the task is a portrait animation, a subtle blink, breathing motion, or small gaze shift may be more appropriate than a full-body movement.

For products, preserve silhouette, proportions, buttons, ports, logos, component count, and material. Keep the object stationary if the goal is to animate the environment or camera around it.

For illustrations and characters, preserve line weight, palette, facial features, and shape language. Do not let a flat illustration drift into photorealism unless that is the intended transformation.

Exact identity preservation cannot be guaranteed by every video model. If exact fidelity is essential, use a model with strong reference controls or animate the original asset with deterministic tools.

## 5. Protect composition and camera

A reference image already establishes a composition. Decide whether to preserve it or intentionally change it. If preserving composition, state that the camera remains locked and that subject movement is minimal. If using a camera move, specify direction and scale. A small push-in is different from a full orbit. A slight parallax shift is different from changing the entire viewpoint.

Do not request a camera move that reveals unseen sides of an object unless the reference or model can support those details. A single still image cannot provide reliable information about hidden geometry.

Keep horizon, perspective, and background anchors stable. If the camera moves, explain which objects remain in frame and how the movement ends.

## 6. Choose motion that fits the image

- Portrait: blink, breathing, subtle gaze shift, slight head movement.
- Product: light sweep, controlled reflection, camera push, minimal rotation if geometry is known.
- Landscape: clouds, foliage, water, distant atmosphere, slow camera drift.
- Illustration: limited limb motion, blinking, shape transitions, layered parallax.
- Logo: light reveal, line trace, controlled component assembly without redesign.
- Architecture: subtle environmental movement, light changes, slow camera approach.

Do not animate every visible object. Too many independent motions increase the chance of identity drift and temporal inconsistency.

## 7. Camera motion versus subject motion

State which thing moves. If the subject remains fixed while the camera moves, explicitly say so. If the camera is locked while the subject moves, state that. If both move, describe their relationship. For reference-sensitive clips, a locked camera is the safest baseline. Introduce camera movement only when it improves the shot.

## 8. Multi-reference consistency

When multiple reference images are supplied, identify what each one contributes. One may define subject identity, another the environment, and another the target style. State precedence when references conflict. For example: "Use reference A for product geometry, reference B for lighting, and reference C for background mood. Do not transfer the logo or product shape from B or C."

If references show different versions, ask which version is authoritative rather than merging them.

## 9. First-frame and last-frame planning

A first frame defines the starting composition. A last frame defines the intended endpoint. When both are supplied, plan a path between them rather than asking the model to jump abruptly. Describe what changes and what remains invariant. The subject should not teleport, duplicate, or change identity.

When only a first frame exists, specify the final composition in words. A final hold helps the model resolve motion instead of ending during an unfinished action.

## 10. Common artifacts and their causes

| Artifact | Likely cause | Mitigation |
|---|---|---|
| Face changes | Too much movement or weak identity anchors | Reduce motion and strengthen identity invariants |
| Product redesign | Prompt allows broad object transformation | Lock geometry and allow only camera/light changes |
| Background warps | Camera move is too large for one reference | Use a locked camera or subtle parallax |
| Extra limbs or objects | Action is too complex or ambiguous | Reduce the number of moving elements |
| Text mutates | Generative rendering of exact typography | Composite exact text after generation |
| Object floats | No physical contact or shadow continuity | Preserve contact points and grounded shadows |
| Motion looks artificial | Motion is unrelated to source cues | Choose motion that fits the material and environment |
| End frame drifts | No target state or hold | Specify a stable final composition |

## 11. Prompt templates

### Minimal portrait animation

"Animate the supplied portrait while preserving the person's exact facial identity, facial proportions, hairstyle, clothing, and original framing. Keep the camera locked. Add only subtle natural breathing, one gentle blink, and a very small gaze adjustment toward [direction]. Preserve the background, lighting direction, and color balance. Do not change the person's expression dramatically, add gestures, alter clothing, or introduce new objects. End in a calm stable pose."

### Product image with light movement

"Use the supplied product image as the exact design reference. Preserve the product's silhouette, proportions, logo, buttons, ports, colors, and material. Keep the product completely stationary. A soft rectangular studio reflection travels slowly across the surface from [direction], revealing the existing finish. The camera remains locked, the background stays unchanged, and the contact shadow remains stable. End with the original product fully readable."

### Landscape atmosphere

"Animate the supplied landscape while preserving the original terrain, horizon, buildings, and composition. Keep the camera locked. Move only the cloud layer slowly from [direction], add gentle motion to [trees/water/grass], and maintain consistent light and shadow. Do not add new buildings, people, roads, or objects. Keep the motion subtle and natural, ending on the same recognizable composition."

### Illustration parallax

"Use the supplied illustration as the exact visual source. Preserve its line weight, color palette, character design, and graphic proportions. Separate only the visible foreground, subject, and background into restrained depth layers. Add a very small lateral parallax movement while the main character remains in its original pose. Do not invent hidden geometry or convert the illustration into photorealism. End with the original composition restored."

### First-frame to last-frame transition

"Use the supplied first frame as the exact opening state and the supplied last frame as the target ending state. Preserve the identity and design of [subject] throughout. Animate a continuous [specific transition] that moves from the opening composition toward the final composition. Maintain consistent scale, direction, and lighting. Do not duplicate the subject or introduce unrelated objects. Resolve into the exact visual arrangement of the final reference and hold."

## 12. Production workflow

1. Inspect the reference and identify invariants.
2. Classify locked, allowed-motion, and camera-only elements.
3. Choose one primary motion.
4. Decide whether the camera is locked or moving.
5. Define the final state.
6. Select a model that supports the required reference controls.
7. Generate a short test before committing to a long sequence.
8. Compare identity, composition, and continuity against the source.
9. Reduce motion if the source drifts.
10. Composite exact logos, text, and product details if needed.

## 13. QA checklist

- Does the output still depict the same subject?
- Are identity-critical details preserved?
- Did only the permitted elements move?
- Is the camera behavior consistent with the brief?
- Did the background remain stable?
- Is the final frame coherent?
- Are there invented objects or details?
- Would deterministic animation or compositing be safer for exact fidelity?

When preservation matters more than spectacle, prefer the smallest motion that communicates the intended change.

## 14. Motion budgets by subject class

A motion budget is the amount of change the reference can safely tolerate before identity or composition begins to drift. It is not a universal numeric limit. It is a planning tool for choosing a conservative first test.

**Portraits:** prioritize facial identity and framing. Begin with breathing, blinking, or a slight gaze change. Avoid combining head turns, speaking, hand gestures, camera orbit, and background motion in one short clip.

**Products:** prioritize silhouette, logo, geometry, and material. Use light movement or a small camera move before rotating the object. Avoid revealing hidden sides without additional references.

**Architecture:** preserve verticals, window count, roofline, and perspective. Animate light, weather, or subtle environmental movement before attempting a large camera move.

**Illustrations:** preserve line weight, color blocks, and character design. Use limited parallax or small pose changes. Avoid mixing flat graphic layers with photorealistic depth unless transformation is intended.

**Logos and typography:** treat the exact source asset as locked. Animate a mask, opacity, light, or deterministic vector paths rather than regenerating the mark.

## 15. Occlusion and depth-layer safety

A still image may not contain enough information to reconstruct hidden surfaces. When foreground elements move, the model may need to invent what was behind them. This can cause warped backgrounds or duplicated objects.

Identify areas where the source contains overlapping objects. If an element moves away, decide whether the newly exposed region should be reconstructed, remain hidden, or be filled with a known background asset. Do not assume the model can recover accurate unseen content.

For parallax, use only depth relationships that are visible or supported by layered assets. A strong parallax move from one flat image can expose missing information. Keep movement subtle unless depth maps or separated layers are available.

## 16. Motion amplitude and duration planning

Describe motion amplitude relative to the subject. A tiny leaf movement is different from a full body turn. A subtle push-in is different from a camera orbit that reveals an entirely new side of an object.

Start with one primary motion and a short test. Increase amplitude only if the reference remains stable. If identity drift appears, reduce amplitude, simplify the action, shorten the clip, or move the camera less.

Do not assume longer generation duration improves continuity. Long clips may introduce accumulated drift. Split a complex action into shorter segments with defined start and end states when the workflow supports it.

## 17. Reference conflict resolution

When references disagree, do not average their features. Establish a priority order:
1. User-designated authoritative reference.
2. Most recent approved reference when the user identifies it as current.
3. Reference assigned to a specific role, such as lighting or background.
4. Other references as secondary inspiration only.

If two references show different product revisions or different facial appearances, ask which one is authoritative. Do not silently merge them.

## 18. Before-and-after comparison protocol

Evaluate generated output against the source in separate dimensions:
- Identity: face, product shape, logo, clothing, or character design.
- Composition: framing, subject scale, background anchors.
- Motion: only intended elements move.
- Lighting: direction and exposure remain coherent.
- Geometry: no warping, duplication, or invented components.
- Ending: final state remains recognizable.

A single overall impression can hide an important failure. A clip may look attractive while changing the product logo. Report the specific dimension that failed.

## 19. Escalation ladder when fidelity fails

Use the least disruptive correction first:
1. Remove secondary actions.
2. Reduce motion amplitude.
3. Lock the camera.
4. Shorten the clip.
5. Use stronger or additional references.
6. Separate the subject from the background.
7. Composite exact elements after generation.
8. Switch to deterministic animation or real footage.

Do not keep adding negative constraints if the underlying task exceeds the model's reference capability.

## 20. Extended QA checklist

- Is the authoritative reference identified?
- Are locked elements listed?
- Are allowed-motion elements limited and observable?
- Is camera movement separate from subject movement?
- Are hidden surfaces handled honestly?
- Is parallax supported by actual depth information?
- Is motion amplitude appropriate for the subject?
- Is clip duration realistic for the action?
- Are conflicting references resolved?
- Has the output been compared against the source by dimension?
- Is a deterministic fallback available for exact details?

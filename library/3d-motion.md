# 3D Motion Design: Production Handbook and Prompt Library

This document is a practical handbook for directing three-dimensional motion graphics through generative video systems. It covers spatial design, object behavior, camera choreography, materials, lighting, temporal structure, continuity, failure diagnosis, and complete prompt patterns. It is deliberately more than a list of reusable sentences: an agent should use it to reason about why a 3D shot works and how to specify one clearly.

## Table of contents

1. What makes a 3D motion brief executable
2. Establish the spatial premise
3. Geometry, silhouette, and object identity
4. Material behavior and surface language
5. Lighting as a temporal system
6. Camera choreography
7. Motion physics and timing
8. Composition and depth management
9. Particles, fields, and procedural systems
10. 3D typography
11. Product and industrial visualization
12. Abstract and scientific motion
13. Shot construction workflow
14. Prompt construction framework
15. Common failures and corrective language
16. Production-ready prompt patterns
17. Quality review rubric

## 1. What makes a 3D motion brief executable

A useful 3D prompt describes a scene that could be blocked in a 3D application. It tells the generator what exists, where it exists, what changes over time, what the camera sees, and what must remain invariant. The word "3D" alone communicates almost nothing. "Futuristic", "premium", "epic", and "cinematic" are mood labels, not scene instructions.

Translate each abstract intention into visible evidence. If the brief says "premium", decide whether that means restrained movement, carefully controlled reflections, precise edge highlights, deliberate spacing, expensive-looking material response, or a minimal environment. If it says "powerful", decide whether the object is large in frame, whether the camera is low, whether the motion has weight, or whether the lighting creates a strong silhouette. Do not stack adjectives where a physical decision is required.

A production-ready description usually contains:
- A primary subject and its invariant identifying features.
- A spatial arrangement, including foreground, middle ground, and background when relevant.
- A defined material and surface response.
- A lighting arrangement with a reason for each source.
- One dominant camera move or an explicitly static camera.
- One primary subject action with a start, development, and end.
- A final composition that can be held and read.
- Constraints that prevent likely visual errors.

The prompt should not prescribe every tiny movement. Over-specification creates competing instructions and can make a model produce visual noise. Specify the decisions that affect recognition, composition, causality, and timing. Allow small incidental details to remain natural.

## 2. Establish the spatial premise

Before choosing a camera move, establish the coordinate logic of the scene in ordinary language. The agent does not need to expose mathematical coordinates unless the user asks for a technical 3D specification, but it should understand the arrangement.

Describe the subject's location relative to the frame and environment: centered, offset to the left, suspended above a plane, resting on a pedestal, emerging from a wall, or surrounded by a ring. Distinguish between an object moving through space and a camera moving around a stationary object. These can look similar in a still frame but produce different parallax and reflections.

For scenes with multiple objects, define relationships rather than listing objects independently. Say that three metal rings orbit a central sphere at different inclinations, or that a translucent panel sits behind the product and remains parallel to the camera plane. This creates a coherent system rather than a pile of unrelated props.

Use depth layers intentionally:
- Foreground elements can frame the subject but should not hide critical features.
- The subject occupies the clearest contrast and focus region.
- Background elements establish scale, atmosphere, or context.
- Secondary elements should not compete with the subject unless the brief is explicitly about a system.

When the camera moves, preserve a readable spatial map. Avoid instructions that imply the camera crosses through solid geometry, changes direction without a transition, or reveals impossible object relationships.

## 3. Geometry, silhouette, and object identity

Silhouette is the fastest way to recognize a 3D subject. Preserve the outer contour, major proportions, distinctive openings, component count, and orientation of any supplied reference object. If the task is a product reveal, the model should not redesign the product while animating it.

Describe geometry at the level that matters. A watch might require a round case, two-piece strap, crown on the right, and a specific dial layout. A generic abstract sculpture may only require a continuous twisted ribbon with a consistent cross-section. Avoid inventing micro-details that the reference does not contain.

For transformations, define the topology of the change:
- Does the object unfold from existing joints?
- Do separate components detach and reassemble?
- Does a surface extrude from a curve?
- Does a solid dissolve into particles and reform?
- Does a rigid object deform elastically?

These are different visual events. "Transforms beautifully" does not identify which event should occur. For a recognizable brand object, prefer mechanical assembly or controlled reveal over free-form morphing unless morphing is explicitly desired.

Use invariant language for reference fidelity: keep the exact silhouette, component count, proportions, logo placement, color blocking, and distinctive surface details. State what may change, such as camera angle, lighting, or background, separately from what must not change.

## 4. Material behavior and surface language

A material is not just a color. It is the way light interacts with a surface. Use concrete descriptors:
- Brushed metal: directional micro-grooves and elongated highlights.
- Polished chrome: sharp environment reflections and high contrast.
- Anodized aluminum: colored metallic response with controlled specular highlights.
- Frosted glass: softened transmission and blurred background detail.
- Clear glass: visible refraction, reflections, and edge highlights.
- Ceramic: smooth, relatively broad highlights and a clean surface.
- Rubber: low sheen and subtle diffuse response.
- Liquid: coherent surface tension, reflections, refraction, and believable flow.
- Fabric: folds, weave, and soft shadow transitions.

Avoid contradictory combinations such as matte mirror chrome or opaque transparent glass. If a surface needs to look translucent, explain what can be seen through it and how strongly it distorts the background. If it must remain readable, do not cover it with excessive bloom or reflections.

Material continuity matters across a shot. A metal object should not become plastic when it rotates. A glass panel should not suddenly lose its thickness or edge highlights. State that material properties remain consistent throughout the movement.

## 5. Lighting as a temporal system

Lighting determines form readability. A 3D prompt should describe the role of sources rather than merely naming a mood. A large soft key reveals the main surface; a narrow rim separates the silhouette; a fill controls shadow density; a practical light can motivate a reflection or illuminate the environment.

Lighting may change over time, but changes should have a clear cause and direction. For example, a narrow strip light travels across a stationary metal object from left to right, revealing the brushed surface. This is more precise than saying "dramatic lights flash around the product".

Use restrained volumetrics. Haze, dust, and god rays can reveal depth, but they can also reduce contrast and hide geometry. The more complex the subject, the more carefully atmospheric effects should be limited.

Do not ask for every surface to glow. Emissive accents should have a clear hierarchy. If the object itself is not supposed to emit light, distinguish reflected highlights from internal illumination.

## 6. Camera choreography

A camera instruction should identify the starting view, movement path, speed character, and final view. Common moves include:
- Push-in: camera travels toward the subject, increasing its frame size.
- Pull-back: camera retreats to reveal context.
- Truck: camera translates sideways while maintaining a chosen subject relationship.
- Orbit: camera travels around the subject, changing viewing angle.
- Crane: camera rises or falls while changing perspective.
- Tilt or pan: camera rotates in place.
- Dolly-zoom: camera distance and focal length change in coordinated opposition; use sparingly.
- Locked-off: camera remains still so subject motion carries the shot.

Choose one dominant move. A prompt that simultaneously asks for a fast orbit, a push-in, a crane rise, and a handheld shake has no stable camera grammar. If a compound move is essential, sequence it: begin with a slow push, transition into a short orbit, then settle into a locked hero frame.

Distinguish camera motion from object motion. If the product must rotate while the camera remains fixed, say so. If the product stays still while the camera orbits, say so. This prevents accidental double motion and unstable reflections.

Lens language should be used to support perspective, not as decoration. A wide lens exaggerates spatial relationships; a longer lens compresses depth. If the generator does not expose lens controls, describe the visible effect instead of relying on exact focal length values.

## 7. Motion physics and timing

Every major movement should have a recognizable cause and weight. Rigid objects accelerate and decelerate differently from soft bodies, liquids, cloth, or particles. A heavy metal component should not float like a feather unless the scene intentionally uses zero gravity.

Use timing as a sequence of beats:
1. Initial state: the subject is visible and stable.
2. Initiation: the motion begins from a clear cause or cue.
3. Development: the action progresses with consistent direction.
4. Accent: a key moment receives emphasis.
5. Resolution: motion slows, locks, or reaches a final configuration.
6. Hold: the final state remains readable.

Do not fill every second with movement. A brief pause before a reveal can create more impact than continuous motion. A final hold is especially important for logos, product details, titles, and infographic states.

Use easing words carefully. "Ease in" means the motion begins gently and accelerates; "ease out" means it decelerates into the endpoint. "Overshoot" means it passes the target and returns. Only request overshoot when it suits the material and brand. Mechanical assembly usually benefits from precise settling rather than a bouncy elastic finish.

## 8. Composition and depth management

A 3D scene can become visually confusing when every layer competes for attention. Define a focal hierarchy: primary subject first, secondary geometry second, atmosphere last. Keep the most important silhouette clear against the background.

Use negative space as a design element. Leave a clean region for a title, caption, or logo when needed. Do not allow particles, flares, or secondary objects to cross the intended text area.

For vertical 9:16 compositions, keep the primary action within the central safe region and avoid relying on wide horizontal movement. For 16:9, use the wider frame to create layered depth and controlled lateral motion. For square output, favor compact radial or centered compositions.

When a shot contains a small object in a large environment, provide scale cues such as repeated architecture, known-size props, shadows, or atmospheric perspective. Without scale cues, a huge object may look miniature or vice versa.

## 9. Particles, fields, and procedural systems

Particles should have a source, behavior, and destination. Specify whether they emit from a surface, follow a force field, orbit an object, drift through a volume, or converge into a shape. A particle effect with no spatial rule tends to look like random glitter.

For procedural growth, define the rule that generates new elements. Examples include radial expansion, branching from existing nodes, spiral growth, tessellation, repeated extrusion, or cellular packing. Keep unit size and spacing consistent unless the visual system deliberately changes scale.

Use density gradients to guide the eye. A sparse region around the focal subject and denser activity near the edges can preserve readability. Avoid uniform particle density across the whole frame unless the goal is an even field.

For simulations, distinguish deterministic design from natural variation. A clean data visualization should use repeatable, orderly motion. A fluid or smoke effect may need organic variation but should still preserve the intended composition.

## 10. 3D typography

Treat text as both geometry and information. Preserve exact spelling, capitalization, line breaks, and reading order. Decide whether the type is extruded, beveled, embossed, floating, cut into a surface, or formed from particles.

Depth must not destroy legibility. Keep the primary reading interval front-facing or nearly front-facing. If text rotates through space, provide a readable final orientation and hold. Avoid excessive perspective distortion on essential copy.

Specify type character in visual terms when a font cannot be guaranteed: geometric sans-serif, high-contrast serif, condensed grotesk, monospaced technical lettering, or rounded display lettering. Do not name a proprietary font unless the user supplied it or the tool can access it.

## 11. Product and industrial visualization

Product motion should reveal a feature, not merely rotate an object for its own sake. Decide which feature the viewer should notice: profile, finish, connector, control, hinge, texture, packaging, or assembly method.

For exploded views, define the component order, separation direction, spacing, and reassembly path. Keep every component aligned to its original assembly axis. Do not allow parts to multiply, change shape, or swap positions.

For industrial machinery, communicate scale, load, and mechanical relationships. Moving parts should follow plausible axes and constraints. If the scene is educational, avoid cinematic camera movement that hides the mechanism being explained.

## 12. Abstract and scientific motion

Abstract motion still needs rules. Select a governing system such as symmetry, repetition, branching, orbit, wave propagation, topology change, or field interaction. Use a limited palette and a clear visual rhythm so the viewer can understand the system.

Scientific visuals require a stricter distinction between metaphor and factual representation. If a visualization is conceptual, label it as an artistic representation where appropriate. Do not invent measured data, physical units, or causal claims. When accuracy matters, the agent should request or use verified source data and should not rely on a generative model to invent labels.

## 13. Shot construction workflow

Use this sequence when turning a brief into a prompt:
1. Extract the subject and the viewer's intended takeaway.
2. Identify the subject's invariant features.
3. Choose the environment and spatial arrangement.
4. Choose one dominant action.
5. Choose one dominant camera move or a static camera.
6. Specify material and lighting behavior.
7. Build the temporal beats.
8. Define the final composition and hold.
9. Add only the constraints needed to protect fidelity.
10. Review for contradictory movement, camera, and material instructions.

If the user provides a reference image, inspect it for shape, color, layout, and details that must survive. Do not claim exact pixel-level preservation from a generative video model. When exact product or logo fidelity is essential, recommend compositing or code-based post-production.

## 14. Prompt construction framework

Use the following order as a reliable default:

**Subject and invariants:** what is visible, and what must not change.

**Environment and spatial layout:** where the subject is and what surrounds it.

**Action:** what physically happens and in what order.

**Camera:** where the camera starts, how it moves, and where it ends.

**Material and lighting:** how surfaces respond to light and how the scene is illuminated.

**Timing and rhythm:** when the action starts, accents, settles, and holds.

**Composition:** where the subject sits and what remains readable.

**Constraints:** the few most important failure-prevention instructions.

The final prompt should read like a coherent direction, not a bag of disconnected tags.

## 15. Common failures and corrective language

| Failure | Likely cause | Better direction |
|---|---|---|
| Object changes shape during orbit | Identity invariants were not stated | Preserve exact silhouette, proportions, and component layout throughout |
| Product looks weightless | No acceleration or contact cues | Use deliberate acceleration, controlled deceleration, and believable settling |
| Reflections flicker | Lighting and material continuity are vague | Keep the material response and light rig consistent through the move |
| Camera feels chaotic | Too many simultaneous moves | Choose one dominant camera path and one endpoint |
| Particles obscure the subject | Density and exclusion zones are undefined | Keep the particle field sparse around the silhouette |
| Text becomes unreadable | Excessive rotation or perspective | Hold the title front-facing during the reading interval |
| Object appears miniature | Missing scale cues | Add environment scale references and grounded shadows |
| Transformation feels random | No topology or assembly logic | Define the origin, path, and destination of every major component |

## 16. Production-ready prompt patterns

### A. Precision product hero reveal

"Create a premium 3D product reveal featuring the supplied [product]. Preserve its exact silhouette, proportions, component count, logo placement, and defining surface details. Place it centered on a dark matte pedestal with generous negative space. Begin in near darkness with a narrow rim light tracing the outer contour. A broad soft key light travels slowly from camera-left to camera-right, revealing the [specific material] finish without changing its color. Keep the product stationary while the camera makes one restrained push-in. Add only a faint atmospheric layer in the background; do not place particles across the product. Finish on a clean three-quarter hero angle, with all key features visible, and hold the final frame."

### B. Mechanical exploded assembly

"Show the [machine/device] in a clean studio environment, viewed from a stable three-quarter angle. Preserve the exact component design and relative assembly order. The outer casing separates first along its natural assembly axis, followed by [component list] moving outward in a measured sequence. Each part remains rigid, correctly oriented, and evenly spaced. Pause with the complete exploded arrangement visible so the viewer can understand the structure. Then return every component along its original path and lock it into the assembled position with precise mechanical timing. Keep the camera fixed and use neutral lighting with readable edge highlights."

### C. Procedural geometric growth

"Begin with one small [geometric seed] suspended in a dark, uncluttered environment. Identical [units] branch from the seed according to a consistent [radial/spiral/branching] rule. Each new unit attaches to an existing node, preserving uniform scale and clean spacing. The structure grows from a compact center into a balanced three-dimensional network, accelerates through the middle phase, then slows as the final connections complete. A slow camera orbit reveals depth without crossing the structure. Use a restrained [material] finish and soft directional lighting. End with the complete geometry centered and motionless."

### D. Dimensional title reveal

"Display the exact title '[TEXT]' as dimensional [type character] lettering. Preserve every character, spelling, capitalization, and line break. Begin with the title hidden behind a dark foreground plane. The camera makes a subtle forward move as the letters rise from the plane in a synchronized but slightly staggered sequence. Use [material] with restrained bevels and soft edge highlights. Keep the final title facing the camera with minimal perspective distortion. No extra words, symbols, or decorative glyphs may appear. Hold the completed title long enough to read."

### E. Abstract liquid-metal sculpture

"Create a single continuous ribbon of reflective liquid metal suspended in a minimal black studio. The ribbon folds through a controlled helical path, maintaining a consistent thickness and smooth surface continuity. Its movement is slow and weighty, with no sudden shape changes or disconnected fragments. A soft rectangular key light creates long reflections along the surface while a narrow rim separates the silhouette. The camera performs a measured lateral orbit and settles into a balanced composition. End with the ribbon in a stable sculptural pose and hold."

## 17. Quality review rubric

Score each dimension from 0 to 2:
- Subject identity is explicit and protected.
- Spatial arrangement can be visualized.
- Geometry and material are compatible.
- Lighting has a clear role.
- Camera path is coherent.
- Subject motion has physical or intentional logic.
- Temporal beats are defined.
- Final composition is readable.
- Constraints address likely failure modes without overwhelming the prompt.

A score is a diagnostic aid, not a prediction of model performance. If the prompt is weak, revise the lowest-scoring decision first. Do not simply add more adjectives.
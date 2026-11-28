# Product Motion Design: Feature-Led Cinematography and Prompt Handbook

This handbook is for motion design and AI video prompts built around physical products: consumer electronics, industrial equipment, packaging, cosmetics, vehicles, tools, furniture, and premium objects. The objective is to present a product clearly, preserve its identity, and use motion to reveal a meaningful feature. It is not a generic "rotate the product with dramatic lighting" recipe.

## Table of contents

1. Product storytelling and feature hierarchy
2. Reference inspection and identity lock
3. Choose the product's visual role
4. Product staging and environment
5. Camera strategy
6. Rotation and reveal choreography
7. Macro detail and material truth
8. Exploded views and mechanical explanation
9. Product-in-use sequences
10. Packaging and unboxing motion
11. Lighting and reflections
12. Timing and final hero frame
13. Generative model limitations
14. Prompt architecture
15. Failure diagnosis
16. Production prompt patterns
17. Quality review

## 1. Product storytelling and feature hierarchy

A product film should answer a simple question: what should the viewer notice or understand about this product? It may be the overall silhouette, a material finish, a mechanical feature, a user benefit, a design detail, or the relationship between components.

Choose one primary feature per shot. A short clip cannot communicate every specification equally well. If the product has several important features, create a sequence of shots with a deliberate progression: establish the whole object, reveal a key detail, show the feature in use, and finish on the hero composition.

Do not confuse movement with storytelling. A product that spins continuously may look active but communicate very little. A restrained light sweep across a textured surface can reveal more than a full rotation.

## 2. Reference inspection and identity lock

When a reference image is provided, record the product's invariant properties:
- Overall silhouette and proportions.
- Number and location of components.
- Buttons, ports, seams, hinges, fasteners, and controls.
- Logo position, size, and orientation.
- Color blocking and surface finish.
- Packaging shape and printed details.
- Distinctive geometry and negative spaces.

Separate presentation variables from product design. Camera angle, lighting, background, and staging may change. The product's actual geometry and branding should not change unless the user explicitly requests a redesign.

If the reference does not show the back or interior of the product, do not invent those details as if they were verified. Use a front or three-quarter view that stays within the known geometry, or request additional references.

## 3. Choose the product's visual role

A product may be shown as:
- A hero object in a controlled studio.
- A functional object in a real environment.
- A technical subject in an exploded view.
- A tactile material study.
- A lifestyle object associated with a user.
- A packaging or unboxing subject.
- A component within a larger system.

The role determines camera, lighting, and motion. A studio hero shot prioritizes silhouette and finish. A functional demonstration prioritizes the action and the user's interaction. An exploded view prioritizes spatial clarity and component relationships.

## 4. Product staging and environment

Use an environment that supports the product's purpose. A clean studio isolates shape and material. A workshop communicates engineering and use. A kitchen, desk, vehicle, or outdoor environment can communicate context. Avoid adding props that imply unsupported features or distract from the subject.

Ground the product with a believable contact shadow or mounting relationship. If it floats, make that an intentional design decision. Pedestals, platforms, and reflective floors should not obscure the product's important lower geometry.

For a premium minimal look, use generous negative space and a limited palette. For industrial products, use scale cues and realistic surroundings without cluttering the mechanism.

## 5. Camera strategy

Choose a camera move that reveals a feature:
- Locked hero frame: strongest for exact identity and brand clarity.
- Slow push-in: increases emphasis on a specific feature.
- Short orbit: reveals a side profile or depth.
- Macro push: reveals surface texture or small controls.
- Tracking shot: follows a product in motion or use.
- Top-down move: useful for layout, packaging, or assembly.
- Pull-back: reveals context, accessories, or system relationships.

Avoid compound camera movement unless it is sequenced. A slow push followed by a short orbit is understandable. A simultaneous orbit, zoom, tilt, and handheld shake is not.

State whether the product or the camera moves. If the product rotates, define the angle and stopping point. If the camera moves around a stationary product, say that explicitly.

## 6. Rotation and reveal choreography

Rotation should expose a feature, not exist without a purpose. Choose a start angle, direction, approximate range, and final angle. For example, rotate from front three-quarter to side profile to reveal the connector panel, then stop.

Keep rotation speed controlled. Heavy products should feel weighty. Small lightweight objects may move more quickly. If the product is supposed to remain stationary, use a moving light source or camera instead.

For exact brand identity, avoid a full 360-degree rotation from a single reference if the unseen sides are unknown. The model may invent geometry. Use additional views or keep the camera movement within the known visual information.

## 7. Macro detail and material truth

A macro shot should reveal one specific feature: brushed metal grain, a machined edge, a textured grip, a glass lens, a seam, a control surface, or a connector. Keep the camera movement small and the focus plane intentional.

Describe material behavior rather than using only a color label. Polished metal reflects the environment; brushed metal has directional highlights; frosted glass softens the background; matte polymer produces broad, low-sheen highlights; rubber has a subdued surface response.

Do not allow the material to change during the shot. A black anodized surface should not become glossy plastic as the camera moves. Keep lighting and reflection behavior coherent.

## 8. Exploded views and mechanical explanation

An exploded view should explain how components fit together. Define the component list, assembly order, separation axis, spacing, and return path. Each part should remain rigid and recognizable.

Separate components along plausible assembly directions. Keep screws, panels, and internal parts aligned with their original mounting points. Do not let components rotate randomly or swap positions.

If the internal structure is not visible in the references, distinguish a conceptual illustration from a factual representation. Do not invent engineering details and present them as accurate.

## 9. Product-in-use sequences

A product-in-use shot should show a clear interaction. Identify the user action, the product response, and the visible result. A button press should cause a specific response; a tool should contact the correct surface; a hinge should rotate around its axis.

Keep hands and product interactions simple. Complex hand-object contact is a common failure area for generative video. If the interaction must be exact, use real footage, a controlled animation, or a short isolated shot.

Do not show unsupported performance claims. A visual demonstration should not imply that the product performs a function that has not been established.

## 10. Packaging and unboxing motion

Packaging shots need continuity across box, lid, insert, and product. Define which component opens first and where it moves. Keep printed labels and logos exact by compositing them when necessary.

An unboxing sequence should have clear beats: closed package, opening action, reveal of the interior, product exposure, final arrangement. Avoid changing the package design between beats.

## 11. Lighting and reflections

Product lighting should reveal shape and finish. A large soft source can create broad gradients; a strip light can reveal long edges; a rim light can separate the silhouette; a controlled reflection can reveal polish.

Keep reflections purposeful. Random bright streaks can make the product appear damaged or wet. Avoid excessive bloom that erases fine details. If the product is glossy, ensure the environment reflections are stable enough to support its form.

## 12. Timing and final hero frame

A useful product shot often follows this rhythm:
1. Establish the product and its initial angle.
2. Begin the camera or product movement.
3. Reveal the selected feature.
4. Slow and settle into the final angle.
5. Hold the hero frame.

The final frame should show the product at a useful scale with its most important feature visible. Leave enough negative space for a logo or title if the edit requires it.

## 13. Generative model limitations

Generative models can create attractive product imagery but may alter geometry, text, logos, controls, or unseen surfaces. The risk increases with long duration, large camera movement, complex hand interaction, and broad object transformations.

Use generative video for atmosphere, light, camera feel, and illustrative motion when exact fidelity is not critical. Use deterministic compositing or code-based animation for exact product assets, labels, typography, and repeated brand consistency.

## 14. Prompt architecture

A strong product prompt includes:
1. Product identity and reference source.
2. Invariant design features.
3. Product's role in the shot.
4. Environment and staging.
5. Primary feature to reveal.
6. Camera or product movement.
7. Lighting and material response.
8. Timing and final hero frame.
9. Constraints against redesign or unsupported detail.

Keep the prompt focused on one feature and one primary movement. For multi-feature work, create separate shots.

## 15. Failure diagnosis

| Failure | Cause | Correction |
|---|---|---|
| Product redesigns itself | Geometry invariants are weak | Lock silhouette, controls, logos, and proportions |
| Rotation reveals invented details | Unseen geometry is underdetermined | Use additional reference angles or avoid full orbit |
| Product appears to float | Contact and shadow are missing | Define a surface, support, and stable shadow |
| Reflections flicker | Lighting behavior is inconsistent | Use a stable light rig or one controlled light sweep |
| Feature is never visible | No reveal objective | Name the feature and final camera angle |
| Hands distort | Interaction is too complex | Simplify action or use real footage/compositing |
| Packaging changes | Component order is vague | Define the opening sequence and fixed printed design |
| Product looks cheap | Material and lighting are generic | Describe surface response and controlled highlights |

## 16. Production prompt patterns

### Studio hero reveal

"Present the supplied [PRODUCT] as the exact design reference. Preserve its silhouette, proportions, component count, logo placement, controls, and material color. Place it on a minimal [SURFACE] against a [BACKGROUND]. Begin in a stable three-quarter hero view. A soft key light reveals the primary surface while a narrow rim separates the outline. The camera makes one slow push-in toward [FEATURE] and stops. Keep the product stationary. End with the feature clearly visible and hold."

### Feature-led orbit

"Keep the supplied [PRODUCT] design unchanged. The product remains centered while the camera performs a controlled short orbit from [START ANGLE] to [END ANGLE], revealing [FEATURE]. Preserve the same scale and material response throughout. Do not rotate the product independently. Use a clean studio background and restrained reflections. Stop at the angle where [FEATURE] is most readable and hold."

### Macro material study

"Frame an extreme close-up of [PRODUCT DETAIL]. Preserve its exact geometry and finish. A narrow studio reflection travels slowly across the [MATERIAL], revealing [TEXTURE/EDGE/DETAIL]. The camera makes a very small forward move and keeps the feature sharp. Avoid changing the product color, adding water or dust, or inventing surface markings. End with the highlight resting on the detail."

### Exploded assembly

"Show the supplied [PRODUCT] from a stable three-quarter view. Preserve the exact visible components and their assembly relationships. Separate [COMPONENTS] in sequence along [AXIS], keeping each part rigid and aligned with its original mounting point. Pause with the exploded arrangement clearly readable. Return the components along their original paths and lock them into place. Do not invent internal parts that are not shown in the reference."

### Product in use

"Show [USER/OPERATOR] using the supplied [PRODUCT] for the specific action [ACTION]. Preserve the product's design, controls, and proportions. The hand makes one clear interaction at [CONTROL/CONTACT POINT], the product responds with [VISIBLE RESPONSE], and the user completes the action. Keep the camera stable and frame the interaction clearly. Do not add unsupported functions or change the product."

## 17. Quality review

- Is the product recognizable and faithful?
- Is the feature to be revealed explicit?
- Does the camera movement serve that feature?
- Are materials and reflections believable?
- Are unseen details handled honestly?
- Is the interaction simple and physically coherent?
- Does the final frame show the product clearly?
- Should exact assets be composited in post?

A strong product prompt is feature-led, identity-safe, and restrained. It makes every movement earn its place.
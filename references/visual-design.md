# Visual Direction: Composition, Lighting, Materials, and Style Production Handbook

This handbook turns broad aesthetic language into deliberate art-direction decisions. It is intended for AI video prompts, motion graphics, product visualization, cinematic sequences, title design, and visual explainers. It covers composition, hierarchy, color, lighting, materials, depth, style systems, visual continuity, and the translation of mood into observable properties.

## Table of contents

1. Art direction as a decision system
2. Start with the communication goal
3. Composition and focal hierarchy
4. Spatial layers and depth
5. Shape language
6. Color systems and palette roles
7. Contrast and tonal control
8. Lighting as form and storytelling
9. Lighting continuity across time
10. Material behavior
11. Surface detail and texture
12. Style selection and style boundaries
13. Mood translated into visual variables
14. Negative space and visual density
15. Typography and graphic integration
16. Consistency across shots
17. Common art-direction failures
18. Prompt construction
19. Production prompt patterns
20. Quality assurance

## 1. Art direction as a decision system

Art direction is not a list of adjectives. It is the set of visual decisions that make a scene coherent: what dominates, what supports it, how objects relate, how light reveals form, which materials are visible, and what the audience should feel.

A prompt that says "premium, cinematic, futuristic, beautiful, realistic, elegant" provides mood words but not a design system. Translate each desired quality into visible evidence. Premium may mean restrained palette, controlled reflections, precise spacing, and deliberate timing. Futuristic may mean a specific geometry language, interface behavior, material contrast, and lighting system. Elegant may mean low visual density, clear hierarchy, and controlled motion.

## 2. Start with the communication goal

Before choosing colors or effects, determine what the audience should notice and remember. A product film may prioritize silhouette and material. A title sequence may prioritize typography. An explainer may prioritize sequence and data. A cinematic scene may prioritize character intention and environment.

Write one sentence describing the visual message. Then choose no more than a few dominant visual ideas that support it. Secondary detail should not compete with the message.

## 3. Composition and focal hierarchy

A composition establishes what the viewer notices first, second, and third.

Define the primary focal subject, supporting elements, negative space, alignment, balance, foreground/middle/background, symmetry or intentional asymmetry, safe margins, and subject scale.

Use hierarchy deliberately. If every element is described as dominant, nothing is dominant. A central product can be the hero while particles, reflections, and typography remain secondary. A diagram can use one highlighted path while all other components remain neutral.

### Common composition systems

**Centered symmetry:** useful for product heroes, logos, and formal title cards. It creates stability but can feel static if no motion or contrast is introduced.

**Editorial asymmetry:** places the subject away from center and uses negative space for text or supporting information. It creates a clear reading direction.

**Radial composition:** distributes elements around a central anchor. It works for systems, orbital motion, and energy metaphors.

**Grid composition:** organizes repeated elements into rows, columns, or modules. It is useful for UI, data, typography, and precise motion graphics.

**Diagonal composition:** creates directional energy. It should have a clear visual path and should not make text or important objects unstable.

**Layered depth composition:** separates foreground, subject, and background. It is useful for cinematic scenes and parallax animation.

## 4. Spatial layers and depth

Use depth intentionally. Define which elements are in front, which occupy the subject plane, and which remain behind. Depth can be communicated through occlusion, scale, atmospheric perspective, focus, parallax, shadows, and reflections.

Do not add haze, particles, bloom, lens flares, and reflections to every scene. These effects should serve the subject and hierarchy. Too many depth cues can make a clean graphic sequence feel muddy.

For 2D or 2.5D compositions, describe the layer order and the amount of parallax. For full 3D scenes, define camera position, focal plane, and spatial relationships. Do not imply realistic depth if the intended style is flat vector design.

## 5. Shape language

Shape language creates a visual personality:
- Circles and rounded forms often feel approachable, continuous, or soft.
- Squares and rectangles often feel stable, modular, or engineered.
- Triangles and sharp diagonals often feel directional, tense, or energetic.
- Organic contours often feel natural, fluid, or irregular.
- Thin lines often communicate precision, connection, or delicacy.
- Thick blocks communicate weight, impact, and structure.

These are design associations, not universal laws. Context and execution matter. Choose one dominant shape family and use secondary shapes to support it. Do not mix unrelated geometry without a visual reason.

## 6. Color systems and palette roles

Describe a palette by role rather than by listing many colors:
- Background/base.
- Primary subject.
- Secondary surface.
- Accent.
- Highlight.
- Shadow.
- Warning or state color when relevant.

A concise palette might use a near-black graphite environment, cool silver highlights, and one restrained cyan accent used only on the moving energy line.

Use color to create hierarchy, separate layers, or communicate categories. Do not rely on color alone when the viewer must distinguish information; use shape, position, labels, or line style as additional cues.

### Palette relationships

**Monochromatic:** one hue with value and saturation variation. Useful for minimal identity systems.

**Analogous:** neighboring hues. Useful for calm, cohesive environments.

**Complementary:** opposing hues. Useful for contrast and focal emphasis.

**Split complementary:** one base hue with two neighboring opposites. Useful when a single complementary accent feels too harsh.

**Neutral with accent:** restrained neutrals plus one signal color. Useful for product and technology design.

Avoid arbitrary long color lists unless the brief requires a multicolor system.

## 7. Contrast and tonal control

Contrast can come from value, hue, saturation, texture, scale, shape, or motion. A focal subject should separate from its background through at least one clear contrast mechanism.

High contrast can create drama and graphic clarity, but it can also crush shadow detail. Low contrast can create atmosphere, but it may reduce readability. For exact text and diagrams, preserve sufficient contrast at the actual viewing size.

Specify whether highlights should retain detail, whether shadows remain readable, and whether the background should be uniform or textured. Do not ask for both deep crushed blacks and visible shadow texture without explaining the desired balance.

## 8. Lighting as form and storytelling

Lighting terms should explain source, direction, quality, and effect.

**Key light:** primary form-defining source.

**Fill:** controls shadow density and contrast.

**Rim/backlight:** separates silhouette from background.

**Practical light:** visible light source within the scene.

**Volumetric beam:** visible light traveling through haze or particles.

**Softbox reflection:** broad controlled reflection on glossy surfaces.

**Hard light:** crisp shadows and sharp highlights.

**Soft light:** gradual transitions and broad reflections.

**Bounce light:** reflected illumination from nearby surfaces.

**Grazing light:** low-angle light that reveals texture and surface irregularity.

For video, state whether lighting remains stable or changes. A moving light sweep is different from a moving camera. A flickering practical light is different from a stable studio key.

## 9. Lighting continuity across time

A scene should have a coherent lighting logic. Define which sources are fixed, which may move, and how intensity changes. If the camera moves around a reflective object, the environment reflections should change in a way that supports the movement.

Avoid contradictory lighting instructions such as a single fixed key light and multiple unrelated highlight directions. If the lighting intentionally changes, sequence the change and explain its source.

For multi-shot sequences, maintain a consistent key direction or define the reason for the change. Match exposure and color temperature across shots unless a deliberate mood shift is intended.

## 10. Material behavior

Translate material labels into visible behavior:
- Glass: transmission, refraction, edge highlights, internal reflections.
- Metal: specular highlights, environment reflections, brushed or polished finish.
- Ceramic: smooth diffuse surface, restrained gloss, solid silhouette.
- Fabric: folds, weave, softness, and gravity response.
- Liquid: surface tension, viscosity, splashes, ripples, and reflections.
- Stone/concrete: roughness, grain, chipped edges, and broad diffuse response.
- Plastic: molded surface, controlled gloss, and subtle imperfections.
- Rubber: low sheen, flexible deformation, and tactile grip.
- Wood: grain direction, pores, and anisotropic texture.
- Paper: fiber, fold behavior, edge thickness, and matte response.
- Holographic/iridescent: angle-dependent color shifts and luminous edges.

Do not mix physically incompatible descriptions unless the result is intentionally surreal. If a material changes during the sequence, state whether this is a transformation or an unwanted continuity error.

## 11. Surface detail and texture

Texture should be visible at the chosen camera distance. Fine grain is not useful in a wide shot unless the lighting and resolution reveal it. A macro shot can show machining marks, weave, pores, scratches, or tiny surface imperfections.

Avoid over-describing texture when the object is small in frame. Excessive detail can create visual noise and encourage unstable surface patterns across frames.

## 12. Style selection and style boundaries

Choose one primary style. Examples include minimal editorial motion design, premium product cinematography, brutalist graphic animation, retro-futurist interface graphics, scientific visualization, isometric infographic, surreal liquid simulation, hand-crafted stop-motion, cel-shaded 3D, photorealistic macro cinematography, and abstract procedural geometry.

A style label is a shortcut, not a complete direction. Add defining traits that matter. "Stop-motion" may imply stepped movement, tactile materials, visible object handling, and controlled imperfections. "Isometric infographic" may imply orthographic projection, fixed grid angles, flat shading, and consistent scale.

Do not combine styles that fight each other unless the hybrid is intentional. If mixing styles, state which style governs subject, background, lighting, and typography.

## 13. Mood translated into visual variables

Translate mood into choices:
- Calm: slower tempo, lower density, soft transitions, stable framing.
- Tense: tighter framing, directional contrast, constrained movement, sharper accents.
- Playful: elastic timing, rounded forms, brighter color relationships.
- Monumental: large scale, low angle, slower camera movement, strong silhouettes.
- Technical: grid alignment, precise geometry, restrained palette, consistent motion.
- Intimate: close framing, gentle focus, subtle movement, warm or controlled lighting.
- Futuristic: coherent geometry, material contrast, interface logic, precise light behavior.

These are starting points. Adapt them to the actual subject and audience.

## 14. Negative space and visual density

Negative space is active composition. It provides room for the eye, supports hierarchy, and allows typography or logos to breathe. Do not fill every empty area with particles, lines, glows, or decorative objects.

Density should increase only when the sequence has a reason to build complexity. If the scene becomes cluttered, remove secondary elements before reducing the size of the main subject.

## 15. Typography and graphic integration

When text is important, provide exact copy, capitalization, line breaks, hierarchy, alignment, type character, and a stable reading interval. Generative video models may distort exact text. For strict brand or title accuracy, generate the visual sequence without critical text and add typography in a deterministic editor or code-based pipeline.

Do not let decorative graphic elements cross important text. Define safe areas for captions, subtitles, logos, and platform overlays.

## 16. Consistency across shots

For multi-shot sequences, preserve palette roles, material behavior, lighting direction, shape language, typography, and subject scale. A visual style guide can be written as a short continuity block and reused across prompts.

Do not repeat every descriptive sentence in every shot if it creates prompt bloat. Preserve the invariant decisions and only vary what the shot needs to change.

## 17. Common art-direction failures

| Failure | Cause | Correction |
|---|---|---|
| Everything looks equally important | No focal hierarchy | Select one primary subject and reduce secondary contrast |
| Scene looks generic | Style adjectives lack visual evidence | Define geometry, palette, light, material, and motion |
| Product looks plastic | Material behavior is vague | Describe reflections, roughness, and edge highlights |
| Frame feels cluttered | Too many secondary effects | Remove effects that do not support the message |
| Color changes between shots | Palette roles are not defined | Reuse a stable palette and continuity block |
| Text is unreadable | Contrast or motion is excessive | Stabilize type and increase separation |
| Lighting feels impossible | Sources and directions conflict | Define one coherent lighting rig |
| Depth feels flat | No layer separation or occlusion | Add deliberate foreground and background planes |

## 18. Prompt construction

A visual direction prompt should define the message, primary subject, composition, shape language, palette roles, contrast, lighting sources, material behavior, depth and atmosphere, style boundaries, motion rhythm, typography rules, and final composition.

Use observable decisions. Replace "beautiful premium lighting" with "a large soft key from camera-left, a narrow rim from behind, and one controlled reflection moving across the brushed metal surface."

## 19. Production prompt patterns

### Minimal premium studio
"Create a restrained premium studio composition for [PRODUCT]. Place the product at [POSITION] against a [BACKGROUND] with generous negative space. Use a large soft key light from [DIRECTION], a narrow rim to separate the silhouette, and controlled reflections that reveal [MATERIAL]. Keep the palette limited to [BASE] and [ACCENT]. Do not add decorative props or excessive bloom. End on a stable hero composition."

### Graphic technology identity
"Build a precise graphic system from [SHAPE FAMILY] using a consistent grid and [PALETTE ROLES]. The primary element is [SUBJECT]. Secondary lines and modules support the focal hierarchy without competing. Use crisp edges, controlled glow only on [ACCENT ELEMENT], and mechanically consistent spacing. Animate the system through [MOTION RULE] and resolve into [FINAL COMPOSITION]."

### Organic cinematic atmosphere
"Present [SUBJECT] within [ENVIRONMENT]. Use layered foreground, middle ground, and background with restrained atmospheric depth. A soft directional key defines the subject while environmental light creates subtle separation. Keep materials physically coherent and the palette within [PALETTE]. Motion remains organic and slow, with no unrelated particles or artificial lens flares. End on a composed readable frame."

## 20. Quality assurance

Check that the art direction has a clear focal hierarchy, palette roles, coherent lighting, believable material behavior, deliberate depth, consistent style boundaries, appropriate visual density, readable typography, and continuity across shots.

Premium does not mean more effects. It means that each visual decision has a purpose.
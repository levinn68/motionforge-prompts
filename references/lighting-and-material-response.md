# Lighting and Material Response for AI Motion Prompts

## 1. Purpose

Lighting describes how the viewer reads shape, depth, material, atmosphere, and hierarchy. Material response describes how a surface behaves under light and motion. These topics are connected: a surface cannot be described convincingly without considering its illumination, reflections, roughness, and environment.

This handbook gives a practical method for describing lighting and materials in generated video prompts. Treat physical terminology as visual direction unless the target model exposes verified controls.

## 2. Start with the lighting job

Before naming light sources, define what the lighting must accomplish:
- Reveal silhouette.
- Show surface texture.
- Separate the subject from the background.
- Communicate time, mood, or environment.
- Direct attention to a specific feature.
- Preserve text or label readability.
- Create a transition or reveal.
- Support a factual or diagrammatic view without dramatic distortion.

Each source should have a job. A list of "cinematic, dramatic, beautiful lighting" is not a lighting design.

## 3. Core light roles

### Key light
The dominant source that establishes the main form and direction of illumination. Describe its direction, size impression, softness, and intensity relative to the fill.

### Fill light
Controls shadow density. A restrained fill preserves shape; excessive fill can flatten the object.

### Rim or edge light
Separates the silhouette from the background. It is particularly useful for dark products against dark environments.

### Backlight
Creates separation, glow, or translucency from behind the subject. It can also reveal airborne atmosphere.

### Practical light
A visible source in the scene, such as a lamp, screen, neon sign, or window. If visible, it should have a plausible relationship to the illumination it produces.

### Ambient and environment light
The broad illumination and color contribution from the surrounding space. It influences shadows and reflections even when no distinct light fixture is visible.

### Accent light
A narrow, controlled source that highlights an important detail, edge, label, or material feature.

## 4. Direction and quality

Describe direction relative to the subject: front-left, rear-right, overhead, grazing side light, or low backlight.

Describe quality:
- Large and soft: broad gradients and gentle shadows.
- Small and hard: crisp highlights and defined shadows.
- Grazing: surface relief and texture become visible.
- Diffuse: even illumination and low contrast.
- Volumetric: visible light paths in a participating atmosphere, when appropriate.
- Pulsed or animated: light intensity or position changes over time.

Do not combine every quality. Choose the few that reinforce the intended material and composition.

## 5. Contrast and exposure hierarchy

Use relative terms:
- Key brighter than fill.
- Subject highlights brighter than background.
- Background one or two visual steps darker than the hero.
- Preserve highlight detail on reflective surfaces.
- Maintain shadow detail where product geometry matters.

"Dark" should not mean unreadable. A black object needs edge separation and enough reflected information to show its shape.

## 6. Color temperature and color relationships

Warm and cool light can create separation, but the relationship should be intentional:
- Warm key with cool fill for dimensional contrast.
- Cool key with neutral edge light for technical or futuristic design.
- Neutral white for accurate product color.
- Saturated accent for a restrained graphic focal point.

For product accuracy, prioritize faithful material and product color over stylized color grading. Do not allow colored lights to make labels or brand colors unreadable.

## 7. Reflection management

Reflective materials show the environment, not only their own color. A polished black bottle may appear silver at an edge because it reflects a bright strip source.

Useful reflection controls:
- Large softbox-like reflection to describe broad curvature.
- Narrow strip reflection to trace silhouette.
- Dark negative fill to preserve shape and contrast.
- Controlled environment cards to create readable reflections.
- Polarized or reduced-glare appearance as a visual target, not a guaranteed simulated filter.

Describe reflection shapes and placement. "Glossy reflections" is less actionable than "one narrow vertical white strip travels along the left shoulder while the center label remains reflection-free."

## 8. Material vocabulary

### Matte
Broad, subdued highlights, visible diffuse response, little sharp reflection.

### Satin
Soft sheen with moderately defined highlights. Useful for coated metals, plastics, and fabric finishes.

### Gloss
Clear highlights and readable environment reflections. Requires careful highlight placement.

### Mirror-like
Strong environment reflection with crisp shapes. The environment must be designed or the reflection becomes chaotic.

### Brushed metal
Directional microtexture and elongated highlights aligned to the brushing direction.

### Anodized metal
Saturated color with metallic edge response. Keep the color consistent across frames.

### Glass
Transmission, reflection, refraction, edge highlights, and possible internal reflections. State whether the glass is clear, tinted, frosted, smoked, or opaque.

### Translucent plastic
Soft internal scattering, visible thickness, and gentle transmission. Avoid describing it as both completely opaque and strongly transmissive.

### Ceramic
Smooth or micro-textured surface with controlled highlights, depending on finish.

### Fabric
Directional weave, folds, and diffuse response. Do not use mirror-like reflections unless the material is intentionally coated.

### Liquid
Reflective surface, meniscus, ripples, refraction, and inertia. Describe container geometry and fluid continuity.

### Organic surfaces
Subtle roughness, varied scattering, and non-uniform microtexture. Avoid over-smoothing skin, wood, stone, or other naturally irregular materials.

## 9. Subsurface scattering and translucency

Subsurface scattering is a useful conceptual description for light entering a material and diffusing before leaving. It can suggest wax, skin, leaves, or certain plastics.

Use it selectively. It should not make an opaque metal appear waxy. For translucent objects, describe thickness and the way light travels through the material.

## 10. Light over time

A lighting animation should specify:
- Initial state.
- Moving or changing source.
- Direction and speed.
- Interaction with the subject.
- End state.
- Whether the environment changes or only the light changes.

Example:
"Begin with a narrow cool rim behind the product. A soft white strip reflection travels from the upper-left shoulder toward the lower-right edge over two seconds. Keep exposure and background fixed. End with the strip parked along the far edge and the front label evenly illuminated."

Avoid saying "lights flash dynamically" without defining timing or purpose.

## 11. Atmosphere and volumetrics

Atmospheric haze can reveal light paths and add depth, but too much haze reduces contrast and obscures text. Specify density and where it appears.

Examples:
- A thin layer of haze behind the subject only.
- Sparse dust visible inside the backlight beam.
- Low-contrast atmospheric depth in the far background.
- Clean air around the typography and label.

Particles should be visible because of a light source and a depth relationship, not because the entire frame is filled with random glitter.

## 12. Lighting by creative category

| Category | Practical lighting approach |
|---|---|
| Premium product | Controlled key, narrow edge, deliberate reflection cards |
| Futuristic technology | Cool key, restrained emissive accents, precise specular edges |
| Natural documentary | Motivated daylight, believable shadow direction, restrained grading |
| Dramatic portrait | Directional soft key, controlled fill, background separation |
| Infographic | Uniform, low-distraction lighting with stable color |
| Metallic logo | Grazing source to reveal bevel and finish, no unreadable glare |
| Glass object | Edge separation, controlled background shapes, visible thickness |
| Fabric or apparel | Broad soft source plus grazing detail to reveal weave |

## 13. Material continuity across frames

Preserve:
- Base color.
- Roughness impression.
- Highlight shape and direction.
- Transparency or opacity.
- Texture scale.
- Edge treatment.
- Reflection environment.

A material should not randomly become matte in one frame and mirror-like in the next unless that transformation is intentional.

## 14. Common failures and repairs

| Failure | Cause | Repair |
|---|---|---|
| Black subject disappears | No edge separation or reflected detail | Add controlled rim and negative fill |
| Metallic object looks plastic | Highlights are broad and uniform | Add directional reflection and surface microtexture |
| Glass looks invisible | No edge contrast or environment reflection | Create controlled bright/dark background contrast |
| Product color drifts | Strong colored lights or inconsistent grade | State color priority and fixed lighting palette |
| Text becomes unreadable | Specular highlights cross the label | Reserve a low-reflection text zone |
| Scene is washed out | Excessive fill, haze, or emissive effects | Restore contrast and reduce atmospheric density |
| Light has no direction | Generic lighting adjectives only | Specify source position and surface interaction |
| Materials change between shots | No continuity constraints | Repeat key material invariants in each shot |

## 15. Prompt construction template

Use this structure:

- **Lighting purpose:** what the audience should notice.
- **Key:** direction, softness, and relative strength.
- **Fill:** shadow control.
- **Edge/back:** separation and silhouette.
- **Environment:** background illumination and reflections.
- **Material:** base finish and surface response.
- **Animated change:** source path and timing.
- **Invariants:** color, texture, highlight behavior, and text readability.

Example:
"Show the dark titanium housing with a satin brushed finish. Use a broad neutral key from upper left and a narrow cool rim from rear right. Keep the front display free of glare. A thin white reflection travels along the upper edge and settles before the final hero hold. Preserve the housing's graphite color and directional brushing."

## 16. Review checklist

- Does every light have a clear visual job?
- Can the key direction be identified?
- Is the material finish coherent with the reflections?
- Is subject/background separation sufficient?
- Are highlights controlled?
- Is any required text protected?
- Are color and material invariants maintained?
- Does any animated light have a defined path and endpoint?
- Is atmosphere helping rather than hiding information?
- Are physical claims framed as creative direction rather than guaranteed model controls?

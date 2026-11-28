# Particles, Dynamics, and Procedural Motion Prompt Library

A practical library for directing particles, trails, swarms, dust, sparks, liquid-like motion, fields, and abstract procedural systems. The emphasis is on visible rules and causal behavior, not on decorative effect vocabulary.

## 1. Define the system before the effect

Every procedural effect needs six decisions:

1. **Population:** what exists and how many visual elements are implied.
2. **Source:** where elements originate or enter the scene.
3. **Motion rule:** what causes movement and what path it follows.
4. **Interaction:** how elements respond to each other or to obstacles.
5. **Temporal behavior:** how the system begins, develops, peaks, and resolves.
6. **Visual encoding:** shape, size, color, opacity, material, and lighting.

If the prompt only says “beautiful particles swirling dynamically,” it does not define a system. It defines a mood and hopes the generator invents the rest.

## 2. Particle population and hierarchy

Choose a population hierarchy:
- Primary elements: the few particles or forms the viewer should track.
- Secondary elements: support scale, direction, and density.
- Ambient elements: subtle background activity.

Specify whether the population is sparse, clustered, evenly distributed, or concentrated around a field source. Avoid requesting maximum density everywhere. A clear silhouette and negative space are often more valuable than a large particle count.

## 3. Sources, sinks, and boundaries

A system needs a defined domain:
- Source point, line, surface, or volume.
- Emission direction and spread.
- Boundary or containment region.
- Sink, attractor, or dissipation region.
- Collision or obstacle surfaces.

Example: “Particles emit from a narrow circular opening, travel outward in a shallow cone, curve around the central object, and gradually fade before reaching the frame edge.” This defines a source, path, obstacle relationship, and sink.

## 4. Motion fields

Use a simple field model:
- **Attraction:** elements move toward a point or surface.
- **Repulsion:** elements move away from a point or region.
- **Vortex:** elements orbit a center while drifting inward or outward.
- **Flow:** elements follow a consistent directional field.
- **Noise:** elements receive irregular but bounded variation.
- **Gravity:** elements accelerate toward a defined down direction.
- **Damping:** motion gradually loses energy.
- **Boundary response:** elements reflect, slide, wrap, or disappear at a boundary.

Do not stack every field into one prompt. Choose one dominant field and at most one secondary influence. State the field center or direction in the scene, not merely “magnetic energy.”

## 5. Motion causality

Describe:
- What starts the movement.
- Which region is affected first.
- Whether elements accelerate or move at constant speed.
- What changes direction.
- How the system loses energy.
- What remains at the end.

A readable field has a visible cause. A light pulse can trigger a wave; a rotating object can create a vortex; a moving camera can reveal parallax. Avoid unrelated motion that has no source.

## 6. Shape, scale, and material

Particles can be:
- Point-like luminous specks.
- Soft volumetric dust.
- Sharp sparks.
- Flat graphic dots.
- Thin filaments.
- Small geometric fragments.
- Droplets or bubbles.
- Organic motes.

Define scale range and material response. “Glowing” is incomplete: specify whether the glow is a subtle bloom, a bright emissive core, or a soft volumetric halo. Keep glow from destroying silhouette and depth.

## 7. Trails and motion traces

A trail should communicate motion, not clutter the frame. Define:
- Whether it follows the particle center or its previous path.
- Trail length relative to speed.
- Fade direction.
- Thickness and taper.
- Whether trails persist or decay.
- Whether the trail is emissive, transparent, or physical.

For a clean technical graphic, use short, thin trails with controlled opacity. For a high-energy effect, use longer trails but keep a readable primary direction.

## 8. Swarms and collective motion

For a swarm, define both individual and group behavior:
- Shared travel direction.
- Cohesion strength.
- Separation distance.
- Alignment tendency.
- Response to a leader or attractor.
- Variation between members.
- Group-level silhouette.

Avoid making every member move identically. Use bounded variation in phase, speed, and spacing while preserving the collective direction. If the swarm must form a specific logo or symbol, exact geometry should be rendered deterministically.

## 9. Liquid-like and fluid-inspired motion

A prompt can direct the appearance of fluid motion, but it should not imply physically accurate simulation unless a simulation system is used. Specify:
- Viscosity impression: watery, syrupy, gel-like, or molten.
- Surface tension and droplet behavior.
- Flow direction and obstacle response.
- Splash or deformation scale.
- Settling behavior.
- Whether the fluid is stylized or physically grounded.

For a thick liquid ribbon, describe continuous deformation and smooth curvature. For water, describe gravity-driven flow, splashes, droplets, and surface ripples. Avoid mixing incompatible material cues such as “thick syrup” and “weightless vapor” in one substance.

## 10. Particle prompt skeleton

“Create a [VISUAL TYPE] particle system inside [DOMAIN]. Emit [ELEMENT TYPE] from [SOURCE] with [DISTRIBUTION]. The dominant motion follows [FIELD / DIRECTION], while [SECONDARY INFLUENCE] adds bounded variation. Elements [INTERACTION RULE] around [OBSTACLE / ATTRACTOR]. Use [SIZE RANGE], [MATERIAL], and [LIGHT RESPONSE]. The system begins [INITIAL STATE], reaches [PEAK STATE], then [RESOLUTION / DISSIPATION]. Keep [NEGATIVE SPACE / SUBJECT] readable and end in [FINAL STATE].”

## 11. Copy-ready procedural prompts

### A. Orbital particle halo

“Create a sparse orbital halo around a fixed central glass sphere. Fine silver particles travel along two shallow elliptical paths with slightly different speeds and phases. Keep the sphere perfectly stationary and centered. The near-side particles pass in front of the sphere while the far-side particles remain subtly dimmer, establishing depth. Use tiny crisp points with restrained bloom and short fading trails. Begin with a few particles visible, gradually reveal the full orbital system, then maintain a stable continuous loop. Do not add random explosions, extra rings, or camera shake.”

### B. Magnetic field visualization

“Create a clean scientific visualization of small metallic particles responding to a magnetic field around a central bar magnet. Begin with particles distributed sparsely in the surrounding volume. As the field becomes active, particles rotate and align into curved field paths connecting the two poles. Keep the field lines readable and symmetric enough to communicate the concept without implying measured data. Use a neutral dark background, soft directional lighting, and restrained highlights. End with a stable view of the completed pattern and keep the magnet fixed.”

### C. Dust beam in an interior

“Show a quiet interior with one broad shaft of daylight entering from a high side window. Fine dust motes drift slowly through the beam, visible only where the light catches them. Keep the room architecture still and the dust sparse. The motes move gently in one consistent airflow direction with small independent variation. The camera remains locked. Avoid large glowing particles, smoke clouds, or random swirling that would make the air look turbulent.”

### D. Energy filament convergence

“Create a dark minimal space containing several thin luminous filaments entering from the frame edges. Each filament follows a smooth curved path toward one fixed central point. Their motion is staggered rather than simultaneous: the outer filaments arrive first, followed by the remaining paths. At the center, the filaments merge into one compact bright form, then settle into a steady glow. Use a cool white core with a restrained blue edge, thin line geometry, and no broad neon haze. Keep the center unobstructed.”

### E. Controlled spark burst

“Show a single compact metal impact at the center of a dark workshop frame. A brief burst of fine orange-white sparks travels outward in a shallow downward arc, with the brightest sparks near the contact point and smaller dimmer particles farther away. The sparks lose brightness and speed as they fall. Keep the camera locked and the impact point fixed. Do not create a fireball, smoke explosion, or repeated impacts.”

### F. Organic swarm formation

“Begin with a loose group of small pale translucent forms drifting independently in a dark open space. A subtle attractor appears near the center, and the group gradually organizes into a broad spiral formation. Preserve individual variation in speed and spacing while maintaining one shared rotational direction. The formation tightens slightly, then holds with gentle motion. Use soft volumetric edges and low contrast so the group reads as one coherent system without becoming a bright particle cloud.”

### G. Liquid ribbon transformation

“Create one continuous ribbon of translucent amber liquid moving through a clean dark studio space. The ribbon begins as a narrow stream, widens into a smooth loop, then folds back into a single flowing path. Use thick syrup-like viscosity, rounded edges, coherent surface tension, and slow heavy deformation. Studio strip lights create long controlled highlights across the surface. Keep the camera fixed and the liquid continuous, with no disconnected droplets or sudden material changes. Resolve into a stable suspended curve.”

### H. Dissolving geometric object

“Show a matte graphite cube floating in a neutral studio. Small square fragments begin separating from the cube's rear-right face and drift backward along a controlled diagonal path. The front silhouette remains intact at first, then the object gradually loses volume from back to front. Keep fragment size within a narrow range and preserve the cube's original orientation. Use soft side light and subtle shadows. End with a sparse trail of fragments and a clear empty space where the cube was.”

## 12. Loop design

A seamless loop requires more than returning to the same position. At the boundary, preserve:
- Position.
- Orientation.
- Velocity direction and magnitude.
- Particle phase or population state.
- Light intensity and exposure.
- Camera position.
- Any periodic deformation.

If the generator cannot preserve the boundary, create the motion in a deterministic timeline or use a loopable segment with matched first and last frames and motion vectors.

## 13. Camera interaction

Keep the camera independent from the particle field unless the intended effect requires a camera move. For a fixed scientific visualization, lock the camera. For a product orbit, move the camera around the subject while keeping particle motion in a separate, clearly described system. Do not use camera orbit as a vague substitute for particle movement.

## 14. Failure diagnosis

| Symptom | Cause | Repair |
|---|---|---|
| Particles look random | No source or dominant field | Define source, direction, and one main field |
| Everything glows | No luminance hierarchy | Limit emissive intensity and preserve dark negative space |
| Swarm becomes a blob | No spacing or individual variation | Define cohesion and minimum separation |
| Trails obscure subject | Trail length and opacity unspecified | Shorten trails and taper their fade |
| Liquid looks like smoke | Material and viscosity cues conflict | Define continuous surface, thickness, and highlight behavior |
| Loop jumps | Only position was matched | Match orientation, velocity, phase, and lighting |
| Effects have no cause | Trigger is missing | State what starts the event and what changes first |

## 15. Review checklist

- Population and visual hierarchy are clear.
- Source, domain, and boundaries are defined.
- One dominant motion field is selected.
- Interaction rules are observable.
- Material and lighting are consistent.
- Trails support rather than obscure movement.
- Camera behavior is separate from system behavior.
- Start, peak, and end states are defined.
- Loop boundary includes velocity and phase continuity when needed.
- Deterministic fallback exists for exact geometry or timing.

## 16. Production fallback

Use procedural geometry, particle systems, fluid solvers, or compositing tools when count, trajectory, collision, or loop continuity must be exact. Generative video is useful for exploring the visual language and broad behavior of a system, but exact simulation is a different requirement from a convincing visual impression.

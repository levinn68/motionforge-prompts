# Compositing and VFX Language for Motion Prompts

## 1. Purpose

Visual effects language is useful when it describes a visible phenomenon, its relationship to the subject, and its timing. The goal is not to name the largest number of effects. The goal is to make the effect readable, motivated, and coherent with the rest of the image.

This handbook covers particles, energy fields, trails, glows, distortion, debris, simulations, transitions, and layered compositing as prompt-design concepts. It does not guarantee that a generative model can reproduce physically exact simulations.

## 2. The effect contract

For every important effect, specify:

1. **Source:** where it originates.
2. **Geometry:** its shape, volume, scale, and orientation.
3. **Behavior:** how it moves or changes.
4. **Interaction:** what it affects or passes around.
5. **Timing:** when it appears, peaks, and ends.
6. **Visual hierarchy:** whether it is foreground, subject-level, or background.
7. **Exit or persistence:** how it resolves or remains.

If the effect has no source, no interaction, and no timing, it is probably just decorative noise.

## 3. Particle systems

Describe a particle system through:
- Particle size distribution.
- Density and count impression.
- Shape and material.
- Emission region.
- Direction and velocity.
- Turbulence or orbit behavior.
- Depth distribution.
- Lifetime and fade.
- Collision or avoidance behavior.
- Relationship to the subject.

### Emission patterns
- Point emission: begins from a single origin.
- Surface emission: appears along a mesh or object.
- Volume emission: fills a defined region.
- Trail emission: leaves a path behind a moving subject.
- Burst: concentrated release followed by dispersal.
- Flow: continuous directional stream.

### Motion patterns
- Orbit around a defined center.
- Helical path along an axis.
- Radial expansion.
- Convergent assembly.
- Gravitational fall.
- Drift with subtle turbulence.
- Directional sweep through the frame.

State the center and direction. "Particles swirl around the product" leaves the orbit axis and radius undefined.

## 4. Trails and motion echoes

Trails can show speed, trajectory, or temporal persistence. Define whether they are:
- Physical particles.
- Light streaks.
- Graphic lines.
- Motion echoes.
- Blur trails.

Preserve a clear relationship to the moving subject. Avoid allowing a trail to obscure exact text or imply the subject is duplicated.

## 5. Glow and emissive effects

Glow is a light contribution around a bright region, not a replacement for form. Describe:
- Source geometry.
- Core brightness.
- Halo size.
- Falloff.
- Color.
- Interaction with nearby surfaces.
- Bloom restraint.

Excessive bloom removes edge detail and makes the image appear low contrast. Keep a defined core and readable silhouette.

## 6. Energy and field effects

Energy effects can be represented as:
- Arcs.
- Rings.
- Waves.
- Ribbons.
- Lattices.
- Pulses.
- Contained volumes.
- Field lines.

Describe topology (open or closed), thickness, direction, and how the effect relates to the subject. A ring may encircle a product, pass through a portal, or expand from a center. These are different actions and should not share vague wording.

## 7. Fluid, smoke, fire, and deformation

For simulated phenomena, describe:
- Source and environment.
- Scale.
- Direction and turbulence.
- Density or opacity.
- Speed profile.
- Interaction with obstacles.
- Dissipation.
- Safety and plausibility when relevant.

Smoke should have a source and an understandable drift. Fire should have a plausible origin and consistent lighting contribution. Liquid should preserve volume, container boundaries, and surface continuity.

Avoid physically impossible claims when the prompt is intended as documentary realism. For surreal or stylized work, state that the physics are intentionally designed.

## 8. Distortion and optical effects

Examples:
- Heat shimmer.
- Refraction.
- Chromatic dispersion.
- Lens flare.
- Glitch displacement.
- Ripple distortion.
- Wipe distortion.
- Depth-of-field blur.
- Anamorphic streak impression.

Define the affected region and duration. A glitch across the entire frame may undermine brand or information legibility. Keep distortion localized when the subject's identity or exact text matters.

## 9. Layering and compositing order

A useful conceptual stack:
1. Background and environment.
2. Far atmosphere and distant effects.
3. Main subject and geometry.
4. Subject-attached effects.
5. Foreground particles or occluders.
6. Titles, labels, or interface overlays.
7. Final color and finishing treatment.

This is a planning model, not a universal render pipeline. Adjust it when text must be physically integrated into a scene or when an effect should pass in front of typography.

Explicitly define depth order for any effect that crosses the subject. "Particles around the bottle" should clarify whether particles pass behind, in front, or both.

## 10. Occlusion and reveal mechanics

Occlusion can create a reveal or transition:
- A foreground object crosses and hides the frame.
- A light band sweeps over the surface.
- Smoke clears to uncover a subject.
- Particles assemble into a silhouette.
- A graphic shape expands from a point and becomes the next composition.

Define when the subject becomes visible and whether the occluder completely or partially covers it.

## 11. Glitch and digital artifacts

Use glitch only when it supports the concept. Specify:
- Affected element.
- Type of displacement.
- Duration.
- Frequency.
- Recovery state.
- Whether the effect is diegetic or purely graphic.

A short, localized glitch can suggest data disruption. Continuous random distortion can destroy content.

## 12. VFX restraint and hierarchy

Choose one primary effect and at most a few supporting effects for a short sequence. A practical hierarchy:
- Primary: communicates the story action.
- Secondary: adds depth or emphasis.
- Tertiary: adds atmosphere but should never compete with the subject.

If every effect is primary, none is primary. The viewer should be able to identify the subject and action at a glance.

## 13. VFX across multiple shots

Maintain:
- Source location.
- Direction and handedness.
- Color and intensity.
- Particle scale and density.
- Timing phase.
- Interaction rules.
- State at cut boundaries.

If an effect continues across shots, describe its state at the end of the first shot and the beginning of the next. For a discontinuous edit, explain whether it resets or carries through.

## 14. Exact typography and VFX

Protect typography from:
- Reflections crossing letters.
- Particle occlusion.
- Distortion and blur.
- Excessive glow.
- Perspective deformation.
- Uncontrolled motion blur.

For strict wording, render text deterministically in post-production and composite it after the generated footage. The prompt should reserve the visual space and describe the intended hierarchy, while the finishing workflow protects exact glyphs.

## 15. Failure diagnosis

| Symptom | Cause | Repair |
|---|---|---|
| Particles look like random noise | No origin, direction, or hierarchy | Define emission and trajectory |
| Glow erases the subject | Bloom exceeds the core | Reduce halo and protect edges |
| Effect floats without context | No interaction or shadow/reflection relation | Attach it to a subject or spatial event |
| Effect changes sides between frames | No depth or orientation invariant | State axis and front/behind relationship |
| Glitch ruins the message | Effect is too broad or too long | Localize and time-box it |
| Smoke appears from nowhere | Missing source and environmental movement | State origin, drift, and dissipation |
| Multiple effects compete | No primary effect | Select one dominant effect |
| Transition feels like a template | Generic effect not linked to the story | Make the effect carry a shape, movement, or idea |

## 16. Effect specification template

- Primary effect:
- Source:
- Shape / topology:
- Scale:
- Color / material:
- Motion path:
- Speed profile:
- Interaction with subject:
- Depth order:
- Start / peak / exit timing:
- Continuity invariants:
- Elements that must remain readable:

## 17. Review checklist

- Is the effect motivated by the story?
- Is its source identifiable?
- Is its geometry and motion path clear?
- Does it interact with the subject?
- Is depth order explicit?
- Is one effect visually dominant?
- Is the effect time-bounded?
- Does it preserve required text and identity?
- Is continuity maintained across shot boundaries?
- Is any physical behavior an intentional stylization rather than an accidental contradiction?

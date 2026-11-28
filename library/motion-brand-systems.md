# Motion Brand Systems

## 1. What a motion brand system is

A motion brand system is a repeatable set of visual and behavioral rules that makes animated assets feel like parts of the same identity. It is not a single logo animation. It defines how a brand enters, moves, communicates, transitions, and resolves across many formats.

A motion identity should be recognizable even when the logo is absent. Rhythm, geometry, timing, color, typography, and transition behavior all contribute.

## 2. Begin with brand invariants

Identify:
- Logo geometry and clear-space rules.
- Wordmark spelling and approved variants.
- Brand colors and contrast requirements.
- Type family and hierarchy.
- Core shape language.
- Motion personality.
- Sound identity if relevant.
- Accessibility and reduced-motion considerations.

Do not invent brand standards from a logo screenshot. Separate visible observations from official brand rules supplied by the user.

## 3. Motion personality

Translate abstract attributes into visible behaviors.

| Attribute | Motion behavior |
|---|---|
| Precise | Clean alignment, controlled easing, minimal overshoot |
| Energetic | Directional acceleration, decisive transitions |
| Elegant | Restrained movement, long ease curves, generous holds |
| Technical | Grid-based movement, modular assembly, crisp state changes |
| Playful | Elastic timing, asymmetry, controlled overshoot |
| Authoritative | Stable framing, deliberate entrances, low visual noise |
| Organic | Flowing trajectories, softened timing, non-uniform movement |

Choose two or three complementary behaviors. A brand cannot be simultaneously weightless, heavy, chaotic, mechanical, and slow in every moment without becoming incoherent.

## 4. Geometry and movement grammar

Define a small library of reusable movement patterns:
- Reveal from a protected mask.
- Line draw or path trace.
- Modular assembly.
- Scale-and-settle.
- Directional wipe.
- Orbit or radial expansion.
- Shape morph.
- Typographic cascade.
- Hold and clear.

For each pattern specify origin, direction, duration range, easing character, and final alignment. Preserve exact logo proportions and spacing.

## 5. Timing system

Use rhythm families rather than one arbitrary duration for all elements:
- Micro response: very short feedback.
- Transition: moves between states.
- Hero motion: primary branded event.
- Hold: recognition and comprehension.
- Loop: repeatable ambient or UI behavior.

These labels are relative. Choose actual timing based on format, content density, and platform. Never sacrifice wordmark readability to make a transition feel fast.

## 6. Logo and wordmark fidelity

Treat supplied logo geometry and exact wordmark as protected source material.

Do not:
- Redraw lettering from memory.
- Change spacing or kerning without authorization.
- Add unsupported symbols.
- Replace letters with similar-looking glyphs.
- Warp a logo through a morph if fidelity is required.
- Let glow, reflections, or particles obscure the mark.

If exact fidelity matters, animate a supplied vector or image asset with masks, transforms, lighting layers, and deterministic compositing. Generative footage can provide atmosphere or a background plate, but should not be the authority for exact brand typography.

## 7. Cross-format adaptation

A motion system should adapt to:
- 16:9 landscape.
- 9:16 vertical.
- 1:1 square.
- Wide banners.
- Small avatar or icon loops.

Preserve the focal subject and hierarchy, not merely the center crop. Recompose for each aspect ratio where needed. Keep safe areas for platform overlays and captions.

## 8. Motion accessibility

Avoid relying on rapid flashing, excessive strobing, or intense repeated luminance changes. Provide lower-motion variants where appropriate. Ensure important information is not conveyed by animation alone. Use readable contrast and sufficient hold time for essential text.

## 9. System components

A concise motion brand guide may define:
- Entry behavior.
- Exit behavior.
- Logo reveal.
- Wordmark reveal.
- Title behavior.
- Shape transitions.
- Background motion.
- Accent particle behavior.
- Audio cue timing.
- Reduced-motion alternative.
- Aspect-ratio adaptation rules.

## 10. Quality review

Check identity fidelity, consistency of easing, spacing, hierarchy, timing, contrast, platform adaptation, and whether the system remains recognizable across different asset types.

The goal is a coherent motion language that can generate many distinct outputs without making every output look like the same template.

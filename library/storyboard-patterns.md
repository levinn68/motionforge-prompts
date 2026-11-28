# Storyboard Patterns for Motion and AI Video

## 1. Purpose
This library collects reusable structural patterns for short visual sequences. Each pattern organizes attention and time; it is not a fixed-duration recipe.

## 2. One-shot reveal
**Use when:** one subject is the hero and its transformation can happen in one continuous space.

**Structure:** ambiguous silhouette → clue → feature reveal → full subject → hero hold.

**Mechanisms:** lighting sweep, parallax, controlled orbit, foreground occlusion, focus reveal.

**Watch for:** too many simultaneous effects, revealing the subject too early, and ending without a recognition hold.

**Prompt skeleton:** "Begin with [partially concealed subject] in [environment]. [Reveal mechanism] gradually exposes [distinctive feature]. The camera [defined movement] while [invariant] remains unchanged. Resolve into [final framing] and hold clearly."

## 3. Product feature proof
**Use when:** the audience must understand a product feature, not just admire it.

**Structure:** hero context → feature isolation → demonstration → consequence / use case → hero return.

**Mechanisms:** macro insert, cross-section, controlled exploded view, material response, before/after state.

**Watch for:** showing a feature without demonstrating why it matters; changing product geometry between views.

**Prompt skeleton:** "Establish [product]. Isolate [feature] using [framing]. Demonstrate [observable behavior] under [conditions]. Show [benefit or consequence] without introducing unverified claims. Return to a clean product view."

## 4. Typographic statement
**Use when:** one phrase or title is the primary visual event.

**Structure:** visual prelude → first word / phrase → hierarchy shift → emphasis → complete phrase and hold.

**Mechanisms:** mask reveal, baseline travel, tracking expansion, line-by-line sequence, scale settle.

**Watch for:** changing exact copy, decorative movement that harms legibility, and insufficient reading time.

**Prompt skeleton:** "Preserve the exact wording [COPY]. Reveal [line / word] using [mechanism], then [second motion]. Keep the full phrase readable for [hold]. Protect spelling, glyph identity, and line breaks."

For strict typography, composite final copy deterministically.

## 5. Data question to answer
**Use when:** a viewer must learn one factual relationship.

**Structure:** question → baseline / context → data reveal → comparison / pattern → takeaway and caveat.

**Mechanisms:** direct labels, progressive bars, line tracing, map highlighting, annotation.

**Watch for:** false intermediate values, changing axes, omitted units, and implied causality.

**Prompt skeleton:** "Open with [question]. Establish [dataset, date range, units]. Reveal [specific comparison] with [chart encoding]. Highlight [source-supported takeaway]. Preserve [caveat / uncertainty]."

## 6. Journey through a system
**Use when:** a spatial path can explain a process or environment.

**Structure:** orientation → entry → passage through stages → destination → overview.

**Mechanisms:** tracking camera, portal, map-to-scene transition, continuous path, labeled zones.

**Watch for:** losing spatial orientation and changing left/right relationships across cuts.

**Prompt skeleton:** "Begin at [origin] with [spatial anchor]. Travel along [path and direction], passing [stages] in order. Maintain [orientation invariant]. Arrive at [destination] and reveal [system overview]."

## 7. Assembly to identity
**Use when:** fragments, modules, or lines form a product, logo, wordmark, or graphic system.

**Structure:** identify elements → separation / preparation → convergence → alignment → completed form and hold.

**Mechanisms:** path travel, grid alignment, magnet-like convergence, shape masking, modular stacking.

**Watch for:** ambiguous part count, random rotation, or generated lettering that does not match supplied assets.

**Prompt skeleton:** "Show [known components] at [starting positions]. Move each along [defined path] toward [alignment rule]. Preserve [geometry and order]. Lock into [final structure] and hold without distortion."

## 8. Before / after transformation
**Use when:** communicating a change between two states.

**Structure:** baseline state → identify limitation → transition mechanism → new state → matched comparison.

**Mechanisms:** wipe, match cut, split screen, morph with correspondence, lighting or material shift.

**Watch for:** changing camera or scale in a way that makes comparison unfair.

**Prompt skeleton:** "Show [state A] in [fixed framing]. Transition using [mechanism] to [state B]. Keep [camera, scale, or reference] consistent so the viewer can compare [specific attribute]."

## 9. Escalation and release
**Use when:** energy, scale, or intensity should rise before resolving.

**Structure:** restrained baseline → increasing movement / density → peak accent → sudden clarity / stillness → final hold.

**Mechanisms:** speed ramp, scale increase, layering, rhythmic repetition, sound crescendo.

**Watch for:** intensity without direction and a peak that consumes the ending.

**Prompt skeleton:** "Begin with [restrained state]. Increase [one or two variables] in controlled steps. Reach [single peak event]. Release into [simple readable composition] and hold."

## 10. Loop with a hidden seam
**Use when:** ambient motion, logo loops, interface backgrounds, or repeating social assets.

**Structure:** defined start state → continuous motion cycle → return to matching state.

**Mechanisms:** periodic orbit, oscillation, cycle of particles, seamless gradient or shape travel.

**Watch for:** mismatch in position, velocity, lighting, or particle count at the loop boundary.

**Prompt skeleton:** "Create a continuous loop where [subject] follows [periodic path]. At the final moment, match the initial position, orientation, velocity, and lighting so the loop can restart without a visible jump."

## 11. Choosing between patterns
Ask whether the goal is recognition, explanation, demonstration, or emotion; whether there is one hero subject or several; whether the central change is spatial, temporal, informational, or material; whether the audience must compare states; and whether deterministic finishing is required for text or data.

Use one primary pattern. Combine patterns only when transitions are explicit and they do not compete for the same moment.

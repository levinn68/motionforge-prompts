# 2D Motion Design: Production Handbook and Prompt Library

This handbook explains how to direct 2D motion graphics through generative video systems. It covers graphic systems, layout, shape language, typography, masks, transitions, timing, layering, editorial rhythm, and practical prompt construction. Use it for flat animation, vector-like graphics, editorial sequences, brand interstitials, explainer visuals, and hybrid 2D/2.5D compositions.

## Table of contents

1. 2D motion as visual communication
2. Define the graphic system
3. Shape language and visual hierarchy
4. Grid, alignment, and composition
5. Color and contrast
6. Layering, masks, and parallax
7. Motion principles for graphic elements
8. Timing and editorial rhythm
9. Typography inside 2D systems
10. Transitions and state changes
11. Explainer and information graphics
12. 2D character and icon motion
13. Building a sequence
14. Prompt architecture
15. Failure diagnosis
16. Production prompt patterns
17. Quality review

## 1. 2D motion as visual communication

A 2D motion graphic is a designed sequence in which shape, type, color, and movement communicate an idea. The goal is not to make every element move. The goal is to guide attention through a sequence of understandable states.

Start by identifying the communication task. Is the sequence introducing a brand, explaining a process, emphasizing a phrase, revealing a product feature, or creating atmosphere? The task determines the visual hierarchy and pacing. A title reveal can prioritize impact and brand tone. A process explainer must prioritize order and comprehension. An abstract interstitial may prioritize rhythm and form.

A good 2D prompt defines:
- The graphic vocabulary: circles, lines, panels, grids, silhouettes, icons, or custom shapes.
- The visual hierarchy: primary, secondary, and supporting elements.
- The composition: alignment, spacing, negative space, and frame behavior.
- The motion logic: entrance, transformation, exit, and settling.
- The timing: stagger, pause, accent, and final hold.
- The style constraints: flatness, line weight, palette, texture, and edge quality.

Do not describe a 2D sequence using only mood adjectives. "Modern, clean, dynamic" is not enough. Explain what enters, how it moves, where it aligns, and what the viewer should notice.

## 2. Define the graphic system

A graphic system is a small set of rules that makes all elements feel related. Define the basic shapes, corner treatment, line weight, spacing scale, palette, and typography character before designing multiple scenes.

For example, a technology explainer might use a modular grid, rounded rectangles, thin connector lines, a single accent color, and consistent icon stroke width. A music ident might use a more expressive system with irregular shapes, bold scale changes, and rhythmic collisions. Both can be coherent if their rules are applied consistently.

Avoid mixing unrelated visual languages without a reason. A geometric sans-serif title, hand-drawn icons, photorealistic shadows, and glossy 3D buttons may compete rather than combine. If the design is intentionally hybrid, specify which layer owns each style.

The prompt should distinguish fixed rules from changing content. The palette and line weight may remain constant while individual shapes change size and position. This helps maintain continuity across a sequence.

## 3. Shape language and visual hierarchy

Shapes have different visual weight. Large filled forms dominate; thin lines and small labels support. Circles often imply continuity or focus, rectangles imply structure or information containers, diagonals imply direction, and repeated modules imply systems or processes. These associations are flexible, not universal laws.

Choose one primary shape family and a small supporting set. Repetition creates identity. Use contrast in size, orientation, or motion to establish hierarchy rather than introducing a new shape for every beat.

When multiple shapes enter, define their order and relationships. A primary circle may enter first, followed by three smaller modules that align along a shared axis. A line can connect the modules and draw the eye toward a final label. This creates a visual sentence.

Do not let decorative shapes obscure the message. Supporting geometry should point toward, frame, or explain the primary subject.

## 4. Grid, alignment, and composition

A grid is an invisible structure that keeps elements organized. It may be symmetrical, modular, asymmetric, radial, or editorial. Describe the alignment logic: shared left edge, center axis, baseline, equal spacing, radial symmetry, or deliberate offset.

Negative space is part of the composition. Leave room for a title, logo, or key data point. Avoid filling every corner with motion. A strong composition often has one dense area and one quiet area.

For 9:16, design a vertical reading path. Keep essential information away from interface overlays and avoid long horizontal travel. For 16:9, use lateral movement and wider spacing to connect multiple elements. For square, favor compact layouts and balanced central movement.

If the sequence uses multiple layouts, define the transition between them. Elements may reflow along a grid, scale into a new arrangement, or be replaced by a wipe. Do not allow the layout to jump arbitrarily between frames.

## 5. Color and contrast

Color should reinforce hierarchy and meaning. Use a limited palette with a clear primary, secondary, neutral, and accent role. Specify which element receives the accent color and whether the background remains constant.

Contrast must support readability. Thin lines need sufficient contrast against the background. Small text should not rely on subtle color differences. If a shape is meant to recede, reduce its contrast or scale rather than adding blur indiscriminately.

Color transitions should be intentional. A palette may shift from cool to warm to mark a change in mood, or an accent color may travel through the layout to connect stages. State the direction and timing of the change.

Do not rely on color alone to communicate critical meaning. Use labels, position, shape, or icons as redundant cues when the content is instructional or data-driven.

## 6. Layering, masks, and parallax

2D graphics can create depth through overlap, scale, occlusion, and parallax without becoming full 3D. Define foreground, middle, and background layers. Each layer should have a purpose.

A mask reveals or hides content through a boundary. Specify the shape and direction of the mask: a horizontal wipe, circular reveal, diagonal matte, or text-shaped window. If the reveal must preserve exact text or logo geometry, say that the mask follows the supplied outline.

Parallax should be restrained. Foreground elements can move slightly faster than the background, creating depth while preserving the flat graphic style. Too much parallax can make the composition feel like a camera trick rather than a designed layout.

If the user requests a strictly flat vector style, do not introduce perspective, volumetric lighting, or realistic shadows. Use overlap and scale to create hierarchy instead.

## 7. Motion principles for graphic elements

Use motion principles to clarify behavior:
- Anticipation: a small preparatory movement before a major action.
- Staging: arrange the composition so the action is immediately readable.
- Follow-through: secondary elements continue briefly after the main element stops.
- Overlap: related actions occur with controlled timing rather than all at once.
- Ease: acceleration and deceleration shape the character of movement.
- Squash and stretch: use selectively for elastic or playful forms.
- Secondary action: small supporting movement reinforces the main event.
- Hold: a deliberate pause gives the viewer time to read.

Not every sequence needs all principles. A corporate data graphic may benefit from precise alignment and restrained easing, while a playful ident may use squash, stretch, and overshoot.

Keep motion paths simple. A shape that enters from the left, curves upward, rotates, scales, and changes color all at once may be difficult to track. Break complex behavior into stages.

## 8. Timing and editorial rhythm

Timing controls how quickly information is revealed. A title may need a short impact entrance followed by a longer reading hold. An explainer may reveal one stage at a time with enough pause for comprehension. An abstract sequence may use rhythmic repetition and syncopation.

Think in beats rather than arbitrary seconds when the final duration is not yet known. Define the opening state, first entrance, main accent, transition, resolution, and hold. If exact duration is known, distribute the beats across it.

Use stagger intentionally. A small delay between related elements creates a sequence; too much delay makes them feel disconnected. Simultaneous movement can communicate unity or impact, but should be reserved for moments where synchronization is meaningful.

The final frame should not disappear immediately after the last motion. Give the viewer time to register the completed composition.

## 9. Typography inside 2D systems

Text is content, not decoration. Preserve exact copy, spelling, punctuation, capitalization, and line breaks. Define reading order and hierarchy before adding animation.

Choose an entrance that supports reading. Masked reveals, word-by-word entrances, and scale-and-settle are generally more legible than continuous rotation or jitter. Keep text stable during the reading interval.

If the sequence includes multiple text blocks, specify which appears first and which remains visible. Do not let later elements cover earlier information unless the design explicitly calls for replacement.

Generative video models can distort exact typography. If exact spelling is mandatory, use the generated sequence as a visual plate and add the text in a deterministic post-production tool. The prompt should still define the intended placement, scale, and motion so the plate can be composited cleanly.

## 10. Transitions and state changes

A transition should describe how the current layout becomes the next layout. Common methods include:
- Shape expansion: one shape grows to fill the frame and reveals the next scene.
- Line wipe: a line travels across the frame and becomes a divider or new object.
- Mask reveal: a matte uncovers the next composition.
- Morph: one graphic form changes into another while preserving a shared feature.
- Modular reflow: components move along a grid into a new arrangement.
- Cut on action: the sequence cuts at the peak of a movement.
- Match cut: similar position, shape, or direction connects two shots.

Use morphing only when the relationship between forms is clear. If unrelated shapes morph into each other, the result can look arbitrary. A shared contour, axis, or motion direction helps the transformation feel intentional.

## 11. Explainer and information graphics

Information graphics require a clear reading order. Establish the main takeaway first, then reveal supporting points. Keep labels near the elements they describe. Use consistent connectors, icon styles, and spacing.

For a process, show the stages in the correct order and connect each stage. For a comparison, maintain consistent scales and aligned baselines. For a chart, preserve the supplied values and use an appropriate scale. Do not ask a generative model to invent numerical labels or factual relationships.

If exact data is important, generate the visual design and motion direction separately from the final data rendering. Use code or a deterministic graphics tool to place exact numbers, axes, and labels.

## 12. 2D character and icon motion

A simple character or icon still needs consistent proportions and design language. Preserve head-to-body ratio, limb length, line weight, facial features, and color blocks across frames.

Define the action as a small number of readable poses. A character may anticipate, perform the action, react, and settle. Avoid asking for many unrelated gestures in one short shot.

For icons, choose a clear transformation: line draw, fill reveal, component assembly, rotation, or state change. Ensure the icon remains recognizable at the end. Avoid adding details that alter its intended meaning.

## 13. Building a sequence

Use this workflow:
1. Identify the communication objective.
2. Write the exact text or key message.
3. Choose the graphic vocabulary and style rules.
4. Establish the grid and hierarchy.
5. Plan the sequence as distinct visual states.
6. Assign a motion path to each important element.
7. Set timing, stagger, and holds.
8. Define transitions between states.
9. Add constraints for text, layout, and brand fidelity.
10. Review the result for clarity at the intended aspect ratio.

For longer sequences, divide the work into shots or scenes. Each shot should have one primary communication purpose. Do not attempt to explain an entire complex topic in one uninterrupted prompt.

## 14. Prompt architecture

A reliable 2D prompt can follow this structure:

**Graphic premise:** identify the style and communication objective.

**Canvas and layout:** state aspect ratio, background, grid, alignment, and negative space.

**Elements:** describe the primary shapes, text, icons, and supporting graphics.

**Sequence:** describe what enters, changes, connects, and exits.

**Motion character:** specify easing, stagger, rhythm, and any secondary action.

**Visual rules:** define palette, line weight, texture, and dimensionality.

**Final state:** explain what remains visible and how long it should hold.

**Constraints:** preserve exact copy, ordering, shape identity, and layout consistency.

## 15. Failure diagnosis

| Symptom | Cause | Correction |
|---|---|---|
| All elements move at once | No entrance hierarchy | Stagger elements in a meaningful reading order |
| Layout feels random | No grid or alignment rule | Define shared edges, axes, and spacing |
| Graphic looks like a 3D render | Dimensional cues are too strong | Specify flat fills, crisp edges, and no perspective depth |
| Text is hard to read | Motion continues during reading | Add a stable reading interval and final hold |
| Shapes lose identity | Too much morphing | Preserve contours and use explicit state changes |
| Sequence feels slow | Excessive pauses or weak accents | Tighten secondary beats and strengthen the main accent |
| Sequence feels frantic | Too many simultaneous transformations | Reduce motion count and add a clear settle |
| Colors drift | Palette rules are not explicit | Keep named color roles consistent across the sequence |

## 16. Production prompt patterns

### A. Editorial geometric choreography

"Create a refined flat 2D motion graphic on a warm off-white background. A large cobalt circle enters from the left and settles slightly off-center. Three smaller charcoal rectangles follow one at a time, aligning to a precise invisible grid on the right. A thin accent line draws from the circle to the rectangles, connecting the composition into one visual system. Use crisp vector edges, consistent spacing, and no gradients or 3D shadows. The primary circle moves first; supporting elements follow with a short stagger. End with the complete layout held still and balanced."

### B. Modular explainer sequence

"Create a clean 2D explainer sequence using a consistent modular design system. Begin with the exact headline '[HEADLINE]' aligned to the upper-left grid. Reveal [number] information modules in the supplied order, each with one simple icon, one short label, and one connector line. Each module enters with a restrained upward movement and settles before the next appears. Keep typography clear, line weight consistent, and the palette limited to [colors]. Do not invent or rewrite any labels. Finish with all modules visible together for a readable hold."

### C. Layered parallax title card

"Create a flat editorial title card with three graphic depth layers. The background contains a large low-contrast geometric pattern that drifts slowly to the right. The middle layer contains two translucent panels moving slightly in the opposite direction. The foreground title '[TEXT]' remains crisp and stable, revealed through a clean horizontal mask. Keep the title exact and readable, preserve generous negative space, and avoid realistic 3D perspective. End with the full title centered and held."

### D. Kinetic phrase impact

"Animate the exact phrase '[TEXT]' as a bold typographic composition. Begin with the first word hidden beyond the left edge. Reveal each word in reading order with a short, decisive horizontal movement and a precise ease-out. A thin accent bar follows the final word and locks into alignment beneath it. Use a [type character] style, [palette], and a clean [background]. Keep every letter intact, do not add extra words, and hold the complete phrase long enough to read."

### E. Shape-to-shape transition

"Begin with a centered solid [shape A] on a clean [background]. The shape expands smoothly toward the frame edges while maintaining its exact contour. At full coverage, its center opens into [shape B], revealing the next composition beneath it. Preserve the same motion direction and visual rhythm through the transition. Use flat color, crisp edges, and no unnecessary particles or lighting effects. End with [shape B] aligned to the new layout."

## 17. Quality review

Review the prompt at the intended output size and aspect ratio. Check that:
- The message is obvious before motion begins.
- The primary element is visually dominant.
- The grid and alignment logic are understandable.
- Every motion has a purpose.
- The reading order is preserved.
- Exact text and data are protected.
- The final state has enough time to register.
- Style rules remain consistent across the sequence.

If the result is unclear, remove secondary decoration before adding more effects.
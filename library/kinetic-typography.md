# Kinetic Typography and Title Animation

Typography is both information and visual form. The animation must preserve reading order and text integrity while giving the words purposeful movement.

## 1. Define the text first

Record:
- Exact copy.
- Capitalization.
- Line breaks.
- Alignment.
- Reading order.
- Primary and secondary hierarchy.
- Typeface character.
- Whether text is flat, extruded, masked, or integrated into the environment.

Do not silently rewrite user-provided copy.

## 2. Common motion systems

### Word-by-word reveal

Words enter sequentially in reading order, each with a consistent movement and settle. Use when the sentence should be read as a paced statement.

### Character cascade

Characters appear in a controlled stagger. Useful for technical or rhythmic titles, but can reduce readability if the delay is too long.

### Masked line reveal

A line of text is revealed through a moving matte or clipping boundary. Good for clean editorial design.

### Scale-and-settle

A title moves from a larger or smaller scale to its final size with controlled easing. Avoid excessive overshoot that makes the text feel unstable.

### 3D spatial typography

Words occupy depth planes and may rotate or travel through space. Preserve a clear front-facing reading interval.

### Kinetic type collision

Two text groups move toward each other and lock into a composed title. Define their paths and final alignment.

## 3. Prompt pattern

"Animate the exact text '[TEXT]' as the primary visual subject. Use [type style] with [weight/character], [color/material], and [alignment]. Reveal the title using [motion system] in the reading order [order]. Each word or character moves with [timing/easing] and settles into a clean final layout. Keep spelling, glyph shapes, line breaks, and spacing unchanged. Provide a stable front-facing reading hold before the sequence ends. The background remains [description] and secondary graphics stay subordinate."

## 4. Readability rules

- Do not animate every property at once.
- Keep important text readable at the intended viewing size.
- Avoid rapid perspective changes during the reading interval.
- Do not cover letters with particles or flares.
- Keep contrast sufficient.
- Avoid placing critical copy at extreme frame edges.
- If text must be exact, use a deterministic text layer in post-production or code.

## 5. Sound and rhythm

If audio is requested, align major type events with broad rhythmic accents, not every tiny movement. Describe sound effects by event: soft whoosh for a masked reveal, restrained click for a title lock, low impact for a major scale change. Do not include copyrighted lyrics.

## 6. Example: bold editorial title

"On a warm off-white background, the exact title 'MAKE IDEAS MOVE' appears in a bold condensed sans-serif style, left-aligned on two lines. A narrow black rectangle slides horizontally to reveal the first line through a clean mask. The second line enters 0.3 seconds later with a short upward movement and decisive settle. A small electric-orange accent bar grows beneath the title and stops precisely at the width of the first line. Keep the composition flat, high-contrast, and minimal. Preserve the exact wording and line breaks, with no distortion, extra letters, or decorative elements crossing the text. Hold the final layout cleanly."

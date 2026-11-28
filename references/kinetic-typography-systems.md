# Advanced Kinetic Typography Systems

## 1. Purpose
Kinetic typography is the choreography of language in time. It must balance reading, hierarchy, emphasis, rhythm, and visual identity. The audience must decode the words while the design directs attention.

## 2. The reading contract
Before animating text, establish exact copy and punctuation, language and writing direction, reading order, hierarchy, minimum legibility, display time, safe area, platform crop, and whether copy is editable or baked into an asset.

Never silently rewrite exact copy to make animation easier. Preserve supplied wording unless the user asks for copy editing.

## 3. Type as information hierarchy
Separate headline, supporting phrase, labels and metadata, captions or subtitles, and decorative letterforms. Assign one dominant reading target per beat. Do not animate every text element with equal intensity.

## 4. Choreography patterns
### Word-by-word cascade
Reveal each word in reading order. Use a consistent baseline and controlled intervals.

### Phrase mask reveal
A mask travels across a line or phrase. The text itself remains stable while visibility changes.

### Tracking expansion
Letters move apart from a compact state into final spacing. Preserve glyph identity and final kerning.

### Scale emphasis
One word increases in scale to establish hierarchy, then returns or holds. Avoid cropping important glyphs.

### Baseline travel
Words or lines move along a shared baseline or path. Keep reading order unambiguous.

### Staggered line build
Lines enter in sequence. Maintain stable alignment and allow the full composition to settle.

### Kinetic punctuation
A punctuation mark or symbol becomes a transition cue or visual accent. Do not change its semantic role.

### Type-to-shape transformation
Letterforms become graphic shapes or objects. Use only when copy remains readable long enough or when transformation is explicitly the payoff.

## 5. Timing for reading
Timing depends on word count, language, familiarity, line length, and visual competition. Do not use a universal words-per-second guarantee.

A practical method:
1. Estimate the reading burden.
2. Identify when the full phrase becomes visible.
3. Reserve a clean hold after the last movement.
4. Increase hold time for unfamiliar terms, numbers, or dense copy.
5. Keep decorative motion from restarting before reading completes.

If duration cannot support the supplied copy, recommend shorter copy or a longer runtime rather than shrinking text until it becomes decorative dust.

## 6. Layout and composition
Define text block width, alignment, baseline grid, line breaks, leading and tracking, contrast, negative space, protected regions, and platform safe areas.

Do not rely on center alignment for every composition. Use hierarchy and alignment to create deliberate editorial rhythm.

## 7. Typography and camera
Choose whether typography is a flat graphic layer, a physical 3D object, a surface attached to an object, or a projected environmental element. This distinction affects perspective, lighting, occlusion, and camera movement.

If text must remain perfectly readable, avoid uncontrolled perspective rotation or depth-of-field blur.

## 8. Exact glyph fidelity
Generative models can alter letter shapes, spelling, punctuation, and spacing. For strict copy, use the model for background, texture, and motion concept; render final text with a deterministic font and layout engine; composite the text as required; and inspect every frame where text changes.

Do not promise exact spelling from a video generator unless that exact model mode has been verified.

## 9. Multi-language typography
Account for script direction, line-breaking rules, diacritics and combining marks, font coverage, glyph shaping, mixed-script punctuation, and localized line length.

Do not assume Latin letter spacing rules apply to every script. If the target language is unknown, keep layout flexible and mark typeface requirements unresolved.

## 10. Motion accessibility
Avoid rapid flashing, intense repeated luminance changes, and high-frequency jitter. Essential text should not depend on motion alone. Provide a static or reduced-motion variant when the asset is part of a system or interface.

## 11. Prompt structure
Use exact text, reading order, layout and hierarchy, entry behavior, emphasis behavior, final arrangement, required reading hold, and fidelity/accessibility constraints.

Example:
"Display the exact phrase 'MAKE IT CLEAR.' on two lines, left aligned. Reveal the first line through a left-to-right rectangular mask. Bring the second line upward by a short distance and settle on the same baseline grid. Emphasize CLEAR with a restrained scale increase, then hold the complete phrase unobstructed. Preserve punctuation, spelling, glyph shape, and line breaks."

## 12. Review checklist
- Is exact copy preserved?
- Is reading order clear?
- Is one information target dominant per beat?
- Is there enough time to read?
- Are line breaks and safe areas intentional?
- Does perspective or blur harm legibility?
- Is final glyph fidelity protected?
- Are multilingual requirements considered?
- Is a reduced-motion alternative needed?

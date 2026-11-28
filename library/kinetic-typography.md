# Kinetic Typography: Production Handbook and Prompt Library

Typography is both information and visual form. Its movement must preserve reading order, hierarchy, and legibility while expressing the character of the message. This handbook covers typographic systems, timing, motion behavior, dimensional treatments, layout, transitions, exact-copy preservation, and prompt construction.

## Table of contents

1. Typography as information and motion
2. Lock the copy before designing movement
3. Build hierarchy and reading order
4. Choose a type character
5. Select a motion system
6. Timing, stagger, and readability
7. Masks, clipping, and reveal logic
8. Dimensional typography
9. Typography in a 3D environment
10. Kinetic type for social and editorial video
11. Exact text limitations and production workflow
12. Failure diagnosis
13. Production prompt patterns
14. Quality review

## 1. Typography as information and motion

A title sequence has two responsibilities: communicate exact content and create a visual experience. If the animation makes the text unreadable, the design has failed even if the motion is attractive.

Start with the message. Identify whether the text is a title, a slogan, a name, a data label, a subtitle, or a narrative statement. Each role has different reading requirements. A short title can tolerate a more expressive entrance than a paragraph or a safety notice.

Typography should have a hierarchy. Primary text receives the strongest contrast and largest scale. Secondary text supports it. Decorative type should never compete with essential information.

## 2. Lock the copy before designing movement

Record the exact text before creating the animation:
- Exact spelling and punctuation.
- Capitalization.
- Line breaks.
- Word order.
- Language and diacritics.
- Emphasis and hierarchy.
- Any text that must not appear.

Do not silently rewrite user-provided copy. If a line is too long for the layout, propose a line break or alternate layout separately rather than changing the words.

Generative video models can distort letters, invent glyphs, or alter spelling. If exact typography is mandatory, use the generated sequence as a visual plate and render the text with a deterministic graphics tool. The prompt should still specify intended placement, scale, style, and movement.

## 3. Build hierarchy and reading order

Decide how the viewer should read the composition. Common structures include:
- Single centered title.
- Left-aligned editorial headline.
- Two-line stacked title.
- Word-by-word sequence.
- Primary title with secondary subtitle.
- Multi-column or modular typography.
- Spatially arranged words in a 3D environment.

State the order explicitly. If the title appears in two lines, specify which line enters first. If a subtitle follows, define whether the headline remains visible. Avoid overlapping text groups unless the overlap is a deliberate graphic effect and does not damage legibility.

## 4. Choose a type character

When a specific font cannot be loaded, describe the visible character:
- Geometric sans-serif: clean, circular construction and modern proportions.
- Grotesk sans-serif: neutral, versatile, editorial or corporate tone.
- Condensed display: narrow, tall forms suited to strong headlines.
- High-contrast serif: elegant contrast between thick and thin strokes.
- Slab serif: sturdy, block-like serifs.
- Monospaced: technical, systematic, code-like rhythm.
- Rounded display: friendly, soft, playful forms.
- Hand-drawn lettering: expressive, irregular, human character.

Specify weight, width, spacing, and case. Do not combine too many type characters in one short sequence. If the user provides a brand font or logo, treat it as a reference asset rather than approximating it.

## 5. Select a motion system

### Masked reveal
A moving matte uncovers the text. It is highly readable and works well for editorial titles.

### Word-by-word entrance
Words enter in reading order. Use a consistent path and controlled stagger.

### Character cascade
Characters appear one at a time. This can create rhythm but may slow reading if the delay is too large.

### Scale and settle
Text moves from a larger or smaller scale to its final size. Use restrained overshoot.

### Tracking expansion
Letters begin close together and expand to the final tracking. This works well for minimal brand titles.

### Line draw
A stroke traces a letterform or underline. Use only when the line has a clear relationship to the typography.

### Split and assemble
Text begins as separated groups and locks into a coherent word or title. Define the assembly direction and final alignment.

### Spatial rotation
Text moves through 3D space. Provide a front-facing reading interval and stable final orientation.

### Kinetic collision
Two text groups move toward one another and lock into a composition. Define their paths and final spacing.

Choose one primary system. Secondary effects should support it rather than compete.

## 6. Timing, stagger, and readability

The animation should have a readable rhythm:
1. Initial empty or pre-title state.
2. First entrance.
3. Main movement or accent.
4. Final alignment.
5. Reading hold.

Stagger creates sequence. A short stagger can make words feel connected; a long stagger can make them feel unrelated. Simultaneous entrances communicate unity or impact.

Do not keep essential text moving while the viewer is expected to read it. Give the final title a stable interval. If the phrase is long, use a slower reveal or break the sequence into separate shots.

## 7. Masks, clipping, and reveal logic

A mask can reveal text through a line, panel, shape, or moving boundary. Specify the direction and relationship to the text. A horizontal mask can reveal a line from left to right; a vertical mask can reveal stacked words from bottom to top; a shape mask can reveal the title through a circle or custom silhouette.

Keep the mask edge clean and consistent. Avoid asking for a mask reveal and a simultaneous character-by-character explosion unless the brief explicitly calls for both.

## 8. Dimensional typography

Extrusion adds depth, but it can reduce legibility. Specify extrusion depth, bevel character, material, and lighting restraint. Use shallow extrusion for a refined title and deeper extrusion for bold dimensional impact.

Preserve the front-facing reading interval. If the title rotates, ensure it settles into a readable orientation. Avoid extreme perspective on essential copy.

## 9. Typography in a 3D environment

When text exists in a 3D scene, define its relationship to the environment. It may be a physical sign, floating title, projected surface, illuminated object, or dimensional sculpture. Decide whether the camera moves around the text or the text moves in front of a fixed camera.

If text is attached to a surface, specify that it remains anchored. If it floats, define its depth plane and orientation. Avoid accidental clipping through objects or reflections that obscure the words.

## 10. Kinetic type for social and editorial video

For vertical video, keep the title within a central safe region and use short line lengths. Essential words should be large enough to read on a phone. Avoid long horizontal travel that moves text beyond the frame.

For horizontal editorial sequences, use negative space and alignment to guide the eye. A title can enter from the edge and settle into a grid. Leave room for captions if the final video will include subtitles.

## 11. Exact text limitations and production workflow

When text accuracy matters:
1. Use the exact supplied copy as source data.
2. Decide the final layout and line breaks.
3. Generate the background, shapes, and motion without relying on generated lettering.
4. Render text in a deterministic tool.
5. Animate text with controlled typography tools.
6. Composite the layers and inspect at final output size.

This approach avoids misspellings and unstable glyphs. It also allows exact brand fonts, kerning, and accessibility checks.

## 12. Failure diagnosis

| Symptom | Cause | Correction |
|---|---|---|
| Letters change shape | Generative text instability | Render text separately |
| Words appear out of order | Reading sequence is not specified | State exact word order and entrance timing |
| Title is unreadable | Too much rotation or movement | Add a stable reading interval |
| Tracking looks uneven | Letter spacing is not defined | Specify consistent spacing and alignment |
| Text is cropped | Safe area and final scale are missing | Define margins and final position |
| Subtitle disappears | Visibility relationship is unclear | State whether earlier lines remain visible |
| Extrusion overwhelms text | Depth and bevel are excessive | Use shallow depth and front-facing camera |
| Font style drifts | Type character is too vague | Define width, weight, case, and stroke character |

## 13. Production prompt patterns

### Minimal masked title

"Reveal the exact title '[TEXT]' on a clean [BACKGROUND]. Use a [TYPE CHARACTER] type style, [WEIGHT], and [CASE]. A narrow horizontal mask travels from left to right, uncovering the title in one smooth movement. Keep the baseline, letter spacing, and alignment consistent. Do not add extra words or decorative symbols. Once fully revealed, keep the title front-facing and completely still for a clear reading hold."

### Word-by-word editorial title

"Animate the exact phrase '[TEXT]' as a left-aligned editorial headline. Reveal each word in the supplied reading order with a short upward movement and restrained ease-out. Keep previously revealed words visible while the next word enters. Use [TYPE CHARACTER], [PALETTE], and generous negative space. Do not overlap words or change the copy. End with the complete phrase aligned to the same grid and held."

### 3D dimensional title

"Display the exact title '[TEXT]' as dimensional [TYPE CHARACTER] lettering with shallow [MATERIAL] extrusion and subtle bevels. Begin with the letters slightly separated in depth, then move them forward along one shared axis and lock into a single aligned title. Keep the camera nearly frontal so every word remains readable. Preserve exact spelling, capitalization, and line breaks. End with a stable hero title and restrained edge lighting."

### Kinetic collision

"Start with the exact text groups '[TEXT A]' on the left and '[TEXT B]' on the right. Move both groups toward the center along straight horizontal paths. They stop with precise spacing and align to a shared baseline. Use a bold condensed type character and a limited two-color palette. Keep every letter intact and avoid bounce or rotation. Hold the completed composition."

## 14. Quality review

- Is the copy exact?
- Is the reading order clear?
- Does the type style fit the message?
- Is the motion system coherent?
- Is there a stable reading interval?
- Are line breaks and margins intentional?
- Does the title remain within the frame?
- Is deterministic text rendering needed?

If the title cannot be read, simplify its movement before adding more visual effects.

## 15. Responsive typography and platform-safe composition

A typographic composition should be checked in the actual delivery aspect ratio. A wide title may need a different line break in vertical video. Do not simply scale down a horizontal composition until it fits a narrow frame.

Define safe margins for platform controls, captions, subtitles, and interface overlays. Keep the most important words away from edges. When the phrase is long, use intentional line breaks and preserve the reading order.

If the same sequence must ship in multiple formats, create separate compositions with a shared typographic system. Preserve font character, hierarchy, color roles, and motion behavior while adjusting layout.

## 16. Typography accessibility and contrast

Text must remain legible for the expected audience and viewing conditions. Avoid relying only on subtle color differences to separate words. Use sufficient size, contrast, spacing, and a stable hold.

Fast flashing, aggressive jitter, and repeated high-contrast strobing can create accessibility problems. Avoid these effects unless there is a strong reason and the delivery is reviewed for safety. Prefer controlled accents over continuous visual instability.

## 17. Font and asset handling

If a brand font is supplied, use the actual font file in the deterministic production workflow when licensing permits. Do not claim to use a named font if the generator cannot load it. When only a visual approximation is possible, describe the visible type character and label it as an approximation.

Keep font licensing and distribution rights separate from the prompt. A prompt does not grant rights to embed or redistribute a font.

# Golden case: exact-copy kinetic typography

**Case ID:** `kinetic-type-exact-copy`  
**Revision:** 1.0.0  
**Category:** Kinetic typography / brand fidelity  
**Primary risk:** The generator misspells or redesigns exact text and letterforms.

## 1. User brief

> Design a 7-second kinetic typography intro using the exact words 'BUILD BEYOND LIMITS'. I want bold condensed type, a black and electric-orange palette, masked reveal, and a strong final hold. The text must not change.

## 2. Interpretation

This is a typography-led motion graphic. Exact copy is a hard constraint, not a suggestion. The text must appear exactly as supplied, in uppercase, with the same word order and spacing. The visual treatment may animate the text, but must not morph, substitute, duplicate, or retype the words.

### Fixed constraints
- Exact string: `BUILD BEYOND LIMITS`
- Uppercase.
- Bold condensed typographic character.
- Black and electric-orange palette.
- Masked reveal.
- Total intended duration: 7 seconds.
- Strong, readable final hold.

### Assumptions
- No logo or secondary copy is requested.
- A single title composition is preferred over multiple unrelated scenes.
- The exact font file is not supplied. Describe the typographic character without claiming a specific font match.

## 3. Creative strategy

Build the sequence around the physical behavior of a typographic mask. The words should be revealed through a single controlled horizontal or vertical mask, with a short directional accent. The type remains a stable graphic object after reveal. Avoid letter-by-letter distortion, liquid morphs, particle disintegration, or effects that make the copy hard to read.

For guaranteed copy fidelity, render the typography as vector or text layers in a deterministic motion-graphics tool, then use generated footage only for optional background texture. A generative video model should not be treated as a reliable source of exact lettering.

## 4. Copy-ready master prompt

A bold, premium kinetic typography intro on a deep black background, using only the exact uppercase words “BUILD BEYOND LIMITS”. Preserve the spelling, word order, capitalization, and spacing exactly. Use a bold condensed sans-serif typographic style with strong vertical proportions, clean edges, and a confident editorial presence. The palette is black with a precise electric-orange accent.

Begin with a nearly black frame. A narrow electric-orange line appears as a restrained directional cue. A clean rectangular mask moves across the composition and reveals the complete phrase “BUILD BEYOND LIMITS” in one deliberate, coordinated action. The reveal should feel decisive and engineered, not chaotic. Allow a subtle orange light accent to travel briefly along the mask edge, without obscuring or altering the letterforms. Once fully revealed, the title remains stable and perfectly legible. Add only a very restrained settling motion, then hold the complete phrase centered and unchanged for the final portion of the sequence.

Do not change, respell, replace, duplicate, reorder, stretch, melt, fragment, or morph any letters. Do not add subtitles, extra words, logos, symbols, or decorative text. Keep the composition minimal, high contrast, and readable. End on a clean, motionless title frame with the full phrase visible.

## 5. Seven-second beat plan

| Time | Action | Readability requirement |
|---|---|---|
| 0.0–0.7 s | Black field; a restrained orange line establishes direction. | No competing text. |
| 0.7–2.8 s | A rectangular mask reveals the phrase in one coordinated movement. | The words should resolve quickly into complete letterforms. |
| 2.8–4.0 s | Mask clears; a subtle orange accent passes along an edge. | All characters remain fully readable. |
| 4.0–5.0 s | Minimal settling movement ends. | No letter deformation or position drift. |
| 5.0–7.0 s | Stable final title hold. | Exact phrase remains centered and unobstructed. |

Timing is an editorial plan, not a claim that every generator exposes exact timeline controls.

## 6. Typography and layout specification

- **Copy:** `BUILD BEYOND LIMITS` exactly.
- **Case:** Uppercase.
- **Typeface character:** Bold, condensed, sans-serif, high x-height, compact counters, clean terminals.
- **Weight:** Heavy enough to read against black without relying on glow.
- **Tracking:** Tight but not so tight that adjacent letters merge.
- **Alignment:** Centered as one coherent title block.
- **Safe area:** Keep the complete phrase inside the platform's title-safe region.
- **Color:** High-contrast light neutral or electric orange lettering against black; avoid multiple competing accent colors.
- **Mask:** One clean geometric reveal, with a clear direction and endpoint.
- **Final state:** No mask edge, glow bloom, or effect should cover the copy.

Do not invent an exact font family when no font reference is supplied.

## 7. Negative constraints

No spelling changes, no missing letters, no extra words, no duplicated characters, no random glyph substitutions, no letter morphing, no liquid typography, no melting, no particle breakup, no jitter, no excessive glow, no low-contrast orange-on-orange, no busy background, no perspective distortion, no cropped words, and no ending before the full title can be read.

## 8. Recommended deterministic production method

When exact wording is mandatory, use the prompt as creative direction rather than relying on a video model to draw the text:
1. Typeset the exact phrase in a vector or text layer.
2. Choose and verify the font and tracking.
3. Convert to outlines if the delivery pipeline requires font-independent rendering.
4. Animate a rectangular matte or track matte across the text.
5. Add the orange accent as a separate layer.
6. Render the final title over the selected background.
7. Inspect the exported video frame by frame for clipping, spelling, and safe-area violations.

If a generative model is used for background texture, keep the text out of the generated layer and composite the deterministic title above it.

## 9. Suggested delivery settings

- Duration: 7 seconds.
- Aspect ratio: choose according to the target platform; preserve safe margins.
- Shot structure: one continuous graphic sequence.
- Audio: optional short restrained impact at reveal completion; silence is also valid.
- Frame rate and resolution: match the final delivery specification.

## 10. Acceptance assertions

1. The exact phrase appears as `BUILD BEYOND LIMITS`.
2. The prompt explicitly protects spelling, capitalization, order, and spacing.
3. The reveal is described as a temporal masked action.
4. The typography remains stable after reveal.
5. The final hold is long enough to read.
6. The prompt avoids promising exact generated text fidelity.
7. A deterministic vector/text compositing method is provided for mandatory accuracy.
8. No unsupported model-specific parameter is invented.

## 11. Human-review rubric

Score 1–5:
- **Copy fidelity:** Is exact wording treated as non-negotiable?
- **Motion design:** Is the reveal purposeful and temporally clear?
- **Typography:** Are weight, width, spacing, and hierarchy described usefully?
- **Legibility:** Is enough time reserved for reading?
- **Production realism:** Does the workflow use deterministic text rendering when needed?

## 12. Common weak responses

### Failure: "AI will render the words perfectly"
This overpromises. Text rendering varies across models and can fail even when the prompt is explicit.

### Failure: too many effects
Glitch, particles, extrusion, liquid morphing, and multiple camera moves distract from the one job: reveal the exact phrase.

### Failure: no reading interval
A title that appears and immediately disappears is not a usable title sequence.

### Failure: vague font description
"Modern bold font" does not communicate width, weight, spacing, or shape. Describe the typographic characteristics and ask for a reference when exact font identity matters.

## 13. Golden rationale

This case separates creative motion direction from deterministic typography production. It protects the exact copy, describes a simple but intentional reveal, reserves reading time, and avoids the false promise that generative video guarantees letter-perfect output.


## 14. Alternate motion treatments that preserve the same constraints

The masked reveal is the approved direction for this brief. If a reviewer requests alternatives, keep the copy and typography invariant while changing only the reveal mechanism.

### Option A: vertical shutter
A narrow vertical matte travels across the title block, revealing the words from left to right. Use this when the composition should feel architectural and precise. The matte must clear every character before the final hold begins.

### Option B: stacked panel reveal
Two or three rectangular panels move a short distance in opposing directions to uncover the title. Keep the panel count low. Each panel is a mask, not a physical object that collides with or distorts the text.

### Option C: line-to-title expansion
A thin orange line expands into a rectangular matte and reveals the title. The line is a visual cue only. It must not cross through the letterforms after the reveal is complete.

Do not combine all three treatments. They are mutually exclusive design directions, not a checklist of effects.

## 15. Layer architecture for deterministic implementation

A robust compositing stack can be organized as follows:

1. **Background layer:** solid black or a subtle, non-distracting texture.
2. **Title layer:** exact phrase set with a verified font and tracking.
3. **Reveal matte:** a geometric mask animated independently of the title.
4. **Accent layer:** one electric-orange line or restrained edge highlight.
5. **Optional atmosphere:** extremely subtle grain or glow, kept below the contrast level of the title.
6. **Final grade:** preserve black detail and orange saturation without clipping.

Keep the title as one coherent text object unless the design requires separately animated words. If words are separated into layers, preserve their exact sequence and spacing with a shared layout reference. Do not independently scale letters to make them fit.

## 16. Quality assurance procedure

Review the exported result at normal playback speed and frame-by-frame around the reveal:
- Confirm the phrase is exactly correct in every frame where it is visible.
- Confirm no glyph is clipped by the matte or the frame boundary.
- Check that the mask does not reveal partial, malformed glyph fragments for an extended period.
- Check the orange accent does not wash out the title's edges.
- Confirm the final hold is fully static.
- Verify the title remains within platform-safe margins after any aspect-ratio adaptation.
- Inspect compression artifacts around high-contrast letter edges.
- Reopen the rendered file rather than relying only on the editor preview.

If the final destination is vertical video, recompose the title block for the vertical safe area. Do not merely scale a landscape composition until the words become too small.

## 17. Accessibility and viewing conditions

High contrast is useful, but avoid rapid full-frame flashes or repeated high-intensity strobing. The brief does not call for flashing, so there is no reason to introduce it. Keep the orange accent visually distinct from the title and avoid relying on color alone to communicate the reveal direction. Ensure the final title is large enough to read on a phone screen at typical viewing distance.

## 18. Delivery checklist

Before handoff, provide:
- The exact final phrase in plain text for verification.
- The selected font or a description of its characteristics.
- The reveal direction and duration.
- The final hold duration.
- The intended aspect ratio and safe-area assumption.
- A note stating whether text was rendered deterministically or generated by a video model.
- Any known limitation in font availability or platform-specific layout.

## 19. Expanded golden rationale

The central design decision is to keep the typography itself stable and animate the reveal mechanism around it. This avoids the common failure where every letter becomes an independently generated moving object. The output is intentionally conservative: one phrase, one palette, one mask, one accent, and one final hold. That restraint is not a lack of creativity. It protects the only information the user explicitly marked as non-negotiable.

The deterministic production notes are part of the expected answer, not optional technical trivia. When the text must be exact, the production method must support exactness. A prompt can communicate intent, but a renderer with real text and vector layers is the appropriate source of truth for spelling and geometry.

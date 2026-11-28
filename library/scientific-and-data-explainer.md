# Scientific and Data Explainer Motion

## 1. Purpose

Scientific, educational, and data-driven motion must make complex relationships understandable without sacrificing factual accuracy. The visual sequence should reveal the structure of an idea, not decorate unsupported claims.

## 2. Separate fact, interpretation, and illustration

Classify every important statement:
- **Fact:** supported by the source material.
- **Interpretation:** an explanation or conclusion drawn from facts.
- **Illustration:** a visual metaphor or simplification used to teach.
- **Unknown:** information not supplied or not established.

Do not let an illustrative animation appear to be direct observational evidence. Label metaphors when a viewer could mistake them for literal measurements or mechanisms.

## 3. Data integrity

Preserve:
- Values and units.
- Axis labels.
- Scale type.
- Category names.
- Dates and time ranges.
- Source attribution.
- Definitions and caveats.

Never invent missing values, units, uncertainty ranges, or causal relationships. If the input does not provide a unit, mark it unknown and request clarification only when it is necessary for the graphic.

## 4. Visual encoding

Map data to visual channels deliberately:
- Position for precise comparison.
- Length for magnitude.
- Area for quantities where the audience can compare areas reliably.
- Color for categories or status, with a legend.
- Shape for category distinctions.
- Motion for change over time or sequence.
- Annotation for explanation.

Avoid encoding several unrelated meanings in the same visual channel. Do not use color alone to distinguish important categories.

## 5. Narrative progression

A clear explainer often follows:
1. The question.
2. The context.
3. The evidence.
4. The relationship.
5. The implication.
6. The limitation or takeaway.

The order can change depending on whether the audience needs a result first or a process first. The source material determines what can honestly be claimed.

## 6. Chart animation

For chart transitions:
- Establish baseline and axes.
- Reveal data in a stable order.
- Keep scale and units visible.
- Avoid changing axis limits in ways that distort perceived magnitude.
- Use direct labels when a legend would be difficult to follow.
- Give important values a readable hold.
- Use consistent color mapping across scenes.

When bars or lines animate, explain whether they grow from zero, interpolate between time points, or reveal progressively. Do not animate data in a way that implies unprovided intermediate measurements.

## 7. Spatial and scientific models

When animating molecules, planets, mechanical parts, or biological systems:
- Distinguish simplified schematic models from scale-accurate models.
- State which dimensions are exaggerated for visibility.
- Preserve direction and relative relationships.
- Avoid adding invented components.
- Use labels and legends for non-obvious structures.

A beautiful simulation can still be misleading. Accuracy is part of the visual design.

## 8. Text and narration

Use one primary idea per screen. Separate voice-over from on-screen labels. Keep essential terms visible long enough to read. Define abbreviations and avoid dense paragraphs over moving imagery.

For exact wording, use deterministic text compositing rather than relying on generative text fidelity.

## 9. Uncertainty and limitations

Display uncertainty when it materially changes interpretation. Use ranges or caveats only when source data provides them. Do not imply statistical certainty from a single observation. If the source is incomplete, say so rather than filling the gap with confident visual storytelling.

## 10. Review checklist

- Are all figures and labels source-grounded?
- Are units and axes correct?
- Is the visual metaphor clearly distinguished from literal evidence?
- Is motion implying unsupported causality or intermediate values?
- Can the viewer follow the explanation without guessing?
- Are limitations and uncertainties represented honestly?
- Does the animation clarify the evidence rather than embellish it?

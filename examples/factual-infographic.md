# Production Example: Data-Faithful Animated Infographic

## 1. Production brief

**Project:** Monthly electricity-use explainer  
**Generation mode:** Motion-graphics implementation or AI-assisted visual generation  
**Duration target:** 18 seconds  
**Aspect ratio:** 16:9 master, with a 9:16 adaptation planned separately  
**Primary objective:** Explain a 12-month electricity-use trend without changing, inventing, or visually distorting the source data  
**Audience:** General audience  
**Tone:** Clear, neutral, modern, accessible

### User brief

> Turn my supplied table of monthly electricity consumption into a short animated infographic. Keep every month and value exact. Make the trend easy to understand. Do not invent missing numbers or imply a cause that is not in the data.

### Core rule

The source table is the authority. The visual treatment may simplify the reading experience, but it must not change the data, units, labels, scale, ordering, or meaning.

If the input table is not attached or the units are missing, ask for the missing source before creating a factual chart. Never fill gaps with plausible-looking values.

## 2. Data intake and validation

Before designing the animation, inspect the supplied table.

Record:

- Exact month labels and their order.
- Exact numeric values, including decimal precision.
- Unit of measurement.
- Whether values are measured, estimated, forecast, or normalized.
- Missing, suppressed, or invalid entries.
- Source and date of the dataset, if supplied.
- Any note that changes how the data should be interpreted.

### Data integrity table

| Check | Requirement | Failure response |
|---|---|---|
| Row count | Confirm the expected 12 monthly records | Stop and clarify if rows are missing |
| Month labels | Preserve exact source labels and order | Do not silently rename or reorder |
| Numeric values | Preserve exact values and precision | Do not round unless explicitly approved |
| Units | Use only the supplied unit | Ask if the unit is absent |
| Missing values | Preserve missingness honestly | Use a visible gap or note; never interpolate silently |
| Duplicates | Detect duplicate month labels | Ask which record is authoritative |
| Source notes | Preserve relevant qualifications | Include a readable source note |
| Derived values | Label calculations as derived | Document formula and rounding |

### Example data schema

This is a schema example, not real electricity data:

| month | consumption | unit | status |
|---|---:|---|---|
| Jan | source value | source unit | measured |
| Feb | source value | source unit | measured |
| Mar | source value | source unit | measured |

Do not copy the placeholder phrase “source value” into the final chart. Populate the chart only from the user's actual table.

## 3. Chart selection

For monthly consumption across one year, a line chart is usually suitable when the goal is to show change over time. A column chart is suitable when comparing discrete monthly totals. Select based on the question the audience needs to answer.

### Use a line chart when

- The main story is the direction and shape of change.
- Month-to-month continuity matters.
- The audience needs to see peaks, dips, and turning points.

### Use a column chart when

- Each month should read as a separate category.
- Comparing magnitudes is more important than emphasizing continuity.
- Bars remain legible at the target screen size.

### Avoid

- 3D charts that distort apparent magnitude.
- Dual axes without a clear and necessary reason.
- Truncated axes that exaggerate small differences.
- Decorative area fills that imply quantities not represented by the source.
- Color changes that encode categories not present in the data.
- Smoothing that invents intermediate values.

## 4. Visual system

### Composition

- Keep the chart as the primary visual object.
- Place the headline above the chart, not inside the data region.
- Put units near the axis label.
- Keep month labels aligned and readable.
- Reserve a separate area for source and methodology notes.
- Maintain enough whitespace so labels do not collide with the plotted values.

### Color and hierarchy

Use a restrained palette with sufficient contrast. If one month is highlighted, explain why it is highlighted. Do not imply that a color means “good,” “bad,” “renewable,” or “wasteful” unless the source defines that meaning.

Use:
1. Headline for the main finding.
2. Chart line or bars for the data.
3. Axis labels and units for interpretation.
4. Annotation for a meaningful peak or low point.
5. Source note for provenance.

### Accessibility

- Do not rely on color alone to distinguish values.
- Keep labels large enough for the delivery format.
- Maintain readable contrast.
- Avoid rapid flashing or distracting transitions.
- Provide a static chart or text summary when the animation is used in an accessibility-sensitive context.

## 5. Temporal plan

| Beat | Approximate interval | Visual action | Data rule |
|---|---:|---|---|
| Context | 0–2 s | Headline and unit appear | Use source wording |
| Axis build | 2–4 s | Chart frame and month axis reveal | Month order remains exact |
| Data reveal | 4–10 s | Line draws or columns rise month by month | Every plotted value maps to source data |
| Key observation | 10–14 s | One genuine peak, dip, or comparison is highlighted | Highlight only a fact supported by the table |
| Summary | 14–17 s | A neutral summary sentence appears | No causal claim without evidence |
| Source hold | 17–18 s | Chart and source note remain readable | No label or value disappears prematurely |

The intervals are a storyboard guide. If the dataset is dense or the audience needs more reading time, extend the duration instead of speeding up the labels.

## 6. Master creative prompt

### Copy-ready direction for a motion-graphics or video system

Create a clean, data-faithful animated infographic explaining the supplied 12-month electricity-consumption table. Treat the supplied table as the sole source of truth. Preserve every month label, numeric value, decimal precision, unit, and source qualification exactly as provided. Do not add, estimate, interpolate, smooth, round, reorder, or infer missing values.

Use a clear chart suited to monthly time-series comparison. Keep the chart as the main visual focus, with a readable headline, correctly labeled axes, visible units, consistent scale, and a restrained high-contrast visual system. Build the chart in a deliberate sequence: introduce the context, reveal the axis and month labels, animate each supplied value into the chart in chronological order, then highlight only a meaningful peak, low, or change that can be directly verified from the table.

Use calm, controlled motion that supports comprehension. Give each label enough time to be read. Keep the chart scale stable throughout the animation. If an annotation is used, connect it clearly to the relevant month and value. End with the complete chart, a short neutral observation based only on the data, and the supplied source note.

Do not use 3D perspective, distorted axes, misleading scale changes, decorative values, fictional labels, unsupported forecasts, or causal explanations that are not present in the source. Do not imply that a change was caused by weather, occupancy, equipment, pricing, or behavior unless the supplied data or accompanying evidence explicitly establishes that relationship.

## 7. Data-to-visual mapping contract

Every visual mark must have a traceable source.

| Visual element | Data source | Required validation |
|---|---|---|
| Month label | Source month field | Exact string match |
| Point or bar height | Source consumption value | Numeric equality before display formatting |
| Axis unit | Source unit | Exact unit match |
| Peak annotation | Maximum valid source value | Month and value must match source |
| Low annotation | Minimum valid source value | Month and value must match source |
| Trend statement | Ordered source values | Statement must be demonstrably true |
| Source note | Supplied provenance | Do not invent a source |

### Derived statements

A sentence such as “consumption increased from March to April” is valid only if the April value is greater than the March value and both values are present.

A sentence such as “consumption increased because more people stayed home” is not valid unless the source contains evidence for that cause.

If a percentage change is included, document the formula:

`percentage change = ((new value - old value) / old value) × 100`

Check that the denominator is non-zero and label the comparison period. Round only for display, retain the unrounded calculation internally, and state the rounding rule when precision matters.

## 8. Exact text and typography

Generative video systems may alter spelling, digits, punctuation, and alignment. If exact values and labels are mission-critical, render the chart and text with deterministic tools such as SVG, HTML/CSS, or a code-based motion system, then use AI generation only for supporting backgrounds or non-data visual elements.

Do not ask a generative model to invent or redraw the numbers and then treat the output as verified data.

For deterministic rendering:

- Store the source data separately from the visual component.
- Generate labels from the source fields.
- Keep formatting logic in one place.
- Use a fixed axis domain across all animation frames.
- Validate the rendered labels against the source table.
- Export a static frame for review before rendering the full animation.

## 9. Missing and uncertain data

When the table contains a missing month:

1. Preserve the month label if it exists in the source.
2. Leave the data point absent.
3. Show a visible gap or a clearly labeled missing-data marker.
4. Explain the gap in a note.
5. Do not draw a continuous line through the missing point unless the chart convention explicitly communicates the missing interval without implying a measured value.

When the unit is absent, stop and ask for it. A chart without a unit can be misleading even when every number is copied correctly.

When the source has conflicting values for the same month, do not choose one based on intuition. Ask which record is authoritative or display the conflict explicitly if that is the user's intended story.

## 10. Failure diagnosis

| Failure | Why it matters | Correction |
|---|---|---|
| A digit is changed | The chart becomes factually wrong | Render text and marks deterministically |
| Month order changes | The trend may be misrepresented | Lock the source ordering |
| Axis begins above zero | Magnitude differences may be exaggerated | Choose and disclose an appropriate axis domain |
| Missing point is connected | The animation implies an unobserved value | Show a gap or explicit missing marker |
| Chart animates with changing scale | Comparisons across time become unreliable | Lock the axis domain for the entire sequence |
| A causal headline appears | Correlation is presented as explanation | Replace with a neutral descriptive statement |
| Labels move too quickly | Audience cannot verify the chart | Slow the reveal and hold the complete chart |
| Color implies unsupported status | Viewers infer a category that does not exist | Use neutral encoding or define the category |
| Decorative numbers appear | Viewers may mistake them for data | Remove all non-source numeric labels |

## 11. Quality-control checklist

### Data

- [ ] Every source row is accounted for.
- [ ] Month labels match exactly.
- [ ] Every numeric value matches the source.
- [ ] Units are present and correct.
- [ ] Missing values remain visibly missing.
- [ ] Derived calculations have documented formulas.
- [ ] No unsupported causal claim appears.

### Chart

- [ ] Chart type matches the communication goal.
- [ ] Axis labels and scale are honest.
- [ ] Axis domain remains stable.
- [ ] No 3D distortion or decorative data marks.
- [ ] Highlights map to actual source values.

### Animation

- [ ] The audience can read each label.
- [ ] Data reveals in chronological order.
- [ ] The complete chart remains visible long enough.
- [ ] No axis or value changes during the final hold.
- [ ] The source note is readable.

### Delivery

- [ ] A static review frame has been checked.
- [ ] Text and numeric values have been compared against the source.
- [ ] The export has the requested aspect ratio and resolution.
- [ ] The final video and static chart use the same data version.

## 12. Delivery contract

Return:

1. A concise explanation of the selected chart type and why it fits.
2. The complete temporal storyboard.
3. The copy-ready creative prompt.
4. A data-to-visual mapping summary.
5. A list of missing or uncertain fields that block production.
6. A recommendation for deterministic text and chart rendering when exactness is required.
7. A factual QA checklist tied to the supplied source.

Do not claim the infographic is data-accurate until the rendered labels and marks have been checked against the source data. A well-written prompt is not a data-validation system.

## 13. Why this example is structured this way

Data graphics have a stricter correctness requirement than decorative motion. A visually attractive animation can still be wrong if it changes one digit, hides a missing value, distorts an axis, or invents a causal story.

This example therefore separates data intake, chart choice, visual design, timing, and factual validation. It also establishes a boundary between generative visuals and deterministic chart rendering. The animation may be expressive, but the numbers remain boringly exact. That is the entire point.

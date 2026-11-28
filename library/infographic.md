# Infographic and Explainer Motion: Production Handbook

This handbook covers motion design for educational, explanatory, and data-led content. Its priority is comprehension. Animation, visual polish, and cinematic treatment are useful only when they make the information easier to understand. Use this guide for process diagrams, geographic explainers, timelines, comparisons, data stories, scientific visuals, and social video explainers.

## Table of contents

1. Communication before decoration
2. Define the viewer's question
3. Information hierarchy
4. Choose the correct visual structure
5. Data integrity and visual encoding
6. Geographic and spatial explainers
7. Process and system diagrams
8. Typography, labels, and reading time
9. Motion as explanation
10. Scene and sequence planning
11. Accuracy boundaries for generative models
12. Prompt construction
13. Common failures and remedies
14. Production prompt patterns
15. Quality assurance

## 1. Communication before decoration

An infographic is successful when the viewer understands the intended message. It is not successful merely because it contains animated icons, gradients, particles, or a sophisticated camera move.

Start by writing the central takeaway in one sentence. Then identify the facts or stages needed to support it. Remove details that do not help answer the viewer's question. If the subject is complex, split it into multiple scenes instead of shrinking every label until nothing can be read.

The visual system should make relationships visible. A timeline communicates sequence. A comparison communicates difference. A map communicates location and spatial relationships. A process diagram communicates order and dependency. Choose a visual structure that matches the logic of the information.

## 2. Define the viewer's question

Before creating the layout, identify what the audience is trying to understand:
- What happened, and when?
- How does a process work?
- Where is something located?
- What is different between two options?
- How does one quantity change over time?
- Which components belong to a system?
- What causes a particular outcome?

The answer determines what should be emphasized. A chart should not be chosen simply because it looks familiar. A map should not be used when the information is not geographic. A process flow should not imply a causal relationship if the source only establishes chronology.

## 3. Information hierarchy

Use a clear hierarchy:
1. Main takeaway or headline.
2. Primary evidence or main visual.
3. Supporting labels and explanations.
4. Context, source, and caveats.

The main takeaway should be visible early. Supporting details can be introduced progressively. Keep labels close to the objects they describe. Use consistent typography, spacing, alignment, and connector styles.

Do not show every label at once if the viewer cannot process them. Reveal related information in groups and keep previously introduced information visible only when it remains useful.

## 4. Choose the correct visual structure

### Timeline
Use a timeline when order and duration matter. Define the direction, spacing logic, date labels, and event order. Do not imply equal time intervals if the spacing is not proportional.

### Process flow
Use a process flow when stages have a meaningful order. Connect each stage to the next and show decision branches explicitly. Do not add loops or dependencies that are not in the source.

### Comparison
Use a comparison when two or more entities share measurable attributes. Align baselines and use consistent scales. If the data units differ, do not place them on a misleading common axis.

### Map
Use a map when location or route matters. Preserve geographic relationships, labels, borders, and direction. Use verified map assets for exact geography.

### System diagram
Use a system diagram to show components and relationships. Distinguish direct connections, data flow, hierarchy, and feedback loops with consistent visual encoding.

### Chart
Choose chart type based on the data relationship. Bars support category comparisons; lines support trends over ordered intervals; scatter plots support relationships between numeric variables; pie charts are only appropriate for a small number of mutually exclusive parts of a whole. Do not invent a chart type that obscures the data.

## 5. Data integrity and visual encoding

Never invent values, units, labels, rankings, or sources. Preserve the supplied data exactly. If a value is missing, mark it as unavailable rather than estimating it. If the user supplies a dataset with ambiguous units or definitions, request clarification before producing a factual chart.

Use visual encoding consistently:
- Position is useful for precise comparison.
- Length is useful for magnitude.
- Area and volume are harder to compare accurately.
- Color can categorize, but should not be the only cue.
- Shape can distinguish groups.
- Motion can reveal order or change.

Keep axes, units, baselines, and scales honest. A truncated axis may exaggerate differences. A 3D chart may distort apparent magnitude. Use a 3D treatment only when it does not compromise comprehension.

## 6. Geographic and spatial explainers

Geographic visuals require verified geography. Do not ask a generative model to invent borders, place names, routes, coastlines, or relative positions when accuracy matters.

Use a verified map or GIS-derived base layer, then animate highlights, labels, paths, and camera movement over it. Keep labels attached to the correct locations. Distinguish between straight-line distance and road or travel routes. If a route is schematic rather than geographically exact, label it as schematic.

For a route animation, specify origin, destination, direction, and intermediate stops. Use a stable camera unless a zoom or pan has a clear purpose. Avoid decorative camera rotations that make geographic orientation difficult.

## 7. Process and system diagrams

A process diagram should make sequence and dependency explicit. Number stages when order matters. Use connectors that terminate at the correct nodes. Decision points should have clearly labeled branches. If multiple steps happen in parallel, show parallel lanes rather than forcing them into a single line.

For system diagrams, describe the relationship between components. A connector can mean data transfer, physical connection, dependency, or control. Do not use one arrow style for several different meanings unless the legend explains it.

When a process has many steps, group them into phases. Reveal one phase at a time and then show the complete system. This supports both local understanding and an overall mental model.

## 8. Typography, labels, and reading time

Text is part of the information, not decoration. Preserve exact wording, spelling, punctuation, and numerical values. Use a consistent type hierarchy and avoid placing labels over busy backgrounds.

Estimate reading time. A short headline can be shown briefly; a multi-line explanation needs a longer hold. Do not animate labels continuously while the viewer is expected to read them.

For exact text, consider rendering the text layer with deterministic tools after generating the background or visual elements. This is especially important for small labels, chart axes, dates, names, and legal or safety statements.

## 9. Motion as explanation

Motion should reveal relationships:
- A connector draws to show a relationship.
- A value changes to show a trend.
- A map highlight travels to show a route.
- A component separates to show internal structure.
- A timeline marker advances to show chronology.
- A process node activates to show the current stage.

Use motion in a clear order. Avoid simultaneous animation of unrelated elements. A moving camera should not make labels difficult to read. A chart should not change scale during an animated comparison unless the change is explicitly explained.

## 10. Scene and sequence planning

Break a complex explainer into scenes:
1. Hook: state the question or central claim.
2. Context: introduce the minimum background needed.
3. Explanation: reveal the main process, data, or relationship.
4. Evidence: show the supporting detail or source.
5. Synthesis: restate the key takeaway.
6. Closing: leave a clear final frame or call to action.

Each scene should have one primary job. Do not cram a full report into a single short clip. Use visual continuity between scenes through repeated color, shape, icon, or transition language.

## 11. Accuracy boundaries for generative models

Generative video systems can be useful for atmosphere, abstract transitions, illustrative scenes, and visual metaphors. They are less reliable for exact text, numerical data, precise maps, and complex diagrams. Assign tasks accordingly.

A robust workflow separates:
- Generative layer: mood, background, abstract motion, illustrative footage.
- Deterministic layer: labels, values, chart axes, maps, logos, diagrams, and exact symbols.
- Editorial layer: timing, transitions, captions, and final composition.

This hybrid workflow is often more reliable than asking one model to generate every layer perfectly.

## 12. Prompt construction

Structure an infographic prompt in this order:
1. Viewer question and main takeaway.
2. Visual structure: timeline, map, chart, process, comparison, or system.
3. Exact content and source data.
4. Reading order and hierarchy.
5. Layout, grid, palette, and typography.
6. Animation sequence and timing.
7. Final state and reading hold.
8. Accuracy constraints and any post-production requirements.

If source data is not supplied, do not invent it. Use clearly marked placeholders or ask for the missing source.

## 13. Common failures and remedies

| Failure | Cause | Remedy |
|---|---|---|
| Labels are incorrect | Text was delegated to video generation | Render exact text separately |
| Chart values drift | Model invented or changed data | Use deterministic chart rendering |
| Map is inaccurate | No verified geographic source | Use a real map asset |
| Viewer cannot follow order | All elements appear simultaneously | Reveal sequentially |
| Connectors point to wrong nodes | Relationships were not specified | Define node-to-node connections |
| Too much information | No hierarchy or scene breakdown | Split into phases and scenes |
| Visuals look polished but unclear | Decoration dominates content | Remove effects and strengthen hierarchy |
| Reading time is too short | No hold was specified | Add a stable reading interval |

## 14. Production prompt patterns

### A. Multi-stage process explainer

"Create a clean motion infographic explaining [PROCESS]. The central takeaway is [TAKEAWAY]. Arrange the [NUMBER] stages from left to right in the exact supplied order. Reveal each stage individually, then draw a connector to the next stage. Each stage contains the exact label [LABELS] and one simple icon representing [MEANING]. Use a consistent grid, restrained palette, readable typography, and clear spacing. Do not invent stages or change the order. End with the complete process visible together and hold for reading."

### B. Data trend visualization

"Create an animated [LINE/BAR] chart using only the supplied dataset. Preserve every value, label, unit, and category exactly. Use a clearly labeled axis and an honest scale beginning at [BASELINE]. Reveal the data in chronological order, keeping earlier values visible as the sequence develops. Use color only to distinguish [CATEGORIES]. Do not add estimated values, decorative data points, or unsupported annotations. Finish with the complete chart and a stable reading hold."

### C. Geographic route explainer

"Use the supplied verified map of [REGION] as the geographic base. Keep coastlines, borders, place names, and relative positions unchanged. Highlight the route from [ORIGIN] to [DESTINATION], passing through [STOPS] in the exact order. Animate the route line progressively along the verified path while labels remain anchored to their locations. Keep the map camera stable and use a restrained accent color. Do not invent roads, borders, labels, or shortcuts."

### D. System architecture explainer

"Show the supplied system as a clear component diagram. Arrange [COMPONENTS] into [LAYERS/GROUPS] and connect them using the supplied relationships. Use solid arrows for [RELATIONSHIP A] and dashed arrows for [RELATIONSHIP B], with a small legend. Reveal the system layer by layer, then activate the main data flow in the correct direction. Preserve all component names exactly. End with the full diagram visible and readable."

## 15. Quality assurance

Before delivery, verify:
- The central takeaway is explicit.
- The visual structure matches the information.
- Data and labels come from a source.
- Reading order is unambiguous.
- Animation reinforces the explanation.
- Maps and diagrams preserve factual relationships.
- Exact text can be rendered reliably.
- The final frame remains readable long enough.

If the explainer is confusing, simplify the information architecture before changing its visual style.
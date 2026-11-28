# Prompt Library Entry Schema

Use this structure when adding reusable prompt recipes to the MOTIONFORGE library. It keeps entries searchable, consistent, and useful to agents.

## Required fields

- **Title:** short, descriptive name.
- **Category:** one primary creative category.
- **Use cases:** the kind of work the pattern helps create.
- **Visual logic:** explain the underlying design or motion idea.
- **Prompt pattern:** complete reusable prompt with clearly marked placeholders.
- **Quality notes:** explain what to preserve, what to avoid, and how to adapt it.
- **Example:** at least one filled-in example for non-trivial patterns.

## Optional fields

- Duration range: only if the range is a creative recommendation or verified capability.
- Shot structure: single shot or multi-shot.
- Motion vocabulary: primary movement and rhythm.
- Camera behavior: framing and movement.
- Materials and lighting: when relevant.
- Audio direction: when relevant.
- Model notes: only when documented and dated.
- Related patterns: links to other library entries.

## Markdown template

```markdown
# [Pattern Name]

## Category
[Primary category]

## Use cases
[Where this pattern is useful]

## Visual logic
[Explain the visual system and why it works]

## Prompt pattern
[Complete copy-ready prompt with clear placeholders]

## Adaptation notes
[What to customize and what should remain consistent]

## Common failure modes
[Likely problems and targeted corrections]

## Filled example
[One complete example]
```

## Quality bar

Reject entries that:
- Are only a list of adjectives.
- Have no observable action or visual logic.
- Contain contradictory camera instructions.
- Depend on undocumented model-specific syntax.
- Copy protected prompts, scripts, or proprietary material.
- Duplicate an existing entry without adding a meaningful variation.

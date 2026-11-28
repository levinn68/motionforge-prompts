# Contributing to MOTIONFORGE

MOTIONFORGE is intended to be a durable creative knowledge base, not a pile of interchangeable adjective lists. Contributions should improve the quality, portability, clarity, or testability of prompts for AI video and motion graphics.

## Contribution principles

1. Add reusable knowledge, not one-off filler.
2. Explain why a technique works and when it is appropriate.
3. Keep creative intent separate from provider-specific syntax.
4. Do not claim a model supports a feature without a reliable source.
5. Preserve subject, spatial, and temporal continuity in examples.
6. Prefer a small number of well-developed examples over large collections of near-duplicates.
7. Respect copyright, licenses, privacy, and rights in reference material.

## Where content belongs

- `SKILL.md`: core workflow, decision rules, default output, and reference routing.
- `references/`: foundational concepts and detailed production methods.
- `library/`: reusable motion patterns and prompt recipes organized by creative discipline.
- `templates/`: blank structures users or agents can fill in.
- `evals/`: realistic test prompts and expected behaviors.

## Prompt recipe quality bar

A useful recipe should explain:
- Intended visual result and use case.
- Subject and environment.
- Composition and depth.
- Main action and temporal progression.
- Camera position and movement.
- Lighting, palette, and material behavior.
- Continuity requirements.
- Optional audio direction.
- Common failure modes and corrective constraints.
- At least one complete example prompt.

## Model-specific information

When adding model-specific guidance, include:
- Provider and exact model name.
- Task mode and relevant input type.
- Source URL or documentation reference.
- Date last checked.
- Which claims are documented versus observed experimentally.
- Known limitations and uncertainty.

Never turn a suggested parameter into a guaranteed control. Model capabilities change frequently.

## Writing conventions

- Use clear English in canonical reference files for broad agent interoperability; examples may include Indonesian user briefs.
- Use descriptive headings and tables where they improve scanning.
- Avoid unexplained jargon.
- Keep examples original.
- Use consistent terminology for shot, beat, subject, action, camera, transition, and end state.

## Validation checklist

Before submitting:
- Check Markdown formatting and links.
- Check that the prompt is temporally coherent.
- Check for contradictory camera or lighting instructions.
- Check text strings for exact spelling where applicable.
- Check model-specific claims against current documentation.
- Add or update an evaluation case if the change alters expected agent behavior.

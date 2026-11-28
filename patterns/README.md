# MOTIONFORGE Prompt Pattern Catalog

This directory contains structured, reusable prompt patterns. Each catalog entry includes intent, selection criteria, input requirements, protected invariants, temporal sequence, a copy-ready skeleton, a filled example, adaptation guidance, failure diagnosis, review checks, and a deterministic fallback.

## Current catalog

The canonical machine-readable catalog is [catalog.json](catalog.json), validated against [catalog.schema.json](catalog.schema.json).

| ID | Pattern | Main use |
|---|---|---|
| reveal.silhouette | Silhouette-to-Hero Reveal | Controlled subject reveal |
| product.feature-proof | Feature Demonstration | Product feature explanation |
| typography.exact-statement | Exact Kinetic Statement | Exact copy and typographic hierarchy |
| data.progressive-explainer | Progressive Data Explainer | Factual data storytelling |
| transition.occlusion-bridge | Occlusion Bridge Transition | Spatially motivated scene transition |
| morph.shape-correspondence | Shape Correspondence Morph | Traceable shape transformation |
| loop.seamless-orbit | Seamless Orbital Loop | Periodic orbital motion |
| assembly.modular-lockup | Modular Assembly Lockup | Component assembly and alignment |
| comparison.matched-before-after | Matched Before and After | Fair state comparison |
| atmosphere.layered-depth | Layered Atmospheric Depth | Depth and mood without loss of legibility |

## How to use an entry

1. Match the communication intent, not merely the visual effect name.
2. Check both use_when and avoid_when.
3. Gather required inputs and protect supplied assets, copy, and facts.
4. Adapt the sequence to the actual duration and aspect ratio.
5. Fill the skeleton with concrete subject, motion, camera, and end-state details.
6. Review the failure modes and acceptance checks.
7. Use the fallback for exact geometry, typography, timing, or data.

## Quality and evidence

Catalog entries are editorially structured patterns. They are not claims that a named video generator supports a specific behavior or will execute the prompt accurately. Model support must be verified independently. The catalog's quality level describes completeness of the pattern definition, not runtime performance.

## Adding a pattern

Use [the pattern system reference](../references/prompt-pattern-system.md). Keep IDs stable when the intent is unchanged. Increment revision for material prompt-logic changes. Add a new ID when the underlying communication problem is different. Every new pattern must include a filled example and actionable failure diagnosis.

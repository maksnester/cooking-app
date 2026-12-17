# ADR 0002: Store a Markdown-first recipe with its conversation

- Status: Accepted
- Date: 2026-12-10

## Context

The app needs useful rendering, follow-up edits, manual edits, and a saved list. The user prefers a direct Markdown editing experience. A title is enough for the Saved-list heading; a separate summary would duplicate the title, while separate ingredient/step fields would be awkward to keep synchronized with an editable Markdown body.

## Decision

Use an app-owned recipe JSON shape with required `title` and `markdown` fields. Define the field shape once in Zod, generate standard JSON Schema with `z.toJSONSchema()`, and check that result against Bedrock's supported subset. Use the same Zod shape to parse and validate the actual response before persisting; keep app-only limits in runtime validation if Bedrock cannot express them. The Markdown is canonical and contains ingredients, steps, and optional notes. The model returns this recipe shape, not database metadata. Persist the latest recipe with its ordered conversation; every successfully generated recipe appears in Saved automatically, with no explicit Save action. Include a future `schemaVersion` in the database record. User edits replace the canonical Markdown and are included in context for subsequent AI turns.

## Consequences

- The JSON Schema demonstrates structured output while Markdown keeps recipe content quick to read and edit.
- A complete recipe object is returned on follow-up, which is simpler for v1 than model-generated patches.
- The app must render Markdown safely and limit body length.
- Ingredient-level timers, recipe scaling, and shopping lists would benefit from a future migration to structured fields. Initial app version won't have these features.
- Persisting each message separately avoids growing one DynamoDB item without bound.

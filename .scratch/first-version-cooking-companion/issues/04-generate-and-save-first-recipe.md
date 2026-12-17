# 04 — Generate and save the first recipe

## Context

With authenticated identity established, add the first model-backed product path: an invited user submits a cooking request and receives a recipe saved with its initial conversation. Use the agreed authenticated HTTP API test seam with controlled Bedrock and persistence.

## Demo

An invited signed-in user submits a cooking prompt and sees a generated recipe appear in Saved.

## Acceptance criteria

- The create request uses the verified owner identity established by ticket 03.
- The create flow enforces cooking scope and configurable initial request limits.
- The backend calls Bedrock through a model-independent adapter; clients cannot choose the model ID or system prompt and never receive AWS credentials.
- A single strict Zod shape with required `title` and `content` fields is the source of truth. `content` contains Markdown text. Generated JSON Schema is checked against Bedrock's supported subset, and returned JSON is validated with the same Zod schema.
- A successful response persists the recipe and initial user/assistant messages under the authenticated owner and returns data for the client to show in Saved.
- Provider failures, refusals, and invalid model output return clear errors and do not persist a partial recipe.

## Blockers

- 03 — Add Cognito sign-in and authenticated API identity.

## Verification

At the authenticated HTTP API boundary, use controlled model and persistence behavior to verify successful creation, stored owner-scoped records, and failure cases for authorization, out-of-scope requests, provider failure, and invalid model output.

## Parent spec

[`docs/specs/first-version-cooking-companion.md`](../../../docs/specs/first-version-cooking-companion.md)

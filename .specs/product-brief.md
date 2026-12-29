# AI Cooking Companion — first-version brief

## Purpose

A learning project for exploring how an AI feature creates value, how structured model output works, and how a mobile app can make that output useful. It is not a commercial product.

## Intended first release

- iOS-first Expo / React Native app, developed and tested locally; no App Store or TestFlight release requirement.
- Small group of invited testers.
- Google sign-in through Cognito federation.
- A home screen with example prompt suggestions and a prompt field. Selecting a suggestion copies it into the field; it does not submit automatically.
- Recipe generation and follow-up chat for cooking-related requests.
- A recipe and its conversation are persisted automatically. Once a recipe is generated, it appears in Saved without an explicit Save action.
- Users can open a saved recipe, edit its Markdown body, and continue the conversation. Edits persist automatically.
- Node.js backend adds cooking scope and request limits, calls Amazon Bedrock, validates model output, and prevents clients from calling Bedrock directly.

## Product principles

- Help the user make a real meal from ingredients and constraints they provide.
- Keep model choice behind a backend adapter so the model can be changed without a mobile release.
- Treat model output as untrusted input: validate it against an app-owned schema before saving or rendering it.
- Keep data private per signed-in user.
- Prefer managed services and low operational overhead over infrastructure to administer.

## Proposed first-version flow

1. An invited tester signs in with Google.
2. User selects a prompt suggestion or types a cooking request.
3. Backend checks the request limit and sends the prompt plus bounded conversation context to Bedrock.
4. Backend validates the structured recipe response and returns it with an assistant message.
5. The conversation is persisted automatically; a generated recipe immediately appears in Saved.
6. Follow-up prompts update that recipe and its conversation.
7. User can edit the Markdown body; the edit is persisted and supplied as the current recipe on later turns.

## Out of scope for the first version

App Store/TestFlight release, payments, public recipe sharing, nutrition or health claims, grocery ordering, image generation, voice input, and additional sign-in providers.


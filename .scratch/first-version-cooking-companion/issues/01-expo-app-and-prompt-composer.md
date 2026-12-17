# 01 — Bootstrap the Expo app and build the prompt composer

## Context

The project is a local-development Expo / React Native TypeScript app. The home screen offers example cooking prompts and a prompt field. Choosing an example fills the field; it must not submit automatically. Expo Go supports local UI iteration; Google OAuth will require a custom development build later.

## Demo

Launch the app in Expo Go, choose an example prompt, and see it copied into the editable prompt field without being sent.

## Acceptance criteria

- A TypeScript Expo / React Native app starts locally in Expo Go.
- The project has a documented local start path that a fresh session can follow.
- No cloud credentials or secrets are required to launch the app.
- The home screen displays example prompt suggestions and a prompt field.
- Selecting a suggestion copies its text into the field and does not submit a request.

## Blockers

None.

## Verification

Start the app using the documented command, open it in Expo Go, and demonstrate selecting a suggestion and editing the filled prompt without submission.

## Parent spec

[`docs/specs/first-version-cooking-companion.md`](../../../docs/specs/first-version-cooking-companion.md)

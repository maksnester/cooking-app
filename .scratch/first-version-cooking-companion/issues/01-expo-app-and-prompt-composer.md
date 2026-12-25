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
- Inspiration suggestions are compact, horizontally scrollable pills.
- Selecting a suggestion copies its text into the field and focuses the prompt without submitting a request.
- The prompt field is editable and scrolls long text while focused; the send CTA stays visible above the keyboard.
- The rest of the home screen stays in the page scroll area while the keyboard is open. Dragging outside the input dismisses the keyboard and lets the user scroll the page.
- The send CTA is disabled for an empty or whitespace-only prompt. With text entered, it provides local “not connected yet” feedback; recipe generation is not part of this ticket.

## Blockers

None.

## Verification

Run `npm test` and `npm run typecheck`. Component tests cover visible suggestions, filling and focusing a prompt without a request, prompt editing, CTA disabled/enabled behavior, local CTA feedback, and the retained scrollable home content. Then start the app using the documented command and use Expo Go on iOS to check keyboard avoidance, long-text scrolling, and dragging outside the input to dismiss the keyboard; native keyboard geometry and gestures are not covered by the Vitest tests.

## UI interaction notes

- Selecting an inspiration pill fills and focuses the composer; it never submits the prompt.
- The first suggestion is intentionally long so long-text scrolling can be tried immediately.
- While the keyboard is open, the page scrolls to the composer without removing the rest of the home screen. The multiline input scrolls its own text; a drag outside it scrolls the page and dismisses the keyboard.
- The send arrow is disabled until the prompt contains non-whitespace text. It currently shows local feedback because recipe generation is implemented in a later ticket.

## Parent spec

[`docs/specs/first-version-cooking-companion.md`](../../../docs/specs/first-version-cooking-companion.md)

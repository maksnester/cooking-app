# 05 — Browse and edit saved recipes

## Context

Users can return to generated recipes, see their conversation, and edit the recipe title or canonical Markdown body. A manual edit is not a conversation message.

## Demo

Open Saved, view a recipe and its conversation, edit the title or body, leave the recipe, and reopen it with the edit intact.

## Acceptance criteria

- The API lists the authenticated user's recipes by most recent update and fetches one owned recipe with its ordered messages.
- The client has a Saved list and recipe detail view with the conversation.
- The owner can edit the title and `content`; `content` remains the canonical Markdown body.
- Edits persist automatically and update `updatedAt` without adding a chat message.
- A user cannot list, fetch, or edit another user's recipe or messages.

## Blockers

- 04 — Generate and save the first recipe.

## Verification

Use the authenticated HTTP API with controlled persistence to verify list, fetch, update, persistence after reopening, and cross-owner rejection. Demonstrate the client flow in Expo Go where supported.

## Parent spec

[`docs/specs/first-version-cooking-companion.md`](../../../docs/specs/first-version-cooking-companion.md)

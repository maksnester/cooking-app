# 06 — Continue a recipe conversation

## Context

A follow-up refines the same saved recipe. The current recipe, including manual edits, is authoritative context; only a bounded recent message window is sent to the model while the full transcript remains persisted.

## Demo

After editing a saved recipe, send a follow-up and see that same recipe updated along with the new conversation turns.

## Acceptance criteria

- The follow-up API reads the current recipe and recent ordered conversation history for the authenticated owner.
- It sends the edited current recipe and a bounded history window to Bedrock; stored history remains complete.
- On success, it appends the user and assistant messages and updates the existing recipe and its `updatedAt`.
- Concurrent updates do not silently overwrite a newer recipe.
- Per-user and global request limits, message/context/output bounds, and daily reset information are enforced and communicated.
- Provider, quota, refusal, and invalid-output failures return clear errors without partially appending a turn or silently replacing the current recipe.

## Blockers

- 05 — Browse and edit saved recipes.

## Verification

At the authenticated HTTP API seam, verify a follow-up uses the edited recipe, preserves full stored history while bounding model context, updates the same recipe on success, and leaves persisted state intact for quota/provider/validation failures.

## Parent spec

[`docs/specs/first-version-cooking-companion.md`](../../../docs/specs/first-version-cooking-companion.md)

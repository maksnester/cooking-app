# 03 — Add Cognito sign-in and authenticated API identity

## Context

Before connecting model interaction, the app needs Google sign-in through Cognito and a backend boundary that trusts only verified identities. The local sign-in flow uses a custom development build and callback scheme; Expo Go remains useful for UI iteration.

## Demo

An invited tester signs in with Google, the app receives a Cognito token, and the backend accepts the verified identity while rejecting missing, invalid, or non-allowlisted identities. No Bedrock call is made.

## Acceptance criteria

- The app completes Google federation through Cognito in a local custom development build and handles the callback.
- API requests use a Cognito access token; the backend verifies it at the API boundary.
- The authenticated owner identity is derived from the verified Cognito `sub`; a client-provided owner ID is never accepted as proof.
- The backend rejects unauthenticated or invalid-token requests and users outside the invite allowlist.
- No Bedrock interaction is part of this ticket.

## Blockers

- 01 — Bootstrap the Expo app and build the prompt composer.
- 02 — Prepare private-test AWS and Google sign-in configuration.

## Verification

Verify the sign-in flow in a local development build. At the HTTP API boundary, use valid, missing, invalid, and non-allowlisted identities to verify acceptance/rejection and server-derived ownership without invoking Bedrock.

## Parent spec

[`docs/specs/first-version-cooking-companion.md`](../../../docs/specs/first-version-cooking-companion.md)

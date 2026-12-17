# 02 — Prepare private-test AWS and Google sign-in configuration

## Owner task

Prepare the account-side choices and values needed for private testing. Coordinate with implementation so values are obtained after the corresponding resources exist.

## Demo

The private-test AWS account and Google federation prerequisites are ready, and required configuration values can be supplied securely to local development and deployment.

## Acceptance criteria

- Choose the AWS region and initial Bedrock model; confirm model access and current structured-output support in that region.
- Configure an AWS Budget alert and provide the account/region details needed by the implementation.
- Create or identify the Google OAuth client and securely provide its client ID and secret for Cognito federation setup.
- Once Cognito resources exist, provide the user pool, app client, issuer, and callback configuration values required by the app.
- Keep secret values out of source control and ticket text; provide them through a secure local configuration method agreed with the implementation.

## Blockers

None. Cognito-generated values may be supplied after the implementation creates the pool and app client.

## Verification

Confirm the selected model is enabled, the budget alert exists, and the needed configuration values are available through the agreed secure channel without appearing in Git.

## Parent spec

[`docs/specs/first-version-cooking-companion.md`](../../../docs/specs/first-version-cooking-companion.md)

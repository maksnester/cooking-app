# ADR 0001: Use an AWS serverless backend for v1

- Status: Accepted
- Date: 2026-12-10

## Context

The app needs a Node.js backend for Bedrock, sign-in, per-user request limits, private recipe history, and a small invited tester group. The project prioritizes learning and low ongoing cost over production-scale operations. The client is iOS-first and can begin with Simulator testing.

## Decision

Use API Gateway HTTP API, Node.js/TypeScript Lambda, Cognito User Pools with Google federation, DynamoDB, and Bedrock Converse. Keep the Bedrock model ID configurable behind an adapter. Use request/token quotas and an AWS Budget alert to control costs.

## Consequences

- No always-on application server or database administration.
- One provider for auth, compute, data, and model access.
- Managed identity and a consistent token format. Google federation needs an OAuth client and Cognito callback configuration; a local iOS Simulator development build supports the redirect flow.
- DynamoDB is non-relational and needs deliberate key design.
- Bedrock tokens and request limits remain metered. “Serverless” does not mean zero cost.
- Do not adopt an AWS-only constraint beyond the first version if a later learning goal benefits from another provider.

## Alternatives considered

- Cognito email OTP: the app can collect a code directly, but Cognito requires the Essentials tier and SES sender configuration, which adds setup and email costs.
- Supabase Auth + Postgres: an Expo-friendly email OTP flow and simpler relational data, but it introduces another provider, the default mail service only sends to project-team addresses and is limited to two messages per hour, and free projects may pause after low activity. Custom SMTP would be needed for invited testers.
- Run the backend locally: lowest spend during solo development, but testers cannot use it reliably without a tunnel and the developer's machine running.

Sources: [Supabase Auth email limits](https://supabase.com/docs/guides/auth/auth-smtp), [free project pausing](https://supabase.com/docs/guides/platform/free-project-pausing).

# First-version architecture

## Recommendation

Use a small AWS serverless backend and an Expo / React Native TypeScript client:

```text
iOS Simulator / Expo client
        │ Cognito JWT + HTTPS API requests
        ▼
API Gateway HTTP API → Node.js / TypeScript Lambda
                           ├─ verify Cognito JWT; enforce tester and usage limits
                           ├─ load/save recipes and messages in DynamoDB
                           └─ call Bedrock Converse with JSON Schema output
```

The mobile client never receives AWS credentials or calls Bedrock directly. A model ID is backend configuration, and the Bedrock adapter translates the app's model-independent recipe schema to the selected model's request format.

## Why AWS-native for the first pass

It keeps the API, authentication, persistence, and model access in one provider and has no server or provisioned database capacity sitting idle. Cognito and DynamoDB avoid custom auth and database administration. Current Cognito Lite/Essentials direct-user free tiers cover up to 10,000 monthly active users, and Lambda has a monthly free allowance. API Gateway's free allowance is time-limited for eligible new accounts. Actual cost depends on account eligibility, region, logging, and usage; Bedrock generation is the main variable cost to watch.

Do not assume all AWS activity is free. Pick one supported Bedrock model, set maximum input and output tokens, add per-user daily limits and an overall app request ceiling, and set a budget alert before inviting testers. Keep the tester allowlist small. Recheck current model support and pricing when selecting the initial model.

AWS sources: [Cognito pricing](https://aws.amazon.com/cognito/pricing/), [DynamoDB pricing](https://aws.amazon.com/dynamodb/pricing/), [Lambda pricing](https://aws.amazon.com/lambda/pricing/), [API Gateway pricing](https://aws.amazon.com/api-gateway/pricing/), [SES pricing](https://aws.amazon.com/ses/pricing/).

## Authentication

Use Cognito User Pools with Google federation. Amplify Auth's `signInWithRedirect({ provider: "Google" })` opens the provider flow and returns a Cognito token to the app. Register the Google OAuth client and configure Cognito's provider and callback settings. For a small private group, check the verified identity against an invite allowlist; derive `ownerId` from the verified Cognito `sub`, never from request JSON.

Google OAuth works in the iOS Simulator when the app runs as a local development build. Expo Go is the constrained environment: it cannot use the native Google sign-in package or a custom app scheme. This local Simulator workflow does not require a paid Apple Developer membership. Real-device TestFlight distribution remains a possible later milestone and currently requires Apple Developer Program membership at USD $99/year.

Email OTP remains an alternative if the in-app code-entry experience is preferred. With Cognito, it requires the Essentials (or Plus) feature tier and Amazon SES configuration; SES delivery may add cost and setup work.

Sources: [Cognito Google provider setup](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-social-idp-google.html), [Amplify React Native external sign-in](https://docs.amplify.aws/react-native/frontend/auth/sign-in/), [Expo Google authentication](https://docs.expo.dev/guides/google-authentication/), [Expo OAuth and development builds](https://docs.expo.dev/guides/authentication/), [Cognito email OTP requirements](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-sign-in-feature-plans.html), [Apple Developer Program](https://developer.apple.com/programs/).

## Persistence

Start with one DynamoDB table and on-demand capacity to avoid sizing idle capacity. Use an access-pattern-first key design documented alongside infrastructure code. Recipe conversations and messages are persisted under the authenticated owner. The primary access patterns are: list that user's recipes by recent update; fetch one owned recipe; list its messages in order; update the recipe after a successful model turn. Keep the design simple and add a secondary index only if the chosen key layout requires it.

Keep messages as separate items instead of an ever-growing message array inside the recipe. The recipe item's `title` and `markdown` are the current canonical version; ordered messages are the history. Use conditional writes where needed so concurrent requests do not silently overwrite a newer recipe.

## Bedrock request path

The source of truth is one strict Zod object in the Node.js backend, with `title` and `markdown` fields. Call Zod 4's `z.toJSONSchema()` to generate standard JSON Schema from it, then pass the result through a small Bedrock compatibility check before sending it to Converse. That check should reject unsupported keywords rather than maintain another hand-written field list. The current basic object/string shape converts directly; if the recipe schema later adds constraints Bedrock doesn't support (such as `minLength` or `maxLength`), keep those as runtime-only app checks. After a successful response, parse its JSON and run `safeParse` with the same Zod schema before saving or returning it. This catches incomplete or incompatible responses without duplicating the field definitions. Read chat history from persistence, append the new user message, and include the current recipe in model context. Return a clear refusal or retryable error if the request is outside cooking scope, the provider fails, or parsing/validation fails.

The system prompt is guidance, not a security boundary. Enforce topic handling, prompt length, token limits, authenticated ownership, tester access, and quotas in backend code. Never allow a client to select arbitrary Bedrock model IDs or system prompts.

Sources: [Zod's `z.toJSONSchema()`](https://zod.dev/json-schema?id=ztojsonschema), [Bedrock structured outputs and its supported JSON Schema subset](https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html).

## Request controls

- Verify the Cognito access token at the API boundary.
- Enforce per-user daily generation and follow-up caps plus a global app ceiling.
- Limit prompt length, conversation context, and output tokens.
- Configure the model ID and temperature server-side.
- Store usage counters with a date boundary; do not rely on the system prompt to control use or cost.
- Configure an AWS Budget alert; it signals spend but is not an application request limiter.

Suggested private-test defaults: at most 20 model calls per user per day, 100 calls across all testers per day, a 2,000-character user message, and an output cap around 1,600 tokens. Keep these limits configurable. Preserve the full transcript in the database, but send only a bounded recent message window plus the current recipe to control input tokens. The UI should explain the daily reset time when a limit is reached.

## Development and testing

Use Expo / React Native with TypeScript. Configure a development build with a custom app scheme for the Cognito OAuth callback, then run it in the iOS Simulator. Expo Go can still be used for UI iteration without sign-in. No App Store publishing is needed. 

## Explicit tradeoffs

- DynamoDB is managed and low-ops, but it requires thinking in access patterns rather than SQL joins.
- Google federation needs an OAuth client and callback configuration; a Simulator development build supports this flow.
- Simulator testing avoids Apple program fees, but is less convenient for a group than TestFlight (requires Apple Developer Program membership ($99/year) so it's out of consideration).
- Markdown is quick to author and edit, but ingredient-level interactions such as timers and shopping lists require a later structured schema.

# Glossary

| Term | Meaning in this project |
|---|---|
| Recipe | A generated cooking result with a title and a Markdown body, stored with its conversation. |
| Saved recipe | Any recipe successfully generated for the signed-in user; it appears in Saved automatically and includes its conversation history. |
| Conversation | Ordered user and assistant messages associated with a recipe. |
| Structured output | Model output constrained to a machine-readable shape, then validated again by the backend. |
| Recipe schema | The app-owned contract for the model's recipe fields, independent of a particular Bedrock model. |
| Owner | The authenticated user whose ID is attached to a recipe and its messages. |
| Email OTP | A one-time code sent to the user's email to confirm sign-up or sign in without a password. |
| Follow-up | A user message that asks to change or clarify the current recipe while retaining the conversation context. |

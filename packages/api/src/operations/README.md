# GraphQL operations

Put each feature's operations in its own folder: `src/operations/<feature>/*.graphql`
(for example `auth/Login.graphql`, `explore/SearchListing.graphql`).

Start from the native apps' operations and dedupe them:

- Android: `app/src/main/graphql/com/airhomestays/app/*.graphql`
- iOS: `App/GrpahQL_Query/*.graphql`

Then run `pnpm --filter @airhomestays/api codegen` and import the typed
documents from `src/generated`.

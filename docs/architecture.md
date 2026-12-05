# Architecture

## Packages and dependency rules

```
apps/mobile ──► packages/app/features/<f> ──► packages/ui
     │                    │                ├► packages/core
     │                    │                ├► packages/api
     │                    │                └► packages/i18n
     └──────────────► ui, api, i18n (app wiring only)
```

| Package              | Owns                                                                                 | Must not                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `apps/mobile`        | Routes in `src/app`, providers, env, the single API client instance                  | Hold business logic or feature UI. Route files render a screen from a feature and pass params. |
| `@airhomestays/app`  | `features/<name>/`: screens, feature components, TanStack Query hooks, feature tests | Import another feature (checked by `pnpm lint:boundaries`)                                     |
| `@airhomestays/ui`   | Tokens (`src/tokens.ts`), Tailwind preset, shared components                         | Know about the API or any feature                                                              |
| `@airhomestays/core` | Pure TypeScript rules: money, dates, validation, formatting                          | Import React, React Native or do I/O                                                           |
| `@airhomestays/api`  | GraphQL client, error types, codegen, `src/operations/<feature>/*.graphql`           | Hold UI or React state                                                                         |
| `@airhomestays/i18n` | i18next setup, locale files, language helpers                                        | Hold feature logic                                                                             |

Packages export TypeScript source directly (no build step). Metro, Jest and
Next.js compile them. Import packages by their entry point
(`@airhomestays/ui`), never by `src/` paths; ESLint enforces this.

## Routing

Expo Router, file based, in `apps/mobile/src/app`:

- `(auth)/`: signed-out flow
- `(guest)/`: guest tabs (Explore, Saved, Trips, Inbox, Profile)
- `(host)/`: host tabs (Listings, Calendar, Reservations, Inbox, Profile)

These match the native apps. The guest/host switch is app state, not a
separate app.

## Data

The API is GraphQL (`https://www.airhomestays.com/api/graphql`) plus a few
REST endpoints for uploads and Razorpay orders.

1. Pull the schema: `pnpm --filter @airhomestays/api schema:pull` (writes `packages/api/schema.graphql`; commit it). If the live API has introspection turned off, convert the Android app's `schema.json` instead. It is an old Apollo export, so fields without `args` and object types without `interfaces` need empty arrays added before `graphql`'s `buildClientSchema` accepts it.
2. Add operations under `packages/api/src/operations/<feature>/`.
3. Generate types: `pnpm --filter @airhomestays/api codegen` (writes `src/generated/`).
4. In the feature, wrap each operation in a TanStack Query hook that calls the app's client.

`createGraphQLClient` sends the session token in the `auth` header, the
same as the native apps. It throws:

- `GraphQLRequestError` for GraphQL errors
- `NetworkError` for failed requests and non-2xx responses
- `AuthExpiredError` when the session has expired; it also calls `onAuthExpired` so the app can sign out in one place

Today the API does not signal expiry in a standard way (the native apps treat
a `status: 500` field as expired). Pass `isAuthExpired` until the API returns
`UNAUTHENTICATED` or HTTP 401; see the API changes in the migration guide.

## State

- Server state: TanStack Query only. Do not copy server data into other stores.
- Client state (session, guest/host mode, currency, language): add Zustand when the Auth feature needs it. The session token goes in `expo-secure-store`, never AsyncStorage.

## Styling

NativeWind 4 with Tailwind CSS 3. The preset in
`packages/ui/tailwind-preset.js` holds the brand colors and fonts taken from
the native apps: primary `#1296c8`, accent `#e21a20`, and Be Vietnam Pro.
Use `dark:` variants for dark mode; iOS and Android follow the system
appearance. Keep `src/tokens.ts` and the preset in sync.

Any workspace package with `className` styling needs `nativewind` and
`react-native-css-interop` (exactly the version NativeWind uses) as
dependencies, because pnpm installs are isolated and NativeWind's Babel
transform imports the interop from each file's package.

## Testing

| Layer                  | Tool                            | Where                                                         |
| ---------------------- | ------------------------------- | ------------------------------------------------------------- |
| Pure logic             | Jest                            | `packages/core/src/__tests__`                                 |
| API client and hooks   | Jest + MSW                      | `packages/api/src/__tests__`, feature `__tests__`             |
| Components and screens | React Native Testing Library 14 | `*-test.tsx` next to the code                                 |
| End to end             | Maestro                         | `.maestro/*.yaml`, run against a development or preview build |

RNTL 14 is async: `await render(...)` and `await fireEvent.press(...)`.
MSW ships ESM, so a package whose tests use it needs the `.mjs` transform in
`packages/api/jest.config.js`.

## Native code

The app uses Continuous Native Generation: `ios/` and `android/` are
generated by `expo prebuild` and are git-ignored. Configure native behaviour
in `app.config.ts` and config plugins, never by editing generated projects.

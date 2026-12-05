# Airhomestays

Monorepo for the Airhomestays React Native app, which replaces the native
Android (`Airhomestays-tech/Android-Code`) and iOS (`Airhomestays-tech/ios`)
apps. Features move over one at a time; see [docs/migration](docs/migration/README.md).
The GraphQL API lives in its own repository.

## Stack

| Area    | Choice                                                                          |
| ------- | ------------------------------------------------------------------------------- |
| App     | Expo SDK 58, React Native 0.88 (New Architecture), React 19.3, Expo Router      |
| Styling | NativeWind 4 (Tailwind CSS 3) with a shared preset in `@airhomestays/ui`        |
| Data    | GraphQL with graphql-codegen typed documents, TanStack Query                    |
| i18n    | i18next, 7 languages (en, es, fr, it, pt, he, ar), RTL for he and ar            |
| Tests   | Jest (jest-expo), React Native Testing Library 14, MSW, Maestro                 |
| Tooling | pnpm 10 workspaces, Turborepo 2, TypeScript 6 strict, ESLint 9, Prettier, husky |
| Builds  | EAS Build (development, preview, production profiles)                           |

## Layout

```
apps/
  mobile/            Expo app: routes (src/app) and app wiring only
  web/               Next.js placeholder, kept for a later web client
packages/
  api/               GraphQL client, codegen config, operations per feature
  app/features/      one folder per migrated feature (screens, hooks, tests)
  core/              pure business logic with unit tests
  i18n/              i18next setup, locales, language helpers
  ui/                design tokens, Tailwind preset, base components
configs/             shared eslint, prettier and tsconfig
docs/                architecture and migration guides
scripts/             repo checks (feature boundaries)
```

More detail in [docs/architecture.md](docs/architecture.md).

## Requirements

- Node 24 or later (`.nvmrc`)
- pnpm 10 (`corepack enable`, or `npm i -g pnpm@10`)
- For native runs: Xcode with an iOS simulator, and/or Android Studio with an emulator
- An Expo account for EAS builds

## Setup

```bash
pnpm install
cp apps/mobile/.env.example apps/mobile/.env.local
```

## Commands

| Command                                       | What it does                                                                |
| --------------------------------------------- | --------------------------------------------------------------------------- |
| `pnpm mobile`                                 | Start the Expo dev server                                                   |
| `pnpm --filter @airhomestays/mobile ios`      | Build and run a development build on the iOS simulator                      |
| `pnpm --filter @airhomestays/mobile android`  | Build and run a development build on an Android emulator                    |
| `pnpm web`                                    | Start the Next.js placeholder on http://localhost:3005                      |
| `pnpm lint`                                   | ESLint in every package, the feature boundary check and the workspace check |
| `pnpm typecheck`                              | TypeScript in every package                                                 |
| `pnpm test`                                   | Jest in every package and the script tests                                  |
| `pnpm format` / `pnpm format:fix`             | Check or apply Prettier                                                     |
| `pnpm --filter @airhomestays/api schema:pull` | Pull the GraphQL schema from the API                                        |
| `pnpm --filter @airhomestays/api codegen`     | Generate typed documents from `.graphql` operations                         |

The app uses native modules, so run it in a development build, not Expo Go.

## Environments and builds

`APP_ENV` picks the app identity in `apps/mobile/app.config.ts`:

| `APP_ENV`     | Name                   | Bundle ID / package                             |
| ------------- | ---------------------- | ----------------------------------------------- |
| `development` | Airhomestays (Dev)     | `com.airhomestays.app.dev`                      |
| `preview`     | Airhomestays (Preview) | `com.airhomestays.app.preview`                  |
| `production`  | Airhomestays           | `com.airhomestays.app` (the current store apps) |

EAS profiles in `apps/mobile/eas.json` set `APP_ENV`. Before the first build:

1. `npx eas-cli@latest init` in `apps/mobile`, then set `EAS_PROJECT_ID` as an EAS environment variable (it is read by `app.config.ts`).
2. Versions are managed remotely by EAS (`appVersionSource: remote`). Before the first production build, set the Android version code above the current store build (9) and the iOS build number with `npx eas-cli@latest build:version:set`.
3. Keep secrets in EAS environment variables. Only `EXPO_PUBLIC_*` values reach the app bundle, so never put secrets in them.

```bash
cd apps/mobile
npx eas-cli@latest build --profile development --platform ios
npx eas-cli@latest build --profile preview --platform android
```

## CI

`.github/workflows/ci.yml` runs on every pull request and on `main`:
format, lint, typecheck and tests; `expo-doctor` plus an iOS and Android
JavaScript bundle; and the web build.

## Contributing

Read [docs/migration/README.md](docs/migration/README.md) before starting a
feature. Branch from `main`, keep pull requests to one feature or one part of
one, and include tests.

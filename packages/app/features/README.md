# Features

One folder per migrated feature. Copy `_template/` to start a new one:

```bash
cp -R packages/app/features/_template packages/app/features/auth
```

Each feature folder holds:

| Folder        | What goes in it                                                                              |
| ------------- | -------------------------------------------------------------------------------------------- |
| `screens/`    | Screen components. Routes in `apps/mobile/src/app` import these and stay thin.               |
| `components/` | Components used only by this feature. Shared ones move to `@airhomestays/ui`.                |
| `hooks/`      | TanStack Query hooks that call `@airhomestays/api` operations, plus feature state.           |
| `__tests__/`  | Component tests (`*-test.tsx`) with React Native Testing Library and MSW.                    |
| `index.ts`    | The feature's public API. Apps import only from here: `@airhomestays/app/features/<name>`.   |
| `README.md`   | Parity checklist against the native apps (copied from `docs/migration/feature-template.md`). |

Rules (checked by `pnpm lint:boundaries`):

- A feature never imports another feature. Move shared code to `ui`, `core`, `api` or `i18n`.
- Pure logic (prices, dates, validation) goes in `@airhomestays/core` with unit tests, not in screens.
- Strings go in `@airhomestays/i18n` under the feature's key, in all seven languages.

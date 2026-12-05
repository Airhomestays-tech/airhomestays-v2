# Feature: <name> (F<n>)

Copy this file to `packages/app/features/<name>/README.md` and keep it up to
date while you migrate the feature.

## Native sources

- Android: `app/src/main/java/com/airhomestays/app/...`
- iOS: `App/Controllers/...`
- GraphQL operations: Android `app/src/main/graphql/...`, iOS `App/GrpahQL_Query/...`

## Differences between Android and iOS

| Behaviour | Android | iOS | We chose | Why |
| --------- | ------- | --- | -------- | --- |
|           |         |     |          |     |

## Parity checklist

### Screens

| Screen | Route | Loading | Empty | Error | Light/dark | RTL | Android checked | iOS checked |
| ------ | ----- | ------- | ----- | ----- | ---------- | --- | --------------- | ----------- |
|        |       | [ ]     | [ ]   | [ ]   | [ ]        | [ ] | [ ]             | [ ]         |

### Operations

| Operation | File in `packages/api/src/operations/<name>/` | Hook | Error handling tested |
| --------- | --------------------------------------------- | ---- | --------------------- |
|           |                                               |      | [ ]                   |

### Rules moved to `@airhomestays/core`

| Rule | Native source | Unit tests |
| ---- | ------------- | ---------- |
|      |               | [ ]        |

### Other

- [ ] Strings added in en, es, fr, it, pt, he, ar
- [ ] Analytics and crash reporting hooks (if the native app had any)
- [ ] Deep links and push routes for this feature
- [ ] Maestro flow `.maestro/<name>.yaml`
- [ ] Not ported (with reason):

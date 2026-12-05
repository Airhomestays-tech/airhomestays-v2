# Migration guide: native apps to React Native

## What we are migrating

Both native apps are the same product: the RentALL "Airbnb clone" v3.7
white-label app, rebranded as Airhomestays. They share one GraphQL API, one
schema, the same features, the same bundle ID (`com.airhomestays.app`) and
the same guest and host tab layouts. There is one feature list to rebuild,
not two.

|                 | Android (`Android-Code`, branch `Airhome`)               | iOS (`ios`, branch `main`)                            |
| --------------- | -------------------------------------------------------- | ----------------------------------------------------- |
| Language and UI | Kotlin, XML Views, MVVM + Dagger                         | Swift, UIKit + XIBs, MVC                              |
| Size            | ~69k LOC                                                 | ~129k LOC (31k generated)                             |
| API             | Apollo 3, `app/src/main/graphql/**/*.graphql` (33 files) | Apollo 0.10, `App/GrpahQL_Query/*.graphql` (49 files) |
| Tests           | None                                                     | None                                                  |

Neither native app has real tests, so behaviour is specified by the native
code and by checking both apps side by side.

## Decisions

- **Greenfield, ship at parity.** The native apps stay live and frozen (bug fixes only). The React Native app replaces both in one store release, as an update with the same bundle ID and signing.
- **Keep the current look:** same colors, Be Vietnam Pro, same flows, light and dark. Redesign comes later.
- **Launch scope for payments and login:** Razorpay for payments. Email/password, Google, Apple and phone OTP for login. PayPal, Stripe card checkout and Facebook login are not ported.
- **One forced re-login at cutover.** The app does not read the native apps' stored sessions.
- **Small API changes are allowed**, as separate pull requests in the API repo (see below).

## Features and order

Migrate in this order. Each feature lands in `packages/app/features/<name>/`
with routes in `apps/mobile/src/app`.

| #   | Feature                        | Android source                                  | iOS source                                                                         | Notes                                                                                                                                                                                                                                                                            |
| --- | ------------------------------ | ----------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1  | Auth                           | `ui/auth`, `ui/splash`, `ui/entry`              | `WelcomePage`, `LoginPage`, `SignUpPage`, `ForgotPasswordPage`, `SocialSigninPage` | Email signup and login (name, email, password, date of birth), forgot and reset password via deep link, email verification, Google, Apple (iOS). Phone OTP login is new and needs API change A3. Session token in SecureStore. Force-update check (`getApplicationVersionInfo`). |
| F2  | Explore and search             | `ui/explore`                                    | `ExplorePage`, `SearchPage`, `MoreFilterPage`, `FloatMapPage`                      | Results list, banners, popular locations, filters (price range, room type, amenities), Places autocomplete, date range picker, guest picker, map with price markers and the custom map style.                                                                                    |
| F3  | Listing detail                 | `ui/listing`                                    | `ProductDetailPage/UpdatedViewListing`                                             | Photo gallery, amenities, rules, cancellation policy, reviews, map, host profile, similar listings, share, report, contact host, price breakdown (`getBillingCalculation`).                                                                                                      |
| F4  | Wishlist                       | `ui/saved`                                      | `SavedPAge`                                                                        | Wishlist groups: create, rename, delete, add and remove listings.                                                                                                                                                                                                                |
| F5  | Booking and Razorpay           | `ui/booking`, `ui/payment`                      | `RequestbookVC`, `PaymentSelectionPage`                                            | Request to book and instant book, Razorpay checkout. Needs API change A1 first.                                                                                                                                                                                                  |
| F6  | Trips and reservations         | `ui/trips`, `ui/reservation`, `ui/cancellation` | `TripsPage`, `BookingItenaryVC`, `ReceiptVC`                                       | Upcoming and past trips, itinerary, receipt, cancellation with refund preview.                                                                                                                                                                                                   |
| F7  | Inbox and chat                 | `ui/inbox`, `ui/host/hostInbox`                 | `InboxPage`                                                                        | Threads, chat (both apps poll; use TanStack Query `refetchInterval`), unread badge, phone number masking (`util/ChatMaskingUtil.kt`), host pre-approve and decline, push with inline reply (needs A4).                                                                           |
| F8  | Profile and settings           | `ui/profile`, `ui/user_profile`                 | `TripsProfilePage`, `Verifications`                                                | Edit profile and photo upload, phone verification, currency, language, theme, change password, delete account, reviews, feedback, static pages, public profile.                                                                                                                  |
| F9  | Host listings                  | `ui/host`, `host/photoUpload`                   | `HostListingVC`                                                                    | Become a host, three-step listing wizard, photos, publish, submit for verification, manage listings. The largest feature (~18k LOC in each app); split it into several pull requests.                                                                                            |
| F10 | Host calendar and reservations | `host/calendar`, `ui/host` (trips list)         | `HostCalendarVC`, `HostProgressVC`                                                 | Availability, blocked dates, special prices, reservations, approve and decline.                                                                                                                                                                                                  |
| F11 | Host payouts                   | `host/payout`                                   | `PayoutPreference`                                                                 | Not decided: Stripe Connect and PayPal payouts are out of launch scope. Decide before starting F11 whether hosts set up payouts on the website or the app gets a bank-only payout screen.                                                                                        |

App-wide pieces that the first features build as they need them: Zustand
session store, push notifications (`expo-notifications`), crash reporting,
deep links (`www.airhomestays.com`: `/password/verification`, `/room`,
`/user/verification`, `/review`), and the RTL reload for Arabic and Hebrew.

## How to migrate one feature

1. **Inventory.** Copy [feature-template.md](feature-template.md) into the feature folder's `README.md`. List every screen, state (loading, empty, error), operation and rule from both native apps. Where the apps differ, pick one behaviour and write down why.
2. **API.** Copy the feature's operations into `packages/api/src/operations/<feature>/`, dedupe the Android and iOS versions, run codegen.
3. **Rules.** Port pure logic (prices, currency, dates, validation) to `packages/core` with unit tests first.
4. **Screens.** Build screens, components and query hooks in `packages/app/features/<feature>/`. Use `@airhomestays/ui` components; add new shared ones there. Add strings to `@airhomestays/i18n` in all seven languages (source text is in Android `res/values*/strings.xml` and iOS `App/LanguageSupport/*.json`).
5. **Routes.** Add thin route files in `apps/mobile/src/app`.
6. **Tests.** Component tests with RNTL and MSW for each screen, covering error and empty states. One Maestro flow in `.maestro/` for the main path.
7. **Check by hand.** Run the feature on an iOS and an Android device or simulator next to both native apps. Check light and dark mode, RTL (Arabic), small screens and slow network.
8. **Pull request.** One feature, or one part of a large one, per pull request. Tick the parity checklist.

### Definition of done

- Every item in the feature's parity checklist is done or has a written reason.
- `pnpm lint`, `pnpm typecheck` and `pnpm test` pass, and the Maestro flow passes on a development build.
- Strings exist in all seven languages.
- Checked by hand on iOS and Android.

## API changes (API repo, separate pull requests)

| Id  | Needed before | Change                                                                                                                                                                                               |
| --- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1  | F5            | Razorpay: the server creates the order with the secret key and checks the payment signature before `createReservation` or `confirmReservation` succeed.                                              |
| A2  | F1            | An expired or invalid token returns `extensions.code: UNAUTHENTICATED` or HTTP 401, not a generic `status: 500`. Then remove the custom `isAuthExpired` from the app.                                |
| A3  | F1            | OTP login: mutations to request a code for a phone number and to verify the code and return a `userToken`, with rate limits and code expiry. Today OTP only verifies a phone on an existing account. |
| A4  | F7            | Push payloads carry a `screenType` and ids. iOS routes notifications by matching English title text today.                                                                                           |

## Do not port

- PayPal checkout and Stripe card checkout
- Facebook login (a stub on iOS)
- OneSignal (Android `util/application.kt`, unused)
- Dead code: Android Compose `FilterUi.kt`, `ui/host/step_two`, the hard-coded `listId "733"`; iOS `Controllers/HostProfile/` (not in the build target), `BookingstepOneVC`
- Coupons, gift cards and referrals, which are half built in both apps, unless product asks for them
- Hard-coded keys and secrets. The React Native app reads public keys from EAS environment variables and keeps secrets on the server.
- Storing the user's password on the device

## Cutover

1. Parity: every feature's checklist is complete on both platforms.
2. Internal testing on TestFlight and the Play internal track, covering guest and host flows end to end with Razorpay in test mode.
3. Production build with `APP_ENV=production` (bundle ID `com.airhomestays.app`), the existing store signing, and versions above the native apps (Android version code above 9, iOS above 2.3).
4. Staged rollout: Play percentage rollout and App Store phased release. Watch crash-free sessions and booking conversion against the native baseline.
5. Users sign in once after updating.
6. Archive the native repositories after the rollout reaches 100%.

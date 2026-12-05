import { createGraphQLClient } from '@airhomestays/api'

import { env } from './env'

/**
 * The app's single GraphQL client. Session token storage (SecureStore) and
 * sign-out on expiry are wired in by the Auth feature migration.
 */
export const api = createGraphQLClient({ url: env.apiUrl })

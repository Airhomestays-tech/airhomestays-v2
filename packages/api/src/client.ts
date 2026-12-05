import type { TypedDocumentNode } from '@graphql-typed-document-node/core'
import { print } from 'graphql'

import type { GraphQLErrorItem } from './errors'
import { AuthExpiredError, GraphQLRequestError, NetworkError } from './errors'

type GraphQLResponse<T> = {
  data?: T | null
  errors?: GraphQLErrorItem[]
}

export type AuthExpiredCheck = (input: {
  status: number
  errors: readonly GraphQLErrorItem[]
}) => boolean

export type GraphQLClientOptions = {
  /** Full GraphQL endpoint, for example https://www.airhomestays.com/api/graphql */
  url: string
  /** Returns the current session token, or null when signed out. */
  getToken?: () => string | null | Promise<string | null>
  /** Called once per request that fails because the session expired. */
  onAuthExpired?: () => void
  /**
   * Decides whether a response means the session expired. The default treats
   * HTTP 401 and GraphQL errors with code UNAUTHENTICATED as expired. Swap it
   * if the API signals expiry differently.
   */
  isAuthExpired?: AuthExpiredCheck
  fetch?: typeof fetch
  headers?: Record<string, string>
}

export const defaultIsAuthExpired: AuthExpiredCheck = ({ status, errors }) =>
  status === 401 || errors.some(e => e.extensions?.code === 'UNAUTHENTICATED')

export type GraphQLClient = {
  request<TResult, TVariables extends Record<string, unknown>>(
    document: TypedDocumentNode<TResult, TVariables> | string,
    variables?: TVariables,
  ): Promise<TResult>
}

/**
 * Creates the one GraphQL client the app uses. The native apps send the
 * session token in an `auth` header (no Bearer prefix); this keeps that.
 */
export function createGraphQLClient(
  options: GraphQLClientOptions,
): GraphQLClient {
  const doFetch = options.fetch ?? fetch
  const isAuthExpired = options.isAuthExpired ?? defaultIsAuthExpired

  return {
    async request(document, variables) {
      const token = (await options.getToken?.()) ?? null
      const query = typeof document === 'string' ? document : print(document)

      let response: Response
      try {
        response = await doFetch(options.url, {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            accept: 'application/json',
            ...options.headers,
            ...(token ? { auth: token } : {}),
          },
          body: JSON.stringify({ query, variables }),
        })
      } catch (cause) {
        throw new NetworkError(
          cause instanceof Error ? cause.message : 'Network request failed',
        )
      }

      let body: GraphQLResponse<never> | undefined
      try {
        body = (await response.json()) as GraphQLResponse<never>
      } catch {
        body = undefined
      }
      const errors = body?.errors ?? []

      if (isAuthExpired({ status: response.status, errors })) {
        options.onAuthExpired?.()
        throw new AuthExpiredError()
      }
      if (!response.ok) {
        throw new NetworkError(
          `GraphQL endpoint returned HTTP ${response.status}`,
          response.status,
        )
      }
      if (errors.length > 0) {
        throw new GraphQLRequestError(errors)
      }
      if (body?.data == null) {
        throw new GraphQLRequestError([{ message: 'Response had no data' }])
      }
      return body.data
    },
  }
}

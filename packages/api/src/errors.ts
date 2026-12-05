export type GraphQLErrorItem = {
  message: string
  path?: readonly (string | number)[]
  extensions?: Record<string, unknown>
}

/** The request reached the server but returned GraphQL errors. */
export class GraphQLRequestError extends Error {
  readonly errors: readonly GraphQLErrorItem[]

  constructor(errors: readonly GraphQLErrorItem[]) {
    super(errors.map(e => e.message).join('; ') || 'GraphQL request failed')
    this.name = 'GraphQLRequestError'
    this.errors = errors
  }
}

/** The network call failed or the server answered with a non-2xx status. */
export class NetworkError extends Error {
  readonly status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'NetworkError'
    this.status = status
  }
}

/** The session token is missing, expired or rejected. The app should sign the user out. */
export class AuthExpiredError extends Error {
  constructor(message = 'Session expired') {
    super(message)
    this.name = 'AuthExpiredError'
  }
}

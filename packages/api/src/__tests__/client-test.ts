import { graphql, http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'

import { createGraphQLClient } from '../client'
import { AuthExpiredError, GraphQLRequestError, NetworkError } from '../errors'

const url = 'https://api.test/api/graphql'
const server = setupServer()

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

const query = 'query Ping { ping }'

describe('createGraphQLClient', () => {
  it('sends the token in the auth header and returns data', async () => {
    let authHeader: string | null = null
    server.use(
      graphql.query('Ping', ({ request }) => {
        authHeader = request.headers.get('auth')
        return HttpResponse.json({ data: { ping: 'pong' } })
      }),
    )
    const client = createGraphQLClient({ url, getToken: () => 'token-123' })

    await expect(
      client.request<{ ping: string }, Record<string, never>>(query),
    ).resolves.toEqual({
      ping: 'pong',
    })
    expect(authHeader).toBe('token-123')
  })

  it('omits the auth header when signed out', async () => {
    let hasAuth = true
    server.use(
      graphql.query('Ping', ({ request }) => {
        hasAuth = request.headers.has('auth')
        return HttpResponse.json({ data: { ping: 'pong' } })
      }),
    )
    const client = createGraphQLClient({ url, getToken: () => null })

    await client.request(query)
    expect(hasAuth).toBe(false)
  })

  it('throws GraphQLRequestError when the response has errors', async () => {
    server.use(
      graphql.query('Ping', () =>
        HttpResponse.json({ errors: [{ message: 'Listing not found' }] }),
      ),
    )
    const client = createGraphQLClient({ url })

    await expect(client.request(query)).rejects.toThrow(GraphQLRequestError)
  })

  it('throws AuthExpiredError and calls onAuthExpired on HTTP 401', async () => {
    server.use(http.post(url, () => new HttpResponse(null, { status: 401 })))
    const onAuthExpired = jest.fn()
    const client = createGraphQLClient({ url, onAuthExpired })

    await expect(client.request(query)).rejects.toThrow(AuthExpiredError)
    expect(onAuthExpired).toHaveBeenCalledTimes(1)
  })

  it('treats UNAUTHENTICATED errors as an expired session', async () => {
    server.use(
      graphql.query('Ping', () =>
        HttpResponse.json({
          errors: [
            {
              message: 'Login required',
              extensions: { code: 'UNAUTHENTICATED' },
            },
          ],
        }),
      ),
    )
    const client = createGraphQLClient({ url })

    await expect(client.request(query)).rejects.toThrow(AuthExpiredError)
  })

  it('uses a custom isAuthExpired check when given one', async () => {
    server.use(
      graphql.query('Ping', () =>
        HttpResponse.json({ errors: [{ message: 'Token expired' }] }),
      ),
    )
    const client = createGraphQLClient({
      url,
      isAuthExpired: ({ errors }) =>
        errors.some(e => e.message === 'Token expired'),
    })

    await expect(client.request(query)).rejects.toThrow(AuthExpiredError)
  })

  it('throws NetworkError on a server error status', async () => {
    server.use(http.post(url, () => new HttpResponse('oops', { status: 502 })))
    const client = createGraphQLClient({ url })

    await expect(client.request(query)).rejects.toMatchObject({
      name: 'NetworkError',
      status: 502,
    })
  })

  it('throws NetworkError when fetch itself fails', async () => {
    server.use(http.post(url, () => HttpResponse.error()))
    const client = createGraphQLClient({ url })

    await expect(client.request(query)).rejects.toThrow(NetworkError)
  })
})

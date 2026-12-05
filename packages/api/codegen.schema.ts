import type { CodegenConfig } from '@graphql-codegen/cli'

/**
 * Pulls the live GraphQL schema by introspection into schema.graphql.
 * Set GRAPHQL_SCHEMA_URL to point at another environment.
 */
const config: CodegenConfig = {
  schema:
    process.env.GRAPHQL_SCHEMA_URL ??
    'https://www.airhomestays.com/api/graphql',
  generates: {
    'schema.graphql': { plugins: ['schema-ast'] },
  },
}

export default config

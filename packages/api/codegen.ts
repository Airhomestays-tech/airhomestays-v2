import type { CodegenConfig } from '@graphql-codegen/cli'

/**
 * Generates typed document nodes for every operation under
 * src/operations/<feature>/*.graphql, checked against schema.graphql
 * (pulled from the API with `pnpm --filter @airhomestays/api schema:pull`).
 */
const config: CodegenConfig = {
  schema: 'schema.graphql',
  documents: ['src/operations/**/*.graphql'],
  ignoreNoDocuments: true,
  generates: {
    'src/generated/': {
      preset: 'client',
      presetConfig: { fragmentMasking: false },
      config: {
        enumsAsTypes: true,
        useTypeImports: true,
        scalars: { ID: 'string | number' },
      },
    },
  },
}

export default config

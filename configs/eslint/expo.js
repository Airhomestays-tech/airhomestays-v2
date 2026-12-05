import expoConfig from 'eslint-config-expo/flat.js'
import prettier from 'eslint-config-prettier'
import { defineConfig } from 'eslint/config'

/** Rules for the Expo app and React Native packages. */
export default defineConfig([
  {
    ignores: ['**/dist/**', '**/.expo/**', '**/coverage/**', '**/generated/**'],
  },
  expoConfig,
  {
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@airhomestays/*/src/*'],
              message:
                'Import from the package entry point, not its src folder.',
            },
          ],
        },
      ],
    },
  },
  prettier,
])

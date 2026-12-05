import { createRequire } from 'node:module'

// Resolve plugins from this package so they load with isolated pnpm installs.
const require = createRequire(import.meta.url)

/** @type {import("prettier").Config & import("@ianvs/prettier-plugin-sort-imports").PluginConfig} */
const config = {
  plugins: [require.resolve('@ianvs/prettier-plugin-sort-imports')],
  importOrder: [
    '<TYPES>',
    '^(react/(.*)$)|^(react$)|^(react-native(.*)$)',
    '^(next/(.*)$)|^(next$)',
    '^(expo(.*)$)|^(expo$)',
    '<THIRD_PARTY_MODULES>',
    '',
    '<TYPES>^@airhomestays',
    '^@airhomestays/(.*)$',
    '',
    '<TYPES>^[.]',
    '^@/',
    '^[../]',
    '^[./]',
  ],
  importOrderTypeScriptVersion: '5.0.0',
  tabWidth: 2,
  semi: false,
  trailingComma: 'all',
  printWidth: 80,
  arrowParens: 'avoid',
  singleQuote: true,
}

export default config

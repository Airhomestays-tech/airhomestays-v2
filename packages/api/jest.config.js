// MSW 2 and its dependencies ship ESM (.mjs) files, which jest-expo does not
// transform by default. Transform them with the same Babel preset.
const babelPresetExpo = require.resolve('babel-preset-expo', {
  paths: [require.resolve('jest-expo')],
})

/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo/node',
  transform: {
    '\\.mjs$': ['babel-jest', { presets: [babelPresetExpo] }],
  },
  transformIgnorePatterns: [
    'node_modules/(?!(.pnpm|msw|@mswjs|@bundled-es-modules|rettime|until-async|outvariant|strict-event-emitter|headers-polyfill|@open-draft|is-node-process)/)',
  ],
}

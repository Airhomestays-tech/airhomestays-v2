// Expo configures Metro for pnpm monorepos automatically (SDK 54+), so only
// NativeWind needs adding here.
const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')

const config = getDefaultConfig(__dirname)

module.exports = withNativeWind(config, { input: './src/global.css' })

import type { ConfigContext, ExpoConfig } from 'expo/config'

type AppEnv = 'development' | 'preview' | 'production'

const APP_ENV = (process.env.APP_ENV ?? 'development') as AppEnv

/**
 * Production uses the existing store identity (com.airhomestays.app) so the
 * React Native app ships as an update to the current Android and iOS apps.
 * Development and preview builds get a suffix so they install beside it.
 */
const variants: Record<AppEnv, { name: string; idSuffix: string }> = {
  development: { name: 'Airhomestays (Dev)', idSuffix: '.dev' },
  preview: { name: 'Airhomestays (Preview)', idSuffix: '.preview' },
  production: { name: 'Airhomestays', idSuffix: '' },
}

const variant = variants[APP_ENV] ?? variants.development
const appId = `com.airhomestays.app${variant.idSuffix}`

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: variant.name,
  slug: 'airhomestays',
  version: '3.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'airhomestays',
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: appId,
    supportsTablet: true,
  },
  android: {
    package: appId,
    adaptiveIcon: {
      foregroundImage: './assets/images/icon.png',
      backgroundColor: '#FFFFFF',
    },
  },
  web: {
    bundler: 'metro',
    output: 'static',
    favicon: './assets/images/icon.png',
  },
  plugins: [
    'expo-router',
    'expo-font',
    'expo-localization',
    [
      'expo-splash-screen',
      {
        image: './assets/images/icon.png',
        imageWidth: 160,
        backgroundColor: '#FFFFFF',
        dark: { backgroundColor: '#171D37' },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    appEnv: APP_ENV,
    ...(process.env.EAS_PROJECT_ID
      ? { eas: { projectId: process.env.EAS_PROJECT_ID } }
      : {}),
  },
})

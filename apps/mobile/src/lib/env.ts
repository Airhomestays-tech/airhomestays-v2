import Constants from 'expo-constants'

export type AppEnv = 'development' | 'preview' | 'production'

export const env = {
  appEnv: (Constants.expoConfig?.extra?.appEnv ?? 'development') as AppEnv,
  // Must be read with static dot access so Expo inlines it at build time.
  apiUrl:
    process.env.EXPO_PUBLIC_API_URL ??
    'https://www.airhomestays.com/api/graphql',
}

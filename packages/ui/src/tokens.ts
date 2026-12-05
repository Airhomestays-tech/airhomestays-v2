/**
 * Design tokens taken from the current native apps so the React Native app
 * keeps the same look. Sources: Android `res/values/colors.xml` and
 * `res/values-night/colors.xml`, iOS `App/Models/Theme.swift`.
 */
export const colors = {
  primary: '#1296c8',
  primaryLight: '#F0FDFC',
  accent: '#e21a20',
  light: {
    background: '#FFFFFF',
    surface: '#F5F5F5',
    text: '#131313',
    textSecondary: '#484848',
    textMuted: '#898989',
    border: '#F1F1F1',
  },
  dark: {
    background: '#171D37',
    surface: '#0E142F',
    text: '#C7D8EB',
    textSecondary: '#BEBEBE',
    textMuted: '#898989',
    border: '#7E7E7E',
  },
} as const

/**
 * Be Vietnam Pro is the app font on both native apps. The names match the
 * keys loaded with `useFonts` from `@expo-google-fonts/be-vietnam-pro`.
 */
export const fonts = {
  regular: 'BeVietnamPro_400Regular',
  medium: 'BeVietnamPro_500Medium',
  semibold: 'BeVietnamPro_600SemiBold',
} as const

export type ColorScheme = 'light' | 'dark'

// Tailwind preset shared by every app that renders @airhomestays/ui.
// Values mirror src/tokens.ts; keep the two in sync.
/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  // iOS and Android follow the system appearance either way. 'class' only
  // affects web, where NativeWind 4.2's 'media' mode throws in development.
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1296c8', light: '#F0FDFC' },
        accent: '#e21a20',
        background: { DEFAULT: '#FFFFFF', dark: '#171D37' },
        surface: { DEFAULT: '#F5F5F5', dark: '#0E142F' },
        content: {
          DEFAULT: '#131313',
          secondary: '#484848',
          muted: '#898989',
          dark: '#C7D8EB',
          'secondary-dark': '#BEBEBE',
        },
        border: { DEFAULT: '#F1F1F1', dark: '#7E7E7E' },
      },
      fontFamily: {
        sans: ['BeVietnamPro_400Regular'],
        medium: ['BeVietnamPro_500Medium'],
        semibold: ['BeVietnamPro_600SemiBold'],
      },
    },
  },
}

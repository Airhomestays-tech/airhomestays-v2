import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import type { Language } from './languages'
import en from './locales/en.json'

export { useTranslation } from 'react-i18next'
export {
  defaultLanguage,
  isRTL,
  resolveLanguage,
  supportedLanguages,
} from './languages'
export type { Language } from './languages'

export const resources = { en: { translation: en } } as const

/** Initialises i18next once. Call it before the first render. */
export function initI18n(language: Language) {
  if (i18next.isInitialized) {
    return i18next
  }
  void i18next.use(initReactI18next).init({
    resources,
    lng: language,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    initAsync: false,
  })
  return i18next
}

export { i18next }

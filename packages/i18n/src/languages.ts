/**
 * Languages the native apps ship today. Strings move over feature by
 * feature; only English exists until then.
 */
export const supportedLanguages = [
  'en',
  'es',
  'fr',
  'it',
  'pt',
  'he',
  'ar',
] as const

export type Language = (typeof supportedLanguages)[number]

const rtlLanguages: readonly Language[] = ['ar', 'he']

export const defaultLanguage: Language = 'en'

/** Maps a device or saved locale tag (for example "pt-BR" or legacy "iw") to a supported language. */
export function resolveLanguage(tag: string | null | undefined): Language {
  const base = (tag ?? '').toLowerCase().split(/[-_]/)[0]
  const normalized = base === 'iw' ? 'he' : base
  return (supportedLanguages as readonly string[]).includes(normalized ?? '')
    ? (normalized as Language)
    : defaultLanguage
}

export function isRTL(language: Language): boolean {
  return rtlLanguages.includes(language)
}

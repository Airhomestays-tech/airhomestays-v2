import { isRTL, resolveLanguage } from '../languages'

describe('resolveLanguage', () => {
  it.each([
    ['en-US', 'en'],
    ['pt-BR', 'pt'],
    ['ar', 'ar'],
    ['iw', 'he'],
    ['he_IL', 'he'],
    ['de-DE', 'en'],
    [null, 'en'],
    ['', 'en'],
  ])('maps %p to %p', (tag, expected) => {
    expect(resolveLanguage(tag)).toBe(expected)
  })
})

describe('isRTL', () => {
  it('is true for Arabic and Hebrew only', () => {
    expect(isRTL('ar')).toBe(true)
    expect(isRTL('he')).toBe(true)
    expect(isRTL('en')).toBe(false)
    expect(isRTL('fr')).toBe(false)
  })
})

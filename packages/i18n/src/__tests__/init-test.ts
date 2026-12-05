import { initI18n } from '..'

describe('initI18n', () => {
  it('loads the English shell strings synchronously', () => {
    const i18n = initI18n('en')

    expect(i18n.t('shell.readyTitle')).toBe('Airhomestays')
  })
})

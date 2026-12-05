import { Linking } from 'react-native'
import { fireEvent, render, screen } from '@testing-library/react-native'

import { initI18n } from '@airhomestays/i18n'

import Index from '../app/index'

initI18n('en')

describe('placeholder home screen', () => {
  it('shows the app name and opens the migration guide', async () => {
    const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined)
    await render(<Index />)

    expect(screen.getByText('Airhomestays')).toBeTruthy()
    await fireEvent.press(
      screen.getByRole('button', { name: 'Read the migration guide' }),
    )

    expect(openURL).toHaveBeenCalledWith(
      'https://github.com/Airhomestays-tech/airhomestays-v2/tree/main/docs/migration',
    )
  })
})

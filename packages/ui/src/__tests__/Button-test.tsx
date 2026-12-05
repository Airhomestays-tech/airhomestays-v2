import { fireEvent, render, screen } from '@testing-library/react-native'

import { Button } from '../components/Button'

describe('Button', () => {
  it('calls onPress when pressed', async () => {
    const onPress = jest.fn()
    await render(<Button title="Continue" onPress={onPress} />)

    await fireEvent.press(screen.getByRole('button', { name: 'Continue' }))

    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('does not call onPress while disabled', async () => {
    const onPress = jest.fn()
    await render(<Button title="Continue" disabled onPress={onPress} />)

    await fireEvent.press(screen.getByRole('button'))

    expect(onPress).not.toHaveBeenCalled()
  })

  it('shows a spinner and blocks presses while loading', async () => {
    const onPress = jest.fn()
    await render(<Button title="Continue" loading onPress={onPress} />)

    expect(screen.getByTestId('button-loading')).toBeTruthy()
    expect(screen.queryByText('Continue')).toBeNull()
    await fireEvent.press(screen.getByRole('button'))
    expect(onPress).not.toHaveBeenCalled()
  })
})

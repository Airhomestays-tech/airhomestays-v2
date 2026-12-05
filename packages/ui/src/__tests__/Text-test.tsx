import { render, screen } from '@testing-library/react-native'

import { Text } from '../components/Text'

describe('Text', () => {
  it('renders its children', async () => {
    await render(<Text variant="title">Airhomestays</Text>)

    expect(screen.getByText('Airhomestays')).toBeTruthy()
  })
})

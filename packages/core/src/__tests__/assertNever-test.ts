import { assertNever } from '..'

describe('assertNever', () => {
  it('throws with the unexpected value in the message', () => {
    expect(() => assertNever('host' as never, 'Unknown mode')).toThrow(
      'Unknown mode: host',
    )
  })
})

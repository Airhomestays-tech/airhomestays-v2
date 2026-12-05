/**
 * Pure business logic shared by every feature: no React, no React Native,
 * no network. Ported rules (currency conversion, billing display, date
 * ranges, chat phone masking, validation) land here with unit tests.
 */

/** Exhaustiveness guard for switch statements over union types. */
export function assertNever(value: never, message = 'Unexpected value'): never {
  throw new Error(`${message}: ${String(value)}`)
}

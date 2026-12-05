import type { TextProps as RNTextProps } from 'react-native'
import { Text as RNText } from 'react-native'

const variants = {
  title: 'font-semibold text-2xl text-content dark:text-content-dark',
  body: 'font-sans text-base text-content-secondary dark:text-content-secondary-dark',
  caption: 'font-sans text-sm text-content-muted',
} as const

export type TextVariant = keyof typeof variants

export type TextProps = RNTextProps & {
  variant?: TextVariant
  className?: string
}

export function Text({ variant = 'body', className, ...props }: TextProps) {
  return (
    <RNText
      className={[variants[variant], className].filter(Boolean).join(' ')}
      {...props}
    />
  )
}

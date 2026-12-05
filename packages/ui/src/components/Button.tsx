import type { PressableProps } from 'react-native'
import { ActivityIndicator, Pressable, Text } from 'react-native'

export type ButtonProps = Omit<PressableProps, 'children'> & {
  title: string
  variant?: 'primary' | 'outline'
  loading?: boolean
  className?: string
}

export function Button({
  title,
  variant = 'primary',
  loading = false,
  disabled,
  className,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading
  const base =
    variant === 'primary'
      ? 'bg-primary'
      : 'border border-primary bg-transparent'
  const label = variant === 'primary' ? 'text-white' : 'text-primary'

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      className={[
        'h-12 flex-row items-center justify-center rounded-lg px-6',
        base,
        isDisabled ? 'opacity-50' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          testID="button-loading"
          color={variant === 'primary' ? '#FFFFFF' : '#1296c8'}
        />
      ) : (
        <Text className={`font-semibold text-base ${label}`}>{title}</Text>
      )}
    </Pressable>
  )
}

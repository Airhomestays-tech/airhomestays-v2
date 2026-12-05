import { Linking, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useTranslation } from '@airhomestays/i18n'
import { Button, Text } from '@airhomestays/ui'

const MIGRATION_GUIDE_URL =
  'https://github.com/Airhomestays-tech/airhomestays-v2/tree/main/docs/migration'

/**
 * Placeholder home screen. The Auth and Explore migrations replace it with
 * the real entry flow (welcome screen or guest tabs).
 */
export default function Index() {
  const { t } = useTranslation()

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-background-dark">
      <View className="flex-1 items-center justify-center gap-4 px-6">
        <Text variant="title" className="text-primary">
          {t('shell.readyTitle')}
        </Text>
        <Text className="text-center">{t('shell.readyBody')}</Text>
        <Button
          title={t('shell.readyAction')}
          variant="outline"
          onPress={() => void Linking.openURL(MIGRATION_GUIDE_URL)}
        />
      </View>
    </SafeAreaView>
  )
}

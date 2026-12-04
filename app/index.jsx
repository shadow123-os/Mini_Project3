import { router } from 'expo-router'
import { Button, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from '../styles/styles.js'

export default function Home() {
  return (
    <SafeAreaView style={[styles.container, { justifyContent: 'flex-start' }]}>
      <View style={styles.buttonGroup}>
        <Button
          title="Open photo Optical character recognition (OCR)"
          onPress={() => router.push('/photoOCR')}
        />
        <Button
          title="Open photo Captions"
          onPress={() => router.push('/photoCaptions')}
        />
        <Button
          title="Open photo Pretrained ML Model"
          onPress={() => router.push('/photoML')}
        />
      </View>
    </SafeAreaView>
  )
}
import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="photoOCR" options={{ title: 'OCR' }} />
      <Stack.Screen name="photoCaptions" options={{ title: 'Captions' }} />
      <Stack.Screen name="photoML" options={{ title: 'ML' }} />
    </Stack>
  )
}
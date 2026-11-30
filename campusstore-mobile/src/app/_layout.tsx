import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="category/[id]"
          options={{
            title: 'Category',
            headerShown: true,
            headerStyle: { backgroundColor: '#F5F3EA' },
            headerTintColor: '#174B39',
            headerShadowVisible: false,
            headerTitleStyle: { color: '#192D25', fontWeight: '700' },
          }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}

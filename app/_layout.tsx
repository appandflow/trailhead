import { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Transition, { withScreenTransitions, type ScreenTransitionConfig } from 'react-native-screen-transitions';
import { useReducedMotion } from 'react-native-reanimated';

import TabsLayout from '@/app/(tabs)/_layout';
import HikeDetailScreen from '@/app/hike/[id]';
import TrailDetailScreen from '@/app/trail/[id]';
import { initializeDatabase } from '@/src/db/client';
import { seedHikesIfEmpty } from '@/src/db/seed';
import type { RootStackParamList } from '@/src/navigation';
import { useTheme } from '@/src/theme';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});

const Stack = withScreenTransitions(createNativeStackNavigator<RootStackParamList>());

function trailTransition(id: string) {
  return {
    gestureEnabled: true,
    gestureDirection: ['horizontal', 'horizontal-inverted', 'vertical'],
    transitionSpec: Transition.Specs.Zoom,
    screenStyleInterpolator: ({ bounds }) => {
      'worklet';
      return bounds(`trail-${id}`).navigation.zoom({ target: 'bound', borderRadius: 48 });
    },
  } satisfies ScreenTransitionConfig;
}

// Both are synchronous and idempotent, and the schema has to exist before any
// screen queries it. Doing this at module scope rather than in an effect means
// the first render already has a usable database, with no loading state and no
// setState-in-effect cascade.
initializeDatabase();
seedHikesIfEmpty();

export default function RootLayout() {
  const { name, colors } = useTheme();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (__DEV__) console.info('[stim:readiness] ready');
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar barStyle={name === 'dark' ? 'light-content' : 'dark-content'} />
          <NavigationContainer>
            <Stack.Navigator
              screenOptions={{
                headerStyle: { backgroundColor: colors.surface },
                headerTintColor: colors.text,
                contentStyle: { backgroundColor: colors.background },
              }}
            >
              <Stack.Screen name="Tabs" component={TabsLayout} options={{ headerShown: false }} />
              <Stack.Screen
                name="Trail"
                component={TrailDetailScreen}
                options={({ route }) => {
                  const id = route.params?.id;
                  return {
                    title: 'Trail',
                    headerShown: false,
                    // Keep the list visible behind the library's animated content and backdrop.
                    contentStyle: { backgroundColor: 'transparent' },
                    ...(id && !reducedMotion
                      ? { ...trailTransition(id), enableTransitions: true }
                      : { animation: 'none' as const }),
                  };
                }}
              />
              <Stack.Screen name="Hike" component={HikeDetailScreen} options={{ title: 'Hike' }} />
            </Stack.Navigator>
          </NavigationContainer>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

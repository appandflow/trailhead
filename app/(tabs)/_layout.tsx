import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useIsFocused } from '@react-navigation/native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Image, Platform, View } from 'react-native';
import type { TabParamList } from '@/src/navigation';
import { useTheme } from '@/src/theme';

import HistoryScreen from './history';
import TrailsScreen from './index';
import RecordScreen from './record';
import SettingsScreen from './settings';

const Tabs = createBottomTabNavigator<TabParamList>();

export default function TabsLayout() {
  const { colors } = useTheme();
  const focused = useIsFocused();
  return (
    <View
      style={{ flex: 1 }}
      accessibilityElementsHidden={!focused}
      importantForAccessibility={focused ? 'auto' : 'no-hide-descendants'}
    >
      <Tabs.Navigator
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
          sceneStyle: { backgroundColor: colors.background },
        }}
      >
        <Tabs.Screen
          name="Trails"
          component={TrailsScreen}
          options={{
            title: 'Trails',
            headerTitleAlign: Platform.OS === 'android' ? 'center' : undefined,
            headerShadowVisible: false,
            headerTitle: () => (
              <Image
                source={require('../../assets/images/textLogo.png')}
                resizeMode="contain"
                accessible
                accessibilityLabel="TrailHead"
                style={{ width: 132, height: 44, tintColor: colors.primary }}
              />
            ),
            tabBarIcon: ({ color, size }) => <Ionicons name="map-outline" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="Record"
          component={RecordScreen}
          options={{
            title: 'Record',
            tabBarIcon: ({ color, size }) => <Ionicons name="radio-button-on" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="History"
          component={HistoryScreen}
          options={{
            title: 'History',
            tabBarIcon: ({ color, size }) => <Ionicons name="time-outline" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            title: 'Settings',
            tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" color={color} size={size} />,
          }}
        />
      </Tabs.Navigator>
    </View>
  );
}

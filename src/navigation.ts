import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Trails: undefined;
  Record: undefined;
  History: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList> | undefined;
  Trail: { id: string };
  Hike: { id: string };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

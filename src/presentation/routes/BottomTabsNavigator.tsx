import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Tab1Screen } from '../screens/tabs/Tab1Screen';
// import { Tab2Screen } from '../screens/tabs/Tab2Screen';
// import { Tab3Screen } from '../screens/tabs/Tab3Screen';
import { globalColors } from '../theme/theme';
import { Text } from 'react-native';
import { TopTabsNavigator } from './TopTabsNavigator';
import { StackNavigator } from './StackNavigator';
import { IonIcon } from '../components/shared/IonIcon';

export const BottomTabNavigator = createBottomTabNavigator({
  screens: {
    Tab1: {
      screen: Tab1Screen,
      options: {
        title: 'Tab1',
        tabBarIcon: ({ color }) => (
          <IonIcon name="accessibility" color={color} />
        ),
      },
    },
    Tab2: {
      screen: TopTabsNavigator,
      options: {
        title: 'Tab2',
        tabBarIcon: ({ color }) => (
          <IonIcon name="airplane-outline" color={color} />
        ),
      },
    },
    Tab3: {
      screen: StackNavigator,
      options: {
        title: 'Tab3',
        tabBarIcon: ({ color }) => (
          <IonIcon name="bar-chart-outline" color={color} />
        ),
      },
    },
  },
  screenOptions: {
    sceneStyle: {
      backgroundColor: globalColors.background,
    },
    // headerShown: false,
    tabBarActiveTintColor: globalColors.primary,
    tabBarLabelStyle: {
      marginBottom: 100,
    },
    headerStyle: {
      elevation: 0,
      borderColor: 'transparent',
      shadowColor: 'transparent',
    },
    tabBarStyle: {
      borderTopWidth: 0,
      elevation: 0,
    },
  },
});

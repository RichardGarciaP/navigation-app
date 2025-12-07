import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { AboutScreen } from '../screens/about/AboutScreen';

export const TopTabsNavigator = createMaterialTopTabNavigator({
  screens: {
    Profile: ProfileScreen,
    About: AboutScreen,
  },
});

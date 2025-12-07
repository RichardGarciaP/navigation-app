import { createStaticNavigation } from '@react-navigation/native';
import React from 'react';
import { SideMenuNavigator } from './presentation/routes/SideMenuNavigator';
// import { BottomTabNavigator } from './presentation/routes/BottomTabsNavigator';
// import { View, Text } from 'react-native';

export const Navigation = createStaticNavigation(SideMenuNavigator);
// export const Navigation = createStaticNavigation(BottomTabNavigator);

export const App = () => {
  return (
    <Navigation />

    // <View>
    //   <Text>Hello</Text>
    // </View>
  );
};

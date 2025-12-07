import {
  createDrawerNavigator,
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
// import { StackNavigator } from './StackNavigator';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { globalColors } from '../theme/theme';
import { Dimensions, View } from 'react-native';
import { BottomTabNavigator } from './BottomTabsNavigator';
import { IonIcon } from '../components/shared/IonIcon';

const width = Dimensions.get('window').width;

export const SideMenuNavigator = createDrawerNavigator({
  screens: {
    // StackNavigator: StackNavigator,
    BottomTabNavigator: {
      screen: BottomTabNavigator,
      options: {
        drawerIcon: ({ color }) => (
          <IonIcon name="bonfire-outline" color={color} />
        ),
      },
    },
    Profile: {
      screen: ProfileScreen,
      options: {
        drawerIcon: ({ color }) => (
          <IonIcon name="person-outline" color={color} />
        ),
      },
    },
  },
  drawerContent: props => <CustomDrawerContent {...props} />,
  screenOptions: {
    headerShown: false,
    drawerType: width >= 750 ? 'permanent' : 'slide',
    drawerActiveBackgroundColor: globalColors.primary,
    drawerActiveTintColor: 'white',
    drawerInactiveTintColor: globalColors.primary,
    drawerItemStyle: {
      borderRadius: 100,
      paddingHorizontal: 20,
    },
  },
});

const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  return (
    <DrawerContentScrollView>
      <View
        style={{
          height: 200,
          backgroundColor: globalColors.primary,
          margin: 30,
          borderRadius: 50,
        }}
      />

      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
};

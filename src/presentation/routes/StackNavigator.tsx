import { DrawerActions, StaticParamList } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/home/HomeScreen';
import { ProductScreen } from '../screens/products/ProductScreen';
import { SettingScreen } from '../screens/settings/SettingScreen';
import { ProductsScreen } from '../screens/products/ProductsScreen';

export const StackNavigator = createNativeStackNavigator({
  // initialRouteName: 'Products',

  screens: {
    Home: {
      screen: HomeScreen,
    },
    Products: ProductsScreen,
    Product: {
      screen: ProductScreen,
      options: ({ route }) => ({ title: route.params?.name }),
    },
    Setting: SettingScreen,
  },

  screenOptions: {
    headerShown: false,
    headerStyle: {},
    headerShadowVisible: false,
  },
});

export type RootStackParamList = StaticParamList<typeof StackNavigator>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

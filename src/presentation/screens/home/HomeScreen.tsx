import { DrawerActions, useNavigation } from '@react-navigation/native';
import React, { useLayoutEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import { PrimaryButton } from '../../components/shared/PrimaryButton';
import { globalStyles } from '../../theme/theme';
import { HamburgerMenu } from '../../components/shared/HamburgerMenu';

export const HomeScreen = () => {
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <Pressable
          onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
        >
          <Text>Menu</Text>
        </Pressable>
      ),
    });
  }, [navigation]);

  return (
    <>
      <HamburgerMenu />
      <View style={globalStyles.container}>
        <PrimaryButton
          onPress={() => navigation.navigate('Products')}
          label="Products"
        />

        <PrimaryButton
          onPress={() => navigation.navigate('Setting')}
          label="Setting"
        />
      </View>
    </>
  );
};

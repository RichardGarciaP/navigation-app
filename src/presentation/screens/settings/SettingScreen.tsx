import React from 'react';
import { View, Text } from 'react-native';
import { PrimaryButton } from '../../components/shared/PrimaryButton';
import { StackActions, useNavigation } from '@react-navigation/native';

export const SettingScreen = () => {
  const navigation = useNavigation();

  return (
    <View>
      <Text style={{ marginBottom: 10 }}>SettingScreen</Text>

      <PrimaryButton label="Regresar" onPress={() => navigation.goBack()} />

      <PrimaryButton
        label="Regresar al home"
        onPress={() => navigation.dispatch(StackActions.popToTop())}
      />
    </View>
  );
};

import { StaticScreenProps } from '@react-navigation/native';
import { Text, View } from 'react-native';
import { globalStyles } from '../../theme/theme';

type Props = StaticScreenProps<{
  id: number;
  name: string;
}>;

export const ProductScreen = ({ route }: Props) => {
  const { params } = route;

  return (
    <View style={globalStyles.container}>
      <Text>
        {params.id} - {params.name}
      </Text>
    </View>
  );
};

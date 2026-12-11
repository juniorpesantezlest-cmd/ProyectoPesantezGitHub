import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi primera aplicación</Text>
      <Button
        title="Saludar"
        onPress={() => Alert.alert('¡Hola!')}
      />
    </View>
  );
}
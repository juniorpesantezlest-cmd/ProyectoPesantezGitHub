import { View, Text, Button, Alert } from 'react-native';

export default function App() {

  const mostrarAlerta = (titulo, mensaje) => {
    Alert.alert(titulo, mensaje);
  };

  return (
    <View>
      <Text>UETS</Text>
      <Text>Bienvenido</Text>

      <Button 
        title="Oferta académica" 
        onPress={() => mostrarAlerta("Carreras", "6 o 7")} 
      />
      
      <Button 
        title="Ver Horarios" 
        onPress={() => mostrarAlerta("Horario de hoy", "7:00 am a 12:00 pm.")} 
      />
      
      <Button 
        title="Información de Contacto" 
        onPress={() => mostrarAlerta("Contacto", "Llámanos al 099-999-9999")} 
      />
    </View>
  );
}
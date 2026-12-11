import { View, Text, Button, Alert } from 'react-native';

export default function App() {

  const mostrarAlerta = (titulo, mensaje) => {
    Alert.alert(titulo, mensaje);
  };

  return (
    <View>
      <Text>AGENDA 67</Text>
      <Text>Estudiante: Junior Pesantez</Text>

      <Button 
        title="Ir a Clases" 
        onPress={() => mostrarAlerta("Tus Clases", "Lunes a Viernes")} 
      />
      
      <Button 
        title="Mis Actividades" 
        onPress={() => mostrarAlerta("Actividades pendientes", "Completar el reto de React Native.")} 
      />
      
      <Button 
        title="Ver Recordatorios" 
        onPress={() => mostrarAlerta("Recordatorios", "Mañana hay que besar a la Susy.")} 
      />
    </View>
  );
}
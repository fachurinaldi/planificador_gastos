import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Header from './src/components/Header';
import NuevoPresupuesto from './src/components/NuevoPresupuesto';

export default function App() {
  return (
    <View>
      <Header/>

      <NuevoPresupuesto/>

    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    
  },
});

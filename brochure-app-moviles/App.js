import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './components/HomeScreen'; // <-- Cambiado de './screens/HomeScreen' a './HomeScreen'

export default function App() {
  return (
    <SafeAreaProvider>
      <HomeScreen />
    </SafeAreaProvider>
  );
}
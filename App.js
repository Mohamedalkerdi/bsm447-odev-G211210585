import { StatusBar } from 'expo-status-bar';
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context';
import { SavedBreedsProvider } from './src/context/SavedBreedsContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <StatusBar style="dark" />
      <SavedBreedsProvider>
        <AppNavigator />
      </SavedBreedsProvider>
    </SafeAreaProvider>
  );
}

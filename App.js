import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import store from './src/redux/store';
import { Provider as ReduxProvider } from 'react-redux';
import MiComponente from './src/components/MiComponente';



export default function App() {
  return (
    <ReduxProvider store={store}>

    </ReduxProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

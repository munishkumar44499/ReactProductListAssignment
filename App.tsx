/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { NavigationContainer } from '@react-navigation/native';
import ProductListDashboard from './src/ProductListDashboard';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
     <Provider store={store}>
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
    </Provider>
  );
}

import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="ProductListDashboard">
          <Stack.Screen name="ProductListDashboard" component={ProductListDashboard} options={{
    animation: 'none',
  }}  />
        </Stack.Navigator>
      </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

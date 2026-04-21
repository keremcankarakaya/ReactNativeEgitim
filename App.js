import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import EditScreen from './src/screens/EditScreen';
const Stack = createNativeStackNavigator();
function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} 
        options={{ title: 'Ana Sayfa' }} />
        <Stack.Screen name="Profile" component={ProfileScreen} 
        options={{ title: 'Profil' }} />
        <Stack.Screen name="Settings" component={SettingsScreen}
        options={{ title: 'Ayarlar' }} />
        <Stack.Screen name="Edit" component={EditScreen}
        options={{ title: 'Kullanıcı Düzenle' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
export default App;

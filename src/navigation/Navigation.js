import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ListaMembrosScreen from '../screens/ListaMembrosScreen';
import DetalheMembroScreen from '../screens/DetalheMembroScreen';
import CheckinScreen from '../screens/CheckinScreen';
import CadastroJovemScreen from '../screens/CadastroJovemScreen';
import RelatoriosScreen from '../screens/RelatoriosScreen';

const Stack = createStackNavigator();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name='Splash' component={SplashScreen} />
        <Stack.Screen name='Login' component={LoginScreen} />
        <Stack.Screen name='Dashboard' component={DashboardScreen} />
        <Stack.Screen name='ListaMembros' component={ListaMembrosScreen} />
        <Stack.Screen name='DetalheMembro' component={DetalheMembroScreen} />
        <Stack.Screen name='Checkin' component={CheckinScreen} />
        <Stack.Screen name='CadastroJovem' component={CadastroJovemScreen} />
        <Stack.Screen name='Relatorios' component={RelatoriosScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
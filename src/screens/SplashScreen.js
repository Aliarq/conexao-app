import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native';
// Certifique-se de que o caminho para o logo está correto
import Logo from '../assets/images/logo_conexao_neon.png'; 

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    // Simulação de carregamento de dados (e.g., verificar token de autenticação)
    setTimeout(() => {
      // Se autenticado, navega para Dashboard. Se não, para Login.
      navigation.replace('Login'); 
    }, 3000); 
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.logo} />
      <Text style={styles.title}>CONEXÃO ESTORIL</Text>
      <ActivityIndicator size="large" color="#0000ff" style={styles.spinner} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logo: {
    width: 200, 
    height: 200, 
    resizeMode: 'contain',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  spinner: {
    marginTop: 20,
  }
});

export default SplashScreen;
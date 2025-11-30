import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image, Alert } from 'react-native';
import Logo from '../assets/images/logo_conexao_neon.png'; 
import { useData } from '../context/DataContext';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useData();

  const handleLogin = () => {
    if (email === 'admin' && password === '123') {
      // Sucesso no Login, chama a função do contexto
      login({ id: 1, name: 'Admin User', email }); 
      navigation.replace('Dashboard');
    } else {
      Alert.alert('Erro', 'Credenciais inválidas.');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.logo} />
      <Text style={styles.title}>Iniciar Sessão</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Palavra-passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      
      <Button title="Entrar" onPress={handleLogin} />
      <Text style={styles.forgotPassword} onPress={() => Alert.alert('Aviso', 'Funcionalidade a ser implementada')}>
        Esqueceu a Palavra-passe?
      </Text>
    </View>
  );
};

// ... (Estilos, use os estilos do SplashScreen como base e ajuste)
const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30, backgroundColor: '#f0f0f0' },
    logo: { width: 100, height: 100, marginBottom: 30 },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
    input: { width: '100%', borderWidth: 1, borderColor: '#ccc', padding: 12, marginBottom: 15, borderRadius: 8, backgroundColor: '#fff' },
    forgotPassword: { marginTop: 20, color: '#007bff' }
});

export default LoginScreen;
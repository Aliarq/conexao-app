import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, Alert, TextInput } from 'react-native';
// import { useData } from '../context/DataContext'; // Para registar no contexto
// import { sendLocalNotification } from '../services/notificationService'; // Para enviar notificação de sucesso

const CheckinScreen = ({ navigation }) => {
  const [memberCode, setMemberCode] = useState('');
  const [isCheckingIn, setIsCheckingIn] = useState(false);

  const handleCheckin = async () => {
    if (!memberCode) {
      Alert.alert('Erro', 'Por favor, insira o código do membro.');
      return;
    }
    
    setIsCheckingIn(true);
    // ** LÓGICA DE BUSCA E REGISTO DE PRESENÇA AQUI **
    console.log(`Tentando check-in para o código: ${memberCode}`);

    try {
      // Simulação de chamada API
      await new Promise(resolve => setTimeout(resolve, 1500)); 
      
      // Se sucesso:
      Alert.alert('Sucesso!', `Check-in registado para o membro ${memberCode}.`);
      // sendLocalNotification('Check-in', `Obrigado por registar a sua presença.`);
      
    } catch (error) {
      Alert.alert('Erro', 'Falha ao registar o check-in. Código não encontrado ou erro de rede.');
    } finally {
      setIsCheckingIn(false);
      setMemberCode('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Registo de Presença (Check-in)</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Código do Membro / QR Code"
        value={memberCode}
        onChangeText={setMemberCode}
        keyboardType="default"
        editable={!isCheckingIn}
      />
      
      <Button 
        title={isCheckingIn ? 'A Processar...' : 'Confirmar Check-in'} 
        onPress={handleCheckin} 
        disabled={isCheckingIn}
        color="#007bff"
      />
      
      <Text style={styles.footer} onPress={() => navigation.navigate('Dashboard')}>
        Voltar ao Painel
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, backgroundColor: '#f9f9f9', justifyContent: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, marginBottom: 20, borderRadius: 8, backgroundColor: '#fff' },
  footer: { marginTop: 30, textAlign: 'center', color: '#666' }
});

export default CheckinScreen;
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Button, Alert } from 'react-native';

const CadastroJovemScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    nome: '',
    dataNascimento: '',
    email: '',
    telefone: '',
  });

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!formData.nome || !formData.email) {
      Alert.alert('Erro', 'Nome e Email são obrigatórios.');
      return;
    }
    
    // ** LÓGICA DE CHAMADA API PARA CADASTRO AQUI **
    console.log('Dados a enviar:', formData);
    
    Alert.alert('Sucesso', 'Novo jovem cadastrado com sucesso!');
    navigation.goBack(); // Volta para a tela anterior
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Cadastro de Novo Jovem</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome Completo"
        value={formData.nome}
        onChangeText={(v) => handleChange('nome', v)}
      />
      <TextInput
        style={styles.input}
        placeholder="Data de Nascimento (dd/mm/aaaa)"
        value={formData.dataNascimento}
        onChangeText={(v) => handleChange('dataNascimento', v)}
        keyboardType="numbers-and-punctuation"
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={formData.email}
        onChangeText={(v) => handleChange('email', v)}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Telefone"
        value={formData.telefone}
        onChangeText={(v) => handleChange('telefone', v)}
        keyboardType="phone-pad"
      />
      
      {/* Adicionar mais campos conforme necessário */}

      <Button title="Registar Jovem" onPress={handleSubmit} color="#28a745" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, marginBottom: 15, borderRadius: 5 }
});

export default CadastroJovemScreen;
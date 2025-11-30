import React from 'react';
import { View, Text, StyleSheet, ScrollView, Button } from 'react-native';
// import { useData } from '../context/DataContext'; // Para buscar dados reais
// import { useAttendanceWatcher } from '../hooks/useAttendanceWatcher'; // Se for monitorizar

const DetalheMembroScreen = ({ route, navigation }) => {
  // Obtém os parâmetros passados da ListaMembros
  const { memberId, memberName } = route.params;

  // ** LÓGICA DE BUSCA DE DETALHES DO MEMBRO AQUI **
  const membro = { 
    id: memberId, 
    nome: memberName, 
    idade: 22, 
    cargo: 'Voluntário',
    dataNascimento: '10/05/2003',
    // ... mais detalhes
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Detalhes: {membro.nome}</Text>
      
      <View style={styles.detailCard}>
        <Text style={styles.label}>ID:</Text>
        <Text style={styles.value}>{membro.id}</Text>
        
        <Text style={styles.label}>Data de Nascimento:</Text>
        <Text style={styles.value}>{membro.dataNascimento}</Text>
        
        <Text style={styles.label}>Idade:</Text>
        <Text style={styles.value}>{membro.idade}</Text>
        
        <Text style={styles.label}>Cargo:</Text>
        <Text style={styles.value}>{membro.cargo}</Text>
      </View>

      <Button title="Editar Membro" onPress={() => { /* Lógica de edição */ }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  detailCard: { padding: 15, marginBottom: 20, borderWidth: 1, borderColor: '#eee', borderRadius: 8 },
  label: { fontSize: 16, fontWeight: '600', marginTop: 10 },
  value: { fontSize: 16, marginBottom: 5, color: '#444' }
});

export default DetalheMembroScreen;
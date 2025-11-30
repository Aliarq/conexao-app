import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useData } from '../context/DataContext';

const mockMembros = [
  { id: '1', nome: 'João Silva', idade: 20, status: 'Ativo' },
  { id: '2', nome: 'Maria Santos', idade: 25, status: 'Inativo' },
  // Adicione mais dados mock aqui
];

const ListaMembrosScreen = ({ navigation }) => {
  // Poderia usar os membros do useData, mas usamos mock para o template
  const [membros, setMembros] = useState(mockMembros);
  const [searchTerm, setSearchTerm] = useState('');

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.item} 
      onPress={() => navigation.navigate('DetalheMembro', { memberId: item.id, memberName: item.nome })}
    >
      <Text style={styles.name}>{item.nome}</Text>
      <Text style={styles.status}>Status: {item.status}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Lista de Membros</Text>
      <TextInput
        style={styles.searchBar}
        placeholder="Pesquisar por nome..."
        value={searchTerm}
        onChangeText={setSearchTerm}
      />
      <FlatList
        data={membros.filter(m => m.nome.toLowerCase().includes(searchTerm.toLowerCase()))}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  searchBar: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5 },
  item: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  name: { fontSize: 18, fontWeight: '500' },
  status: { fontSize: 14, color: '#666' }
});

export default ListaMembrosScreen;
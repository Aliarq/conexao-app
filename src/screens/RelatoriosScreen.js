import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Button, Alert } from 'react-native';

const RelatoriosScreen = ({ navigation }) => {
  const [dataRelatorio, setDataRelatorio] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateReport = async () => {
    setIsLoading(true);
    // ** LÓGICA DE CHAMADA API PARA BUSCAR DADOS DE RELATÓRIO **
    console.log('Gerando relatório...');
    
    try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Dados Mock
        setDataRelatorio({
            totalMembros: 150,
            membrosAtivos: 120,
            totalCheckinsMes: 550,
            // ... mais dados
        });

    } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar os dados do relatório.');
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Relatórios e Estatísticas</Text>

      <Button 
        title={isLoading ? "A Carregar..." : "Gerar Relatório Mais Recente"} 
        onPress={generateReport} 
        disabled={isLoading}
        color="#007bff"
      />

      {dataRelatorio && (
        <View style={styles.reportContainer}>
          <Text style={styles.reportTitle}>Dados Gerais (Último Mês)</Text>
          <Text style={styles.reportItem}>Total de Membros: {dataRelatorio.totalMembros}</Text>
          <Text style={styles.reportItem}>Membros Ativos: {dataRelatorio.membrosAtivos}</Text>
          <Text style={styles.reportItem}>Total de Check-ins: {dataRelatorio.totalCheckinsMes}</Text>
          {/* Adicione gráficos ou outras visualizações de dados aqui */}
        </View>
      )}

      {!dataRelatorio && !isLoading && (
          <Text style={styles.emptyText}>Clique no botão para gerar o relatório.</Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  reportContainer: { marginTop: 30, padding: 15, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  reportTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  reportItem: { fontSize: 16, marginBottom: 5 },
  emptyText: { marginTop: 30, textAlign: 'center', color: '#666' }
});

export default RelatoriosScreen;
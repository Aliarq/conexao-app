import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Image, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useData } from '../context/DataContext';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'; 

import FundoEstrelado from '../assets/images/fundo_estrelado.png'; 
import LogoConexao from '../assets/images/logo_conexao_neon.png';

const DashboardScreen = ({ navigation }) => {
  const { userData, logout } = useData();
  const mockMemberCount = 45; 

  const navigateTo = (screenName) => {
    navigation.navigate(screenName);
  };

  return (
    // 1. resizeMode="cover" aqui garante o preenchimento total
    <ImageBackground source={FundoEstrelado} style={styles.background} resizeMode="cover">
      
      {/* 2. StatusBar transparente para as estrelas irem até o topo da tela */}
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.contentContainer}> 
          
          {/* Header com Logo e Botão de Logout */}
          <View style={styles.header}>
            <Image source={LogoConexao} style={styles.logo} />
            <TouchableOpacity onPress={logout} style={styles.logoutButton}>
              <Ionicons name="log-out-outline" size={30} color="#E0E0E0" />
            </TouchableOpacity>
          </View>w

          {/* Boas-vindas e Informações */}
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>Bem-vindo, {userData?.name || 'ao Conexão Estoril'}!</Text>
            <Text style={styles.subtitleText}>Painel de Controle</Text>
            <Text style={styles.membersCount}>Total de Membros: {mockMemberCount}</Text>
          </View>

          {/* Grid de Cards de Navegação */}
          <View style={styles.cardsGrid}>
            {/* Card Check-in */}
            <TouchableOpacity style={styles.card} onPress={() => navigateTo('Checkin')}>
              <View style={styles.cardContent}>
                <MaterialCommunityIcons name="check-circle-outline" size={40} color="#007bff" />
                <Text style={styles.cardTitle}>Check-in</Text>
                <Text style={styles.cardDescription}>Registrar Presença</Text>
              </View>
            </TouchableOpacity>

            {/* Card Membros */}
            <TouchableOpacity style={styles.card} onPress={() => navigateTo('ListaMembros')}>
              <View style={styles.cardContent}>
                <Ionicons name="people-outline" size={40} color="#28a745" />
                <Text style={styles.cardTitle}>Membros</Text>
                <Text style={styles.cardDescription}>Ver Lista</Text> 
              </View>
            </TouchableOpacity>

            {/* Card Novo Cadastro */}
            <TouchableOpacity style={styles.card} onPress={() => navigateTo('CadastroJovem')}>
              <View style={styles.cardContent}>
                <Ionicons name="person-add-outline" size={40} color="#ffc107" />
                <Text style={styles.cardTitle}>Novo Cadastro</Text>
                <Text style={styles.cardDescription}>Adicionar Jovem</Text>
              </View>
            </TouchableOpacity>

            {/* Card Relatórios */}
            <TouchableOpacity style={styles.card} onPress={() => navigateTo('Relatorios')}>
              <View style={styles.cardContent}>
                <Ionicons name="stats-chart-outline" size={40} color="#dc3545" />
                <Text style={styles.cardTitle}>Relatórios</Text>
                <Text style={styles.cardDescription}>Visualizar Dados</Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%', // Garante largura total
    height: '100%', // Garante altura total
    // resizeMode removido daqui e colocado como propriedade no componente
  },
  safeArea: {
    flex: 1,
    paddingTop: 30, // Um pequeno ajuste extra para telas com notch se necessário
  },
  contentContainer: {
    flexGrow: 1, 
    padding: 20,
    paddingBottom: 40, // Espaço extra no final da rolagem
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    marginBottom: 30,
  },
  logo: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  logoutButton: {
    padding: 5,
  },
  welcomeContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.5)', 
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  subtitleText: {
    fontSize: 18,
    color: '#E0E0E0',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  membersCount: {
    fontSize: 16,
    color: '#A0A0FF',
    marginTop: 10,
    textAlign: 'center',
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%', 
    // 3. Ajuste de Transparência: 0.85 permite ver o céu levemente atrás
    backgroundColor: 'rgba(255, 255, 255, 0.85)', 
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
    minHeight: 150, 
  },
  cardContent: {
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#333',
    textAlign: 'center',
  },
  cardDescription: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
});

export default DashboardScreen;
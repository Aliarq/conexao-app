import React, { createContext, useContext, useState, useMemo } from 'react';

// 1. Criação do Contexto
const DataContext = createContext();

// 2. Provedor de Dados
export const DataProvider = ({ children }) => {
  // Exemplo de estados globais
  const [userData, setUserData] = useState(null);
  const [membros, setMembros] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Exemplo de funções de manipulação de dados
  const login = (user) => {
    setUserData(user);
  };

  const logout = () => {
    setUserData(null);
  };

  // O useMemo evita re-renderizações desnecessárias
  const contextValue = useMemo(() => ({
    userData,
    membros,
    isLoading,
    login,
    logout,
    // Adicionar aqui outras funções e dados...
  }), [userData, membros, isLoading]);

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
};

// 3. Hook para uso fácil
export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData deve ser usado dentro de um DataProvider');
  }
  return context;
};
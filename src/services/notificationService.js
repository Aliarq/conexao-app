import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Configura o handler para mostrar notificações enquanto a app está em primeiro plano
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

// 1. Função para pedir permissões
async function registerForPushNotificationsAsync() {
  let token;
  if (Constants.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      alert('Falha ao obter o token de notificação!');
      return;
    }
    
    // Obtém o token de notificação
    token = (await Notifications.getExpoPushTokenAsync()).data;
    console.log(token);
  } else {
    console.log('Use um dispositivo físico para notificações push');
  }

  // Configuração específica para Android
  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  return token;
}

// 2. Função para enviar uma notificação local (exemplo)
async function sendLocalNotification(title, body) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: title,
      body: body,
      data: { data: 'dados vão aqui' },
    },
    trigger: { seconds: 2 }, // Dispara em 2 segundos
  });
}

// 3. Função principal para iniciar o serviço (chame no App.js)
export const initNotificationService = () => {
    registerForPushNotificationsAsync();
    
    // Adicione aqui listeners para quando uma notificação é recebida ou tocada
    // const notificationListener = Notifications.addNotificationReceivedListener(notification => { ... });
    // const responseListener = Notifications.addNotificationResponseReceivedListener(response => { ... });
};

export default {
    init: initNotificationService,
    sendLocal: sendLocalNotification,
    register: registerForPushNotificationsAsync
};
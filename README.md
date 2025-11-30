# Conexão Estoril - Projeto gerado

## O que inclui
- App React Native (estrutura, telas, contexto)
- Sistema de monitoramento de faltas (marca presenças/ausências)
- Hook que dispara notificação quando um membro atinge 2 faltas seguidas
- Exemplo de servidor (Node/Express) que envia mensagem via Twilio WhatsApp API
- Assets (logo SVG + PNG, backgrounds)

## Como usar (App)
1. Instale dependências no projeto (React Native/Expo):
   - @react-native-async-storage/async-storage
   - @react-navigation/native
   - @react-navigation/stack
   - react-native-safe-area-context
   - react-native-gesture-handler
   - react-native-reanimated
2. Copie os arquivos para sua pasta de projeto, ou abra este diretório no VSCode.

## Servidor (WhatsApp)
1. Vá para /server, copie .env.example para .env e preencha com suas credenciais Twilio.
2. `npm install express twilio body-parser cors dotenv`
3. `node server.js`
4. Altere SERVER_URL em `src/services/notificationService.js` para apontar para seu servidor (ex: https://meu-servidor.ngrok.io)

Nota: Para enviar mensagens WhatsApp via Twilio você precisa configurar sandbox do Twilio ou usar WhatsApp Business API aprovada.\n
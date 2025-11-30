// Simple Express server to send WhatsApp via Twilio
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const twilio = require('twilio');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_WHATSAPP_FROM; // e.g. 'whatsapp:+1415XXXXXXX'

const client = twilio(accountSid, authToken);

app.post('/send-whatsapp', async (req, res) => {
  const { phone, name } = req.body;
  if (!phone) return res.status(400).json({ error: 'phone required' });
  if (!accountSid || !authToken) return res.status(500).json({ error: 'Twilio not configured' });

  const text = `Olá ${name || ''}! Sentimos sua falta nas últimas reuniões. Você está bem? Quer que alguém entre em contato com você?`;

  try {
    const message = await client.messages.create({
      from: fromNumber,
      to: `whatsapp:+${phone.replace(/[^0-9]/g,'')}`,
      body: text
    });
    res.json({ success: true, sid: message.sid });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

const port = process.env.PORT || 3333;
app.listen(port, ()=>console.log('Server running on', port));
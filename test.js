const WebSocket = require('ws');

const ws = new WebSocket('wss://192.168.10.65:3001', {
  rejectUnauthorized: false
});

ws.on('open', () => {
  console.log('CONNECTED');

  const msg = {
    type: "register",
    id: "register_0",
    payload: {
      pairingType: "PROMPT",
      manifest: {
        manifestVersion: 1,
        appVersion: "1.0",
        signed: {
          appId: "com.node.test",
          vendorId: "node",
          timestamp: new Date().toISOString()
        },
        permissions: [
          "CONTROL_POWER",
          "CONTROL_AUDIO",
          "LAUNCH",
          "LAUNCH_WEBAPP",
          "READ_INSTALLED_APPS"
        ]
      }
    }
  };

  console.log('SENDING REGISTER');
  ws.send(JSON.stringify(msg));
});

ws.on('message', (data) => {
  console.log('RESPONSE:');
  console.log(data.toString());

  try {
    const msg = JSON.parse(data.toString());

    // ako TV ikad pošalje client-key
    if (msg.payload && msg.payload['client-key']) {
      console.log('🔥 GOT CLIENT KEY:');
      console.log(msg.payload['client-key']);
    }

  } catch (e) {}
});

ws.on('close', (c, r) => {
  console.log('CLOSED', c, r.toString());
});

ws.on('error', console.error);
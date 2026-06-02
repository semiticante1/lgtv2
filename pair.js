const WebSocket = require('ws');

let clientKey = null;

const ws = new WebSocket('wss://192.168.10.65:3001', {
  rejectUnauthorized: false
});

ws.on('open', () => {
  console.log('CONNECTED');

  ws.send(JSON.stringify({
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
          "LAUNCH_WEBAPP"
        ]
      }
    }
  }));

  console.log('REGISTER SENT');
});

ws.on('message', (data) => {
  console.log('TV RESPONSE:', data.toString());

  try {
    const msg = JSON.parse(data.toString());

    if (msg?.payload?.['client-key']) {
      clientKey = msg.payload['client-key'];

      console.log('🔥 CLIENT KEY:', clientKey);

      // ✅ ODMAH nakon pairing-a pokreni Netflix
      launchApp('netflix');
    }

  } catch (e) {}
});

function launchApp(appId) {
  if (!clientKey) {
    console.log('⏳ Waiting for clientKey...');
    return;
  }

  ws.send(JSON.stringify({
    type: "request",
    id: "launch_1",
    uri: "ssap://system.launcher/launch",
    payload: {
      id: appId
    }
  }));

  console.log('🚀 Launch sent:', appId);
}

ws.on('close', (c, r) => {
  console.log('CLOSED', c, r.toString());
});

ws.on('error', console.error);

//neki dodaatni kod here, npr. funkcija za gašenje TV-a nakon 10 sekundi
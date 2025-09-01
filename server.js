const WebSocket = require('ws');
const express = require('express');
const http = require('http');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// WebSocket接続の管理
const clients = new Set();

wss.on('connection', (ws) => {
  console.log('新しいクライアントが接続しました');
  clients.add(ws);

  // クライアントからメッセージを受信
  ws.on('message', (message) => {
    console.log('受信したメッセージ:', message.toString());
    
    // 全てのクライアントにメッセージをブロードキャスト
    broadcast(message.toString());
  });

  // 接続が切れた時の処理
  ws.on('close', () => {
    console.log('クライアントが切断しました');
    clients.delete(ws);
  });

  // 接続時にウェルカムメッセージを送信
  ws.send(JSON.stringify({
    type: 'welcome',
    message: 'WebSocketサーバーに接続しました',
    timestamp: new Date().toISOString()
  }));
});

// 全クライアントにメッセージをブロードキャスト
function broadcast(message) {
  const data = {
    type: 'broadcast',
    message: message,
    timestamp: new Date().toISOString()
  };

  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

// 定期的にサーバーからメッセージを送信（デモ用）
setInterval(() => {
  const demoMessage = `サーバーからの定期メッセージ: ${new Date().toLocaleTimeString()}`;
  broadcast(demoMessage);
}, 10000); // 10秒ごと

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`WebSocketサーバーがポート${PORT}で起動しました`);
});
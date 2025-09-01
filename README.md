# Angular WebSocket リアルタイム通信デモ

このプロジェクトは、Angular + WebSocketを使用したリアルタイム通信システムのデモアプリケーションです。サーバーからメッセージを送信し、ブラウザにリアルタイムで反映される仕組みを実装しています。

## 🚀 機能

- **リアルタイム通信**: WebSocketを使用した双方向通信
- **メッセージ送信**: ブラウザからサーバーへメッセージ送信
- **自動ブロードキャスト**: 全接続クライアントへのメッセージ配信
- **接続状態表示**: WebSocket接続状態のリアルタイム表示
- **定期メッセージ**: サーバーからの定期的なメッセージ送信（10秒ごと）
- **メッセージ履歴**: 受信したメッセージの履歴表示
- **レスポンシブデザイン**: モバイル対応のUI

## 📁 プロジェクト構成

```
angular_websocket/
├── server/                    # WebSocketサーバー
│   ├── package.json
│   └── server.js
├── angular-websocket-app/     # Angularアプリケーション
│   ├── src/
│   │   └── app/
│   │       ├── app.ts         # メインコンポーネント
│   │       ├── app.html       # テンプレート
│   │       ├── app.css        # スタイル
│   │       └── websocket.service.ts  # WebSocketサービス
│   └── package.json
└── README.md
```

## 🛠️ セットアップ

### 前提条件

- Node.js (v18以上)
- npm

### インストールと起動

1. **サーバーのセットアップ**
   ```bash
   cd server
   npm install
   npm start
   ```
   WebSocketサーバーがポート3000で起動します。

2. **Angularアプリケーションのセットアップ**
   ```bash
   cd angular-websocket-app
   npm install
   npx ng serve --host 0.0.0.0 --port 4200
   ```
   Angularアプリケーションがポート4200で起動します。

3. **アクセス**
   ブラウザで `http://localhost:4200` にアクセス

## 💻 使用方法

1. ブラウザでアプリケーションにアクセスすると、自動的にWebSocketサーバーに接続されます
2. 接続状態が画面右上に表示されます（緑：接続中、赤：切断中）
3. テキストボックスにメッセージを入力して「送信」ボタンをクリック
4. 送信されたメッセージは全ての接続クライアントにリアルタイムで配信されます
5. サーバーからは10秒ごとに定期メッセージが送信されます
6. 「クリア」ボタンでメッセージ履歴をクリアできます

## 🔧 技術仕様

### フロントエンド (Angular)
- **Angular 20**: 最新版のAngularフレームワーク
- **WebSocket API**: ネイティブWebSocket APIを使用
- **RxJS**: リアクティブプログラミングでWebSocket通信を管理
- **TypeScript**: 型安全性を確保

### バックエンド (Node.js)
- **Node.js**: サーバーサイドJavaScript実行環境
- **ws**: WebSocketサーバーライブラリ
- **Express**: HTTPサーバーフレームワーク

### WebSocket通信仕様

#### メッセージ形式
```json
{
  "type": "welcome|broadcast",
  "message": "メッセージ内容",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### メッセージタイプ
- `welcome`: 接続時のウェルカムメッセージ
- `broadcast`: ブロードキャストメッセージ

## 🎨 UI/UX特徴

- **モダンなデザイン**: Material Designインスパイアの美しいUI
- **レスポンシブ対応**: PC・タブレット・スマートフォンに対応
- **リアルタイム状態表示**: 接続状態やメッセージの即座な反映
- **使いやすいインターフェース**: 直感的な操作が可能

## 🔧 カスタマイズ

### サーバー側の設定変更
- `server/server.js` の `PORT` 変数でポート番号を変更
- 定期メッセージの間隔は `setInterval` の値（現在10000ms）で調整

### Angular側の設定変更
- `websocket.service.ts` の接続URLを変更可能
- 再接続間隔の調整（現在3秒）
- UIコンポーネントのカスタマイズ

## 🚀 本番環境への展開

1. **サーバー**
   ```bash
   cd server
   npm install --production
   NODE_ENV=production npm start
   ```

2. **Angular**
   ```bash
   cd angular-websocket-app
   npm run build
   # dist/ フォルダの内容をWebサーバーに配置
   ```

## 📝 開発メモ

- WebSocket接続は自動再接続機能付き
- エラーハンドリングを適切に実装
- メモリリークを防ぐためのクリーンアップ処理を実装
- セキュリティ考慮事項（本番環境では適切な認証・認可が必要）

## 🤝 貢献

プルリクエストやイシューの報告を歓迎します。開発に参加される場合は、以下の手順に従ってください：

1. このリポジトリをフォーク
2. 機能ブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📄 ライセンス

このプロジェクトはMITライセンスの下で公開されています。
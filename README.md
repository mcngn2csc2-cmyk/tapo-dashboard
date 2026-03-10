# Tapo H100 ダッシュボード

## 🔧 事前準備（初回のみ）

### 1. Node.js のインストール
https://nodejs.org/ja/ から **LTS版** をダウンロードしてインストール

### 2. Python のインストール
https://www.python.org/downloads/ から最新版をダウンロードしてインストール
> ⚠️ インストール時に「Add Python to PATH」に **必ずチェック**を入れること

---

## 🚀 起動方法

### ① バックエンド（FastAPI）を起動

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

> http://localhost:8000 で起動。
> http://localhost:8000/docs でAPIの一覧が見られる（便利！）

### ② フロントエンド（React）を起動（別のターミナルで）

```bash
cd frontend
npm install
npm run dev
```

> http://localhost:5173 をブラウザで開くとダッシュボードが見られる！

---

## 📁 ファイル構成

```
Tapo/
├── backend/
│   ├── main.py          ← FastAPI アプリ本体
│   ├── mock_data.py     ← ダミーデータ生成（センサー購入後ここを書き換える）
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.tsx               ← メイン画面
    │   ├── types.ts              ← 型定義
    │   └── components/
    │       ├── SensorCard.tsx    ← センサーカード
    │       └── TempHumidChart.tsx← 温湿度グラフ
    └── package.json
```

---

## 🔌 センサー購入後の切り替え方法

`backend/mock_data.py` の各関数を `tapo` ライブラリを使った実装に差し替えるだけでOK！

```bash
pip install tapo
```

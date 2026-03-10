# Tapo H100 ハブ・センサー コントロール アプリ開発要件

## 📋 プロジェクト概要

TP-Link Tapoのハブ（H100）および接続センサーを、**自作WindowsアプリケーションまたはPythonスクリプト**からローカルネットワーク経由でコントロール・監視するプロジェクト。

---

## 🎯 開発対象デバイス

| デバイス | 型番 | 役割 |
|----------|------|------|
| スマートハブ | **H100** | センサーの親機、ローカルAPIの窓口 |
| 温湿度センサー | KE100 / T310 / T315 | 温度・湿度の取得 |
| 開閉センサー | T110 | ドア・窓の開閉検知 |
| 動体センサー | T100 | 人感・動体検知 |
| 水漏れセンサー | T300 | 水漏れ検知 |

> ※ 実際に手元にあるセンサーの型番を確認して絞り込むこと

---

## 🛠️ 技術スタック候補

### Option A: C# / .NET（Windowsアプリ向け）

**推奨ライブラリ:**
- [`TapoConnect`](https://www.nuget.org/packages/TapoConnect/) (NuGet) — クラウド＆ローカルIP対応の非公式C#SDK
- [`tapo-devices`](https://github.com/apdevelop/tapo-devices) — ローカルネットワーク専用、.NET5ベース

**特徴:**
- WinForms / WPF / MAUI でGUIアプリ化しやすい
- MACアドレスからIPを自動検索する機能あり（TapoConnect）
- NuGetで簡単インストール

```csharp
// TapoConnect 使用例
var cloudClient = new TapoCloudClient();
var deviceClient = new TapoDeviceClient();

var cloudKey = await cloudClient.LoginAsync("<email>", "<password>");
var deviceResult = await cloudClient.ListDevicesAsync(cloudKey.Token);

// デバイスをIPで直接操作
TapoDeviceKey deviceKey = await deviceClient.LoginByIpAsync("<email>", "<password>", "<ip>");
var info = await deviceClient.GetDeviceInfoAsync(deviceKey);
```

---

### Option B: Python（スクリプト・軽量ツール向け）

**推奨ライブラリ:**
- [`tapo`](https://pypi.org/project/tapo/) (PyPI) — Rustベースで高速、H100ハブ対応済み
- [`python-kasa`](https://python-kasa.readthedocs.io/) — TP-Link全般対応の老舗ライブラリ

**特徴:**
- `pip install tapo` で即使用可能
- H100ハブ経由でKE100などのサブデバイスにアクセス可能
- CLIツールとしても使いやすい

```python
# tapo ライブラリ使用例
import asyncio
from tapo import ApiClient

async def main():
    client = ApiClient("<tapo-email>", "<tapo-password>")
    hub = await client.h100("<device-ip>")
    
    device_info = await hub.get_device_info()
    print(device_info)
    
    # 子デバイス（センサー）の一覧取得
    children = await hub.get_child_device_list()
    for child in children:
        print(child)

asyncio.run(main())
```

---

## 🔐 認証情報

| 項目 | 内容 |
|------|------|
| 認証方式 | Tapoアカウント（メール＋パスワード） |
| 通信方式 | ローカルLAN経由（クラウド不要も可） |
| プロトコル | KLAP（新方式）または Passthrough（旧方式） |
| デバイスIPの固定 | ルーターでH100のIPを固定推奨 |

> ⚠️ **注意:** Tapoの公式APIは非公開。すべてリバースエンジニアリングによる非公式実装。ファームウェアアップデートで動作が変わる可能性あり。

---

## 📐 実装すべき機能（優先度順）

### Phase 1 - 基本接続
- [ ] Tapoアカウントで認証
- [ ] H100ハブへのローカル接続
- [ ] 接続済みセンサーの一覧取得
- [ ] 各センサーのデバイス情報取得

### Phase 2 - センサーデータ取得
- [ ] 温度・湿度の読み取り（T310/T315）
- [ ] 開閉状態の読み取り（T110）
- [ ] 動体検知状態の読み取り（T100）
- [ ] 定期ポーリング（例: 30秒ごと）

### Phase 3 - 応用
- [ ] データのログ保存（CSV / SQLite）
- [ ] 閾値アラート（例: 温度が30°C超えたら通知）
- [ ] GUI表示（C#の場合）またはWebダッシュボード（Pythonの場合）

---

## 🚀 開発スタート手順

### C# の場合
```bash
dotnet new wpf -n TapoHubController
cd TapoHubController
dotnet add package TapoConnect
```

### Python の場合
```bash
pip install tapo
# または
pip install python-kasa
```

---

## 🔗 参考リンク

- [tapo (PyPI)](https://pypi.org/project/tapo/)
- [tapo (GitHub / Rust + Python)](https://github.com/mihai-dinculescu/tapo)
- [TapoConnect (NuGet / C#)](https://www.nuget.org/packages/TapoConnect/)
- [tapo-devices (GitHub / C#)](https://github.com/apdevelop/tapo-devices)
- [python-kasa (ドキュメント)](https://python-kasa.readthedocs.io/)
- [Tapo API リバースエンジニアリング解説](https://dev.to/ad1s0n/reverse-engineering-tp-link-tapos-rest-api-part-1-4g6)

---

## 💬 Claude Codeへの指示例

このファイルをClaude Codeに渡した上で、以下のように指示してください：

```
このREADMEをベースに、PythonでTapo H100ハブに接続して
配下のセンサーデータを定期取得するスクリプトを作成してください。
まずOption B（tapoライブラリ）で実装してください。
```

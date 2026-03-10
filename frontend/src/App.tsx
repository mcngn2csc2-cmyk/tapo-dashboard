import { useEffect, useState, useCallback } from "react";
import { Sensor, HistoryPoint, TempHumiditySensor } from "./types";
import SensorCard from "./components/SensorCard";
import TempHumidChart from "./components/TempHumidChart";

const POLL_INTERVAL_MS = 30_000; // 30秒ごとに更新

export default function App() {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [histories, setHistories] = useState<Record<string, HistoryPoint[]>>({});
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [error, setError] = useState<string>("");

  // センサー一覧を取得
  const fetchSensors = useCallback(async () => {
    try {
      const res = await fetch("/api/sensors");
      if (!res.ok) throw new Error("センサーデータの取得に失敗しました");
      const data: Sensor[] = await res.json();
      setSensors(data);
      setLastUpdated(new Date().toLocaleTimeString("ja-JP"));
      setError("");
    } catch (e) {
      setError("バックエンドに接続できません。サーバーが起動しているか確認してください。");
    }
  }, []);

  // 温湿度センサーの履歴を取得
  const fetchHistories = useCallback(async (sensorList: Sensor[]) => {
    const tempSensors = sensorList.filter((s) => s.type === "temperature_humidity");
    const results: Record<string, HistoryPoint[]> = {};
    await Promise.all(
      tempSensors.map(async (s) => {
        const res = await fetch(`/api/sensors/${s.id}/history?minutes=60`);
        if (res.ok) results[s.id] = await res.json();
      })
    );
    setHistories(results);
  }, []);

  useEffect(() => {
    const init = async () => {
      await fetchSensors();
    };
    init();
    const timer = setInterval(fetchSensors, POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [fetchSensors]);

  // センサー一覧が更新されたら履歴も取得
  useEffect(() => {
    if (sensors.length > 0) fetchHistories(sensors);
  }, [sensors, fetchHistories]);

  const tempSensors = sensors.filter((s): s is TempHumiditySensor => s.type === "temperature_humidity");

  return (
    <div style={{ minHeight: "100vh", padding: "32px 24px" }}>
      {/* ヘッダー */}
      <header style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#f1f5f9" }}>
          🏠 Tapo H100 ダッシュボード
        </h1>
        {lastUpdated && (
          <p style={{ color: "#64748b", fontSize: "13px", marginTop: "6px" }}>
            最終更新: {lastUpdated}　（30秒ごとに自動更新）
          </p>
        )}
      </header>

      {/* エラー表示 */}
      {error && (
        <div
          style={{
            background: "#450a0a",
            border: "1px solid #ef4444",
            borderRadius: "12px",
            padding: "16px 20px",
            color: "#fca5a5",
            marginBottom: "24px",
          }}
        >
          ⚠️ {error}
        </div>
      )}

      {/* センサーカード グリッド */}
      {sensors.length > 0 && (
        <section style={{ marginBottom: "40px" }}>
          <h2 style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "16px", letterSpacing: "0.05em" }}>
            センサー状態
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "16px",
            }}
          >
            {sensors.map((s) => (
              <SensorCard key={s.id} sensor={s} />
            ))}
          </div>
        </section>
      )}

      {/* 温湿度グラフ */}
      {tempSensors.length > 0 && (
        <section>
          <h2 style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "16px", letterSpacing: "0.05em" }}>
            温湿度グラフ
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {tempSensors.map((s) =>
              histories[s.id] ? (
                <TempHumidChart key={s.id} sensorName={s.name} data={histories[s.id]} />
              ) : null
            )}
          </div>
        </section>
      )}
    </div>
  );
}

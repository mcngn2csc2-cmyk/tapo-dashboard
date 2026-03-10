import { Sensor } from "../types";

interface Props {
  sensor: Sensor;
}

export default function SensorCard({ sensor }: Props) {
  const cardStyle: React.CSSProperties = {
    background: "#1e293b",
    borderRadius: "16px",
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    border: "1px solid #334155",
  };

  const renderContent = () => {
    switch (sensor.type) {
      case "temperature_humidity":
        return (
          <div style={{ display: "flex", gap: "24px" }}>
            <Stat label="🌡️ 温度" value={`${sensor.temperature}°C`} color="#f97316" />
            <Stat label="💧 湿度" value={`${sensor.humidity}%`} color="#38bdf8" />
          </div>
        );

      case "door":
        return (
          <StatusBadge
            label={sensor.is_open ? "🚪 開いています" : "🔒 閉まっています"}
            active={sensor.is_open}
            activeColor="#f97316"
            inactiveColor="#22c55e"
          />
        );

      case "motion":
        return (
          <StatusBadge
            label={sensor.motion_detected ? "🏃 動きを検知！" : "😴 動きなし"}
            active={sensor.motion_detected}
            activeColor="#a855f7"
            inactiveColor="#64748b"
          />
        );

      case "water_leak":
        return (
          <StatusBadge
            label={sensor.water_leak ? "⚠️ 水漏れ検知！" : "✅ 異常なし"}
            active={sensor.water_leak}
            activeColor="#ef4444"
            inactiveColor="#22c55e"
          />
        );
    }
  };

  return (
    <div style={cardStyle}>
      <div>
        <p style={{ fontSize: "12px", color: "#64748b", marginBottom: "4px" }}>
          📍 {sensor.location}
        </p>
        <h3 style={{ fontSize: "16px", fontWeight: "bold", color: "#f1f5f9" }}>
          {sensor.name}
        </h3>
      </div>
      {renderContent()}
      <p style={{ fontSize: "11px", color: "#475569" }}>
        最終更新: {new Date(sensor.last_updated).toLocaleTimeString("ja-JP")}
      </p>
    </div>
  );
}

// 数値表示コンポーネント
function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div>
      <p style={{ fontSize: "12px", color: "#94a3b8" }}>{label}</p>
      <p style={{ fontSize: "28px", fontWeight: "bold", color }}>{value}</p>
    </div>
  );
}

// 状態バッジコンポーネント
function StatusBadge({
  label,
  active,
  activeColor,
  inactiveColor,
}: {
  label: string;
  active: boolean;
  activeColor: string;
  inactiveColor: string;
}) {
  const color = active ? activeColor : inactiveColor;
  return (
    <div
      style={{
        background: `${color}22`,
        border: `1px solid ${color}`,
        borderRadius: "8px",
        padding: "10px 16px",
        color,
        fontWeight: "bold",
        fontSize: "15px",
      }}
    >
      {label}
    </div>
  );
}

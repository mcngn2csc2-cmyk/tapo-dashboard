import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { HistoryPoint } from "../types";

interface Props {
  sensorName: string;
  data: HistoryPoint[];
}

export default function TempHumidChart({ sensorName, data }: Props) {
  // タイムスタンプを「HH:MM」形式に変換
  const formatted = data.map((d) => ({
    ...d,
    time: new Date(d.timestamp).toLocaleTimeString("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }));

  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: "16px",
        padding: "24px",
        border: "1px solid #334155",
      }}
    >
      <h3 style={{ color: "#f1f5f9", marginBottom: "20px", fontSize: "16px" }}>
        📈 {sensorName}（過去60分）
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={formatted}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            dataKey="time"
            stroke="#475569"
            tick={{ fontSize: 11, fill: "#64748b" }}
            interval={9}
          />
          <YAxis
            yAxisId="temp"
            orientation="left"
            stroke="#f97316"
            tick={{ fontSize: 11, fill: "#f97316" }}
            domain={["auto", "auto"]}
            unit="°C"
          />
          <YAxis
            yAxisId="humid"
            orientation="right"
            stroke="#38bdf8"
            tick={{ fontSize: 11, fill: "#38bdf8" }}
            domain={["auto", "auto"]}
            unit="%"
          />
          <Tooltip
            contentStyle={{ background: "#0f172a", border: "1px solid #334155", borderRadius: "8px" }}
            labelStyle={{ color: "#94a3b8" }}
          />
          <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "13px" }} />
          <Line
            yAxisId="temp"
            type="monotone"
            dataKey="temperature"
            stroke="#f97316"
            strokeWidth={2}
            dot={false}
            name="温度 (°C)"
          />
          <Line
            yAxisId="humid"
            type="monotone"
            dataKey="humidity"
            stroke="#38bdf8"
            strokeWidth={2}
            dot={false}
            name="湿度 (%)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

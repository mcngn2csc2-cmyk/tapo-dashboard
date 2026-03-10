"""
Tapo H100 ダッシュボード バックエンド API
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from mock_data import get_all_sensors, get_sensor_history, SENSORS

app = FastAPI(title="Tapo H100 ダッシュボード API", version="1.0.0")

# フロントエンド（React dev server）からのアクセスを許可
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/sensors")
def list_sensors():
    """全センサーの現在状態を返す"""
    return get_all_sensors()


@app.get("/api/sensors/{sensor_id}/history")
def sensor_history(sensor_id: str, minutes: int = 60):
    """
    指定センサーの過去N分間の履歴データを返す
    （温湿度センサーのみ対応）
    """
    sensor = next((s for s in SENSORS if s["id"] == sensor_id), None)
    if sensor is None:
        raise HTTPException(status_code=404, detail="センサーが見つかりません")
    if sensor["type"] != "temperature_humidity":
        raise HTTPException(status_code=400, detail="温湿度センサーのみ履歴取得できます")

    return get_sensor_history(sensor_id, minutes)


@app.get("/health")
def health():
    return {"status": "ok"}

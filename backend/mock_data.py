"""
モックデータ生成モジュール
センサー購入後は、このファイルをtapoライブラリの実装に差し替えるだけでOK！
"""

import random
from datetime import datetime, timedelta


# センサーの初期定義
SENSORS = [
    {"id": "t310_living", "name": "リビング 温湿度計", "type": "temperature_humidity", "location": "リビング"},
    {"id": "t310_bedroom", "name": "寝室 温湿度計",    "type": "temperature_humidity", "location": "寝室"},
    {"id": "t110_front",   "name": "玄関 開閉センサー", "type": "door",                "location": "玄関"},
    {"id": "t100_hall",    "name": "廊下 動体センサー", "type": "motion",              "location": "廊下"},
    {"id": "t300_kitchen", "name": "キッチン 水漏れセンサー", "type": "water_leak",    "location": "キッチン"},
]

# センサーごとの状態を保持（ポーリングごとに少しずつ変化させる）
_state = {
    "t310_living":  {"temperature": 24.5, "humidity": 55.0},
    "t310_bedroom": {"temperature": 23.0, "humidity": 58.0},
    "t110_front":   {"is_open": False},
    "t100_hall":    {"motion_detected": False},
    "t300_kitchen": {"water_leak": False},
}


def _drift(value: float, min_val: float, max_val: float, step: float = 0.3) -> float:
    """現在値から少しだけランダムに変化させる"""
    new_val = value + random.uniform(-step, step)
    return round(max(min_val, min(max_val, new_val)), 1)


def get_all_sensors():
    """全センサーの現在状態を返す"""
    result = []
    for sensor in SENSORS:
        sid = sensor["id"]
        data = {"id": sid, "name": sensor["name"], "type": sensor["type"],
                "location": sensor["location"], "last_updated": datetime.now().isoformat()}

        if sensor["type"] == "temperature_humidity":
            # 温度・湿度を少しずつ変化
            _state[sid]["temperature"] = _drift(_state[sid]["temperature"], 15.0, 40.0)
            _state[sid]["humidity"]    = _drift(_state[sid]["humidity"],    20.0, 90.0)
            data["temperature"] = _state[sid]["temperature"]
            data["humidity"]    = _state[sid]["humidity"]

        elif sensor["type"] == "door":
            # 5%の確率で開閉状態が変わる
            if random.random() < 0.05:
                _state[sid]["is_open"] = not _state[sid]["is_open"]
            data["is_open"] = _state[sid]["is_open"]

        elif sensor["type"] == "motion":
            # 10%の確率で動体検知
            _state[sid]["motion_detected"] = random.random() < 0.10
            data["motion_detected"] = _state[sid]["motion_detected"]

        elif sensor["type"] == "water_leak":
            # 1%の確率で水漏れ検知
            _state[sid]["water_leak"] = random.random() < 0.01
            data["water_leak"] = _state[sid]["water_leak"]

        result.append(data)
    return result


def get_sensor_history(sensor_id: str, minutes: int = 60):
    """過去N分間の履歴データを生成して返す（温湿度センサーのみ）"""
    history = []
    now = datetime.now()
    temp  = 24.0
    humid = 55.0

    for i in range(minutes, -1, -1):
        temp  = _drift(temp,  15.0, 40.0)
        humid = _drift(humid, 20.0, 90.0)
        history.append({
            "timestamp":   (now - timedelta(minutes=i)).isoformat(),
            "temperature": temp,
            "humidity":    humid,
        })
    return history

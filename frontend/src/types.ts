// センサーの型定義

export type SensorType = "temperature_humidity" | "door" | "motion" | "water_leak";

export interface BaseSensor {
  id: string;
  name: string;
  type: SensorType;
  location: string;
  last_updated: string;
}

export interface TempHumiditySensor extends BaseSensor {
  type: "temperature_humidity";
  temperature: number;
  humidity: number;
}

export interface DoorSensor extends BaseSensor {
  type: "door";
  is_open: boolean;
}

export interface MotionSensor extends BaseSensor {
  type: "motion";
  motion_detected: boolean;
}

export interface WaterLeakSensor extends BaseSensor {
  type: "water_leak";
  water_leak: boolean;
}

export type Sensor = TempHumiditySensor | DoorSensor | MotionSensor | WaterLeakSensor;

export interface HistoryPoint {
  timestamp: string;
  temperature: number;
  humidity: number;
}

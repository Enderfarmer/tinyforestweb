type Direction = "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";
interface WeatherData {
    temperature: number;
    humidity: number;
    co2: number;
    PM2p5: number;
    PM5: number;
    PM7p5: number;
    PM10: number;
    soilMoisture: number;
    NOX: number;
    airPressure: number;
    isMock?: boolean;
}

interface AdvancedWeatherData extends WeatherData {
    rain: number;
    windSpeed: number;
    windDirection: Direction;
    uvRadiation: number;
}

export type { WeatherData, AdvancedWeatherData };

export type WeatherPoint =
    | "Stiftsgymnasium"
    | "Tiny Forest 1 - Wald"
    | "Tiny Forest 1 - Kontrollstation"
    | "Tiny Forest 2 - Wald"
    | "Tiny Forest 2 - Kontrollstation";

export { weatherPoints } from "./api.ts";
export type Unit = "ppm" | "°C" | "%" | "mm" | "µg/m³" | "m/s" | "hPa" | "";
export type FullDataList = {
    [key in WeatherPoint]: AdvancedWeatherData;
};
export type DataParam = keyof AdvancedWeatherData;
type MonoParamEntry = {
    time: number;
    value: number;
};
export type ParamTimeline = MonoParamEntry[];
export const dataParams: DataParam[] = [
    "rain",
    "windSpeed",
    "windDirection",
    "uvRadiation",
    "temperature",
    "humidity",
    "co2",
    "PM2p5",
    "PM5",
    "PM7p5",
    "PM10",
    "soilMoisture",
    "airPressure",
    "NOX",
];

export type Line = {
    x1: number;
    x2: number;
    startY: number;
    m: number;
    minActualValue: number;
    mForActualValue: number;
};

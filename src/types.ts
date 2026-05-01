type PM_TYPE = 10 | 7.5 | 5 | 2.5;
type Direction = "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";
interface WeatherData {
    temperature: number;
    humidity: number;
    co2: number;
    PM: PM_TYPE;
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
    soilPressure: number;
}

export type { WeatherData, AdvancedWeatherData };

export type WeatherPoint =
    | "Stiftsgymnasium"
    | "Tiny Forest 1 - Wald"
    | "Tiny Forest 1 - Kontrollstation"
    | "Tiny Forest 2 - Wald"
    | "Tiny Forest 2 - Kontrollstation";

export { weatherPoints } from "./api.ts";

export type FullDataList = {
    [key in WeatherPoint]: WeatherData;
};

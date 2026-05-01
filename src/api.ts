import { AdvancedWeatherData, WeatherData, WeatherPoint } from "./types";

const API_BASE_URL = "http://localhost:8080/api/weather";

export const mock: AdvancedWeatherData = {
    rain: 0,
    windSpeed: 2,
    windDirection: "N",
    uvRadiation: 1,
    soilPressure: 0,
    temperature: 20,
    humidity: 50,
    co2: 2,
    PM: 7.5,
    soilMoisture: 30,
    airPressure: 1013,
    NOX: 0.1,
    isMock: true,
};
export default async function fetchWeatherData(
    point: WeatherPoint,
): Promise<AdvancedWeatherData | WeatherData> {
    return (await fetch(`${API_BASE_URL}/${point.toLowerCase()}`)).json();
}
export const weatherPoints = [
    "Stiftsgymnasium",
    "Tiny Forest 1 - Wald",
    "Tiny Forest 1 - Kontrollstation",
    "Tiny Forest 2 - Wald",
    "Tiny Forest 2 - Kontrollstation",
];

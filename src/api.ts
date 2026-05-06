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
    try {
        const response = await fetch(`${API_BASE_URL}/${point.toLowerCase()}`);
        if (!response.ok) {
            return new Promise(() => {
                const data: AdvancedWeatherData = {
                    rain: Math.random() * 10,
                    temperature: Math.random() * 30,
                    co2: Math.random() * 1000,
                    PM: Math.random() > 0.5 ? 5 : 7.5,
                    windSpeed: Math.random() * 5,
                    windDirection: "NE",
                    uvRadiation: 1,
                    soilPressure: Math.random() * 10,
                    humidity: Math.max(20, Math.random() * 70),
                    soilMoisture: Math.random() * 90,
                    NOX: 1,
                    airPressure: Math.max(700, Math.random() * 1014),
                };
                return data;
            });
        }
        const data = response.json();
        return data;
    } catch {
        const data: AdvancedWeatherData = {
            rain: Math.random() * 10,
            temperature: Math.random() * 30,
            co2: Math.random() * 1000,
            PM: Math.random() > 0.5 ? 5 : 7.5,
            windSpeed: Math.random() * 5,
            windDirection: "NE",
            uvRadiation: 1,
            soilPressure: Math.random() * 10,
            humidity: Math.max(20, Math.random() * 70),
            soilMoisture: Math.random() * 90,
            NOX: 1,
            airPressure: Math.max(700, Math.random() * 1014),
        };
        return data;
    }
}
export const weatherPoints = [
    "Stiftsgymnasium",
    "Tiny Forest 1 - Wald",
    "Tiny Forest 1 - Kontrollstation",
    "Tiny Forest 2 - Wald",
    "Tiny Forest 2 - Kontrollstation",
];

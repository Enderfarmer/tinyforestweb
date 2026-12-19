import {
    AdvancedWeatherData,
    DataParam,
    ParamTimeline,
    WeatherData,
    WeatherPoint,
} from "./types";

const API_BASE_URL = "http://localhost:8080/api/weather";

export const mock: AdvancedWeatherData = {
    rain: 0,
    windSpeed: 2,
    windDirection: "N",
    uvRadiation: 1,
    temperature: -10,
    humidity: 50,
    co2: 2,
    PM2p5: 7.5,
    PM5: 7.5,
    PM7p5: 7.5,
    PM10: 7.5,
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
                    temperature: Math.random() * -20,
                    co2: Math.random() * 1000,
                    PM2p5: Math.random() * 50,
                    PM5: Math.random() * 50,
                    PM7p5: Math.random() * 50,
                    PM10: Math.random() * 50,
                    windSpeed: Math.random() * 5,
                    windDirection: "NE",
                    uvRadiation: 1,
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
            temperature: Math.random() * -20,
            co2: Math.random() * 1000,
            PM2p5: Math.random() * 50,
            PM5: Math.random() * 50,
            PM7p5: Math.random() * 50,
            PM10: Math.random() * 50,
            windSpeed: Math.random() * 5,
            windDirection: "NE",
            uvRadiation: 1,
            humidity: Math.max(20, Math.random() * 70),
            soilMoisture: Math.random() * 90,
            NOX: 1,
            airPressure: Math.max(700, Math.random() * 1014),
        };
        return data;
    }
}
export async function fetchWeatherDataForTime(
    point: WeatherPoint,
    start: Date,
    end: Date,
    param: DataParam,
): Promise<ParamTimeline> {
    try {
        return (
            await fetch(
                `${API_BASE_URL}/api/interval/${point}/${param.toLowerCase()}`,
                {
                    body: new URLSearchParams({
                        start: start.getTime().toString(),
                        end: end.getTime().toString(),
                    }),
                },
            )
        ).json();
    } finally {
        // const yearDifference = end.getFullYear() - start.getFullYear();
        // const monthDifference = (end.getMonth() - start.getMonth() + 12) % 12;
        // const dayDifference =
        //     ((end.getDate() - start.getDate() + 31) % 31) +
        //     yearDifference * 365 +
        //     monthDifference * 30;
        const dataPointArray: ParamTimeline = [];
        const steps = 10;
        const stepSize = (end.getTime() - start.getTime()) / steps;
        // const iCoef = dayDifference > 5 ? 1000 * 60 * 60 * 24 : 10;
        // const limitValue = dayDifference > 5 ? dayDifference : 10;
        for (let i = 0; i < steps; i++) {
            let value = 0;
            switch (param) {
                case "rain":
                    value = Math.random() * 10;
                    break;
                case "temperature":
                    value = Math.random() * 30 - 20;
                    break;
                case "co2":
                    value = Math.random() * 1000;
                    break;
                case "PM2p5":
                    value = Math.random() * 50;
                    break;
                case "PM5":
                    value = Math.random() * 50;
                    break;
                case "PM7p5":
                    value = Math.random() * 50;
                    break;
                case "PM10":
                    value = Math.random() * 50;
                    break;
                case "windSpeed":
                    value = Math.random() * 5;
                    break;
                case "uvRadiation":
                    value = Math.floor(Math.random() * 3);
                    break;
                case "humidity":
                    value = Math.random() * 90;
                    break;
                case "soilMoisture":
                    value = Math.random() * 90;
                    break;
                case "NOX":
                    value = Math.random() * 90;
                    break;
                case "airPressure":
                    value = Math.max(700, Math.random() * 1014);
            }
            dataPointArray.push({
                time: start.getTime() + i * stepSize,
                value,
            });
        }
        return dataPointArray;
    }
}
export const weatherPoints = [
    "Stiftsgymnasium",
    "Tiny Forest 1 - Wald",
    "Tiny Forest 1 - Kontrollstation",
    "Tiny Forest 2 - Wald",
    "Tiny Forest 2 - Kontrollstation",
];

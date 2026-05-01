import { AdvancedWeatherData, WeatherData } from "./types";
export default function toWeatherData(
    rawData: AdvancedWeatherData | WeatherData,
): WeatherData {
    return {
        temperature: rawData.temperature,
        humidity: rawData.humidity,
        co2: rawData.co2,
        PM: rawData.PM,
        soilMoisture: rawData.soilMoisture,
        airPressure: rawData.airPressure,
        NOX: rawData.NOX,
        isMock: rawData.isMock,
    };
}

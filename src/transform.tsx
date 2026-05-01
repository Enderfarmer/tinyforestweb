import { AdvancedWeatherData, WeatherData } from "./types";

function r(num: number) {
    return Math.round(num * 100) / 100;
}
export default function transform(
    rawData: AdvancedWeatherData | WeatherData,
    isRaw: boolean,
) {
    if (isRaw) {
        return (
            <tr>
                <td>{r(rawData.temperature)}°C</td>
                <td>{r(rawData.humidity)}%</td>
                <td>{r(rawData.co2)} ppm</td>
                <td>{r(rawData.PM)} µg/m³</td>
                <td>{r(rawData.soilMoisture)}%</td>
                <td>{r(rawData.airPressure)} hPa</td>
                <td>{r(rawData.NOX)} ppm</td>
                {"rain" in rawData && <td>{r(rawData.rain)} mm</td>}
                {"windSpeed" in rawData && <td>{r(rawData.windSpeed)} m/s</td>}
                {"windDirection" in rawData && <td>{rawData.windDirection}</td>}
                {"uvRadiation" in rawData && <td>{r(rawData.uvRadiation)}</td>}
                {"soilPressure" in rawData && (
                    <td>{r(rawData.soilPressure)} hPa</td>
                )}
            </tr>
        );
    } else {
        return (
            <tr>
                <td>No processing implemented yet.</td>
            </tr>
        );
    }
}

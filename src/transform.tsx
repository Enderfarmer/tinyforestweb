import { AdvancedWeatherData, WeatherData } from "./types";
import process from "./process/process.ts";
function r(num: number) {
    return Math.round(num * 100) / 100;
}
export default function transform(
    rawData: AdvancedWeatherData | WeatherData,
    evaluate: boolean = true,
) {
    if (evaluate) {
        return (
            <tr>
                <td
                    style={{
                        color: process(rawData.temperature, "temperature"),
                    }}
                >
                    {r(rawData.temperature)}°C
                </td>
                <td style={{ color: process(rawData.humidity, "humidity") }}>
                    {r(rawData.humidity)}%
                </td>
                <td style={{ color: process(rawData.co2, "co2") }}>
                    {r(rawData.co2)} ppm
                </td>
                <td>
                    Größe 2.5:{" "}
                    <span style={{ color: process(rawData.PM2p5, "PM2p5") }}>
                        {r(rawData.PM2p5)}
                    </span>{" "}
                    µg/m³ <br />
                    Größe 5:{" "}
                    <span style={{ color: process(rawData.PM5, "PM5") }}>
                        {r(rawData.PM5)}
                    </span>{" "}
                    µg/m³ <br />
                    Größe 7.5:{" "}
                    <span style={{ color: process(rawData.PM7p5, "PM7p5") }}>
                        {r(rawData.PM7p5)}
                    </span>{" "}
                    µg/m³ <br />
                    Größe 10:{" "}
                    <span style={{ color: process(rawData.PM10, "PM10") }}>
                        {r(rawData.PM10)}
                    </span>{" "}
                    µg/m³
                </td>
                <td
                    style={{
                        color: process(rawData.soilMoisture, "soilMoisture"),
                    }}
                >
                    {r(rawData.soilMoisture)}%
                </td>
                <td>{r(rawData.airPressure)} hPa</td>
                <td>{r(rawData.NOX)} ppm</td>
                {"rain" in rawData && <td>{r(rawData.rain)} mm</td>}
                {"windSpeed" in rawData && <td>{r(rawData.windSpeed)} m/s</td>}
                {"windDirection" in rawData && <td>{rawData.windDirection}</td>}
                {"uvRadiation" in rawData && <td>{r(rawData.uvRadiation)}</td>}
            </tr>
        );
    }
    return (
        <tr>
            <td>{r(rawData.temperature)}°C</td>
            <td>{r(rawData.humidity)}%</td>
            <td>{r(rawData.co2)} ppm</td>
            <td>
                Größe 2.5: <span>{r(rawData.PM2p5)}</span> µg/m³ <br />
                Größe 5: <span>{r(rawData.PM5)}</span> µg/m³ <br />
                Größe 7.5: <span>{r(rawData.PM7p5)}</span> µg/m³ <br />
                Größe 10: <span>{r(rawData.PM10)}</span> µg/m³
            </td>
            <td>{r(rawData.soilMoisture)}%</td>
            <td>{r(rawData.airPressure)} hPa</td>
            <td>{r(rawData.NOX)} ppm</td>
            {"rain" in rawData && <td>{r(rawData.rain)} mm</td>}
            {"windSpeed" in rawData && <td>{r(rawData.windSpeed)} m/s</td>}
            {"windDirection" in rawData && <td>{rawData.windDirection}</td>}
            {"uvRadiation" in rawData && <td>{r(rawData.uvRadiation)}</td>}
        </tr>
    );
}

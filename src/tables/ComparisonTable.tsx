import { useEffect, useState } from "react";
import fetchWeatherData, { mock } from "../api.ts";
import { WeatherData, WeatherPoint } from "../types.ts";
import transform from "../transform.tsx";
import toWeatherData from "../toWeatherData.ts";
import { CHANGE_RATE } from "../App.tsx";

export default function ComparisonTable({
    pointA,
    pointB,
}: {
    pointA: WeatherPoint;
    pointB: WeatherPoint;
}) {
    let pointAData = fetchWeatherData(pointA);
    let pointBData = fetchWeatherData(pointB);
    const [actualPointAData, setActualPointAData] = useState<WeatherData>(mock);
    const [actualPointBData, setActualPointBData] = useState<WeatherData>(mock);
    const [resultingData, setResultingData] = useState<WeatherData>(mock);
    useEffect(() => {
        Promise.all([pointAData, pointBData]).then(([dataA, dataB]) => {
            setActualPointAData(dataA);
            setActualPointBData(dataB);
            setResultingData({
                temperature: dataA.temperature - dataB.temperature,
                humidity: dataA.humidity - dataB.humidity,
                co2: dataA.co2 - dataB.co2,
                PM2p5: dataA.PM2p5 - dataB.PM2p5, // TODO: dataA.PM - dataB.PM;
                PM5: dataA.PM5 - dataB.PM5, // TODO: dataA.PM - dataB.PM;
                PM7p5: dataA.PM7p5 - dataB.PM7p5, // TODO: dataA.PM - dataB.PM;
                PM10: dataA.PM10 - dataB.PM10, // TODO: dataA.PM - dataB.PM;
                soilMoisture: dataA.soilMoisture - dataB.soilMoisture,
                airPressure: dataA.airPressure - dataB.airPressure,
                NOX: dataA.NOX - dataB.NOX,
                isMock: false,
            });
        });
        setInterval(() => {
            Promise.all([pointAData, pointBData]).then(([dataA, dataB]) => {
                setActualPointAData(dataA);
                setActualPointBData(dataB);
                setResultingData({
                    temperature: Math.floor(
                        dataA.temperature - dataB.temperature,
                    ),
                    humidity: Math.floor(dataA.humidity - dataB.humidity),
                    co2: Math.floor(dataA.co2 - dataB.co2),
                    PM2p5: Math.floor(dataA.PM2p5 - dataB.PM2p5),
                    PM5: Math.floor(dataA.PM5 - dataB.PM5),
                    PM7p5: Math.floor(dataA.PM7p5 - dataB.PM7p5),
                    PM10: Math.floor(dataA.PM10 - dataB.PM10),
                    soilMoisture: Math.floor(
                        dataA.soilMoisture - dataB.soilMoisture,
                    ),
                    airPressure: Math.floor(
                        dataA.airPressure - dataB.airPressure,
                    ),
                    NOX: Math.floor(dataA.NOX - dataB.NOX),
                    isMock: false,
                });
            });
        }, CHANGE_RATE);
    }, [pointA, pointB]);
    // return <DisplayData data={resultingData} isRaw={isRaw} />;
    return (
        <table className="table">
            <thead>
                <tr>
                    <th>Temperatur</th>
                    <th>Luftfeuchtigkeit</th>
                    <th>
                        CO<sub>2</sub>
                    </th>
                    <th>PM (Luftverschmutzung)</th>
                    <th>Bodenfeuchte</th>
                    <th>Luftdruck</th>
                    <th>NOX</th>
                </tr>
            </thead>
            <tbody>
                {transform(toWeatherData(actualPointAData))}
                {transform(toWeatherData(actualPointBData))}
                {transform(toWeatherData(resultingData), false)}
            </tbody>
        </table>
    );
}

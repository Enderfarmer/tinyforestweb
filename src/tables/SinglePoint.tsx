import { useEffect, useState } from "react";
import fetchWeatherData, { mock } from "../api.ts";
import { WeatherData, WeatherPoint } from "../types.ts";
import DisplayData from "./DisplayData.tsx";
import { CHANGE_RATE } from "../App.tsx";
import toWeatherData from "../toWeatherData.ts";

export default function SinglePoint({
    point,
    isRaw,
}: {
    point: WeatherPoint;
    isRaw: boolean;
}) {
    const [resultingData, setResultingData] = useState<WeatherData>(mock);
    useEffect(() => {
        fetchWeatherData(point).then((data) => {
            setResultingData(data);
        });
        setInterval(() => {
            fetchWeatherData(point).then((data) => {
                setResultingData(data);
            });
        }, CHANGE_RATE);
    }, [point]);
    return <DisplayData data={toWeatherData(resultingData)} isRaw={isRaw} />;
}

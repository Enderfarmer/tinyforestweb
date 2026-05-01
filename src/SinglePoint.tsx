import { useEffect, useState } from "react";
import fetchWeatherData, { mock } from "./api.ts";
import { WeatherData, WeatherPoint } from "./types.ts";
import DisplayData from "./DisplayData.tsx";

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
        }, 600000);
    }, [point]);
    return <DisplayData data={resultingData} isRaw={isRaw} />;
}

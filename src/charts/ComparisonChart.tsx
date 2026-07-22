import { useEffect, useRef, useState } from "react";
import { fetchWeatherDataForTime } from "../api.ts";
import {
    dataParams,
    ParamTimeline,
    WeatherData,
    WeatherPoint,
} from "../types.ts";
import translate from "./translate.ts";
import getUnit from "./getUnit.ts";
import BiLineChart from "./lib/BiLineChart.ts";

export default function ComparisonChart({
    pointA,
    pointB,
    isRaw,
}: {
    pointA: WeatherPoint;
    pointB: WeatherPoint;
    isRaw: boolean;
}) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [startDate, setStartDate] = useState<Date>(
        new Date(Date.now() - 1000 * 60 * 60 * 24),
    );
    const [endDate, setEndDate] = useState<Date>(new Date());
    const [firstWeatherData, setFirstWeatherData] = useState<ParamTimeline>();
    const [secondWeatherData, setSecondWeatherData] = useState<ParamTimeline>();
    const [selectedParam, setSelectedParam] =
        useState<keyof WeatherData>("humidity");
    const [isCustomInterval, setIsCustomInterval] = useState<boolean>(false);
    useEffect(() => {
        fetchWeatherDataForTime(pointA, startDate, endDate, selectedParam).then(
            setFirstWeatherData,
        );
        fetchWeatherDataForTime(pointB, startDate, endDate, selectedParam).then(
            setSecondWeatherData,
        );
    }, [startDate, endDate, selectedParam, pointA, pointB]);
    if (firstWeatherData && secondWeatherData) {
        let canvas = canvasRef.current;
        if (canvas) {
            const chart = new BiLineChart(
                selectedParam,
                firstWeatherData,
                secondWeatherData,
                canvas.getContext("2d")!,
                getUnit(selectedParam)!,
                isRaw,
            );
            chart.render();
        }
        return (
            <>
                <div className="d-flex">
                    <select
                        id="single-point-chart-param"
                        className="form-control w-50 m-3 form-select"
                        onChange={(e) =>
                            setSelectedParam(
                                e.currentTarget.value as keyof WeatherData,
                            )
                        }
                    >
                        {dataParams.map((param) => (
                            <option value={param}>{translate(param)}</option>
                        ))}
                    </select>
                    <select
                        id="school-chart-interval"
                        className="form-control w-50 m-3 form-select"
                        onChange={(e) =>
                            setIsCustomInterval(
                                e.currentTarget.value === "custom",
                            )
                        }
                    >
                        <option
                            value="day"
                            onSelect={(e) => {
                                setIsCustomInterval(false);
                                setEndDate(new Date());
                                setStartDate(
                                    new Date(Date.now() - 1000 * 60 * 60 * 24),
                                );
                            }}
                        >
                            Letzte 24 Stunden
                        </option>
                        <option
                            value="week"
                            onSelect={(e) => {
                                setIsCustomInterval(false);
                                setEndDate(new Date());
                                let date = new Date();
                                if (date.getDate() >= 7) {
                                    date.setDate(date.getDate() - 7);
                                } else {
                                    if (date.getMonth() === 0) {
                                        date.setFullYear(
                                            date.getFullYear() - 1,
                                        );
                                        date.setMonth(11);
                                    } else date.setMonth(date.getMonth() - 1);
                                    date.setDate(31 - (7 - date.getDate()));
                                }
                                setStartDate(date);
                            }}
                        >
                            Letzte 7 Tage
                        </option>
                        <option
                            value="month"
                            onSelect={(e) => {
                                setIsCustomInterval(false);
                                setEndDate(new Date());
                                let date = new Date();
                                if (date.getMonth() === 0) {
                                    date.setFullYear(date.getFullYear() - 1);
                                    date.setMonth(11);
                                } else date.setMonth(date.getMonth() - 1);
                                setStartDate(date);
                            }}
                        >
                            Letzte 30 Tage
                        </option>
                        <option
                            value="year"
                            onSelect={(e) => {
                                setIsCustomInterval(false);
                                setEndDate(new Date());
                                let date = new Date();
                                date.setFullYear(date.getFullYear() - 1);
                                setStartDate(date);
                            }}
                        >
                            Letzte 365 Tage
                        </option>
                        <option
                            value="custom"
                            onSelect={(e) => setIsCustomInterval(true)}
                        >
                            Benutzerdefiniert
                        </option>
                    </select>
                </div>
                <div className={isCustomInterval ? "d-flex" : "d-none"}>
                    Intervallbeginn:
                    <input
                        type="datetime-local"
                        id="single-point-chart-start"
                        className="form-control"
                        value={startDate.getTime()}
                        onChange={(e) =>
                            setStartDate(e.currentTarget.valueAsDate as Date)
                        }
                    />
                    Intervallende:
                    <input
                        type="datetime-local"
                        id="single-point-chart-end"
                        className="form-control"
                        value={endDate.getTime()}
                        onChange={(e) =>
                            setEndDate(e.currentTarget.valueAsDate as Date)
                        }
                    />
                </div>
                <canvas
                    id="single-point-chart"
                    width="800"
                    height="400"
                    ref={canvasRef}
                />
            </>
        );
    }
}

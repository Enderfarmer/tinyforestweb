import { useRef, useState, useEffect } from "react";
import { fetchWeatherDataForTime } from "../api.ts";
import { AdvancedWeatherData, dataParams, ParamTimeline } from "../types.ts";
import Chart from "./lib/Chart.ts";
import translate from "./translate.ts";
import getUnit from "./getUnit.ts";

export default function SchoolChart() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [showGrid, setShowGrid] = useState<boolean>(false);
    const [startDate, setStartDate] = useState<Date>(
        () => new Date(Date.now() - 1000 * 60 * 60 * 24),
    );
    const [endDate, setEndDate] = useState<Date>(() => new Date());
    const [schoolWeatherData, setSchoolWeatherData] = useState<ParamTimeline>();
    const [selectedParam, setSelectedParam] =
        useState<keyof AdvancedWeatherData>("rain");
    const [isCustomInterval, setIsCustomInterval] = useState<boolean>(false);

    // 1. Fetch data safely ONLY when parameters change
    useEffect(() => {
        let isMounted = true;

        fetchWeatherDataForTime(
            "Stiftsgymnasium",
            startDate,
            endDate,
            selectedParam,
        ).then((data) => {
            if (isMounted) {
                setSchoolWeatherData(data);
            }
        });

        return () => {
            isMounted = false;
        };
    }, [startDate, endDate, selectedParam]);

    // 2. Separate DOM rendering from Canvas side-effects
    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas && schoolWeatherData) {
            const chart = new Chart(
                selectedParam,
                schoolWeatherData,
                canvas.getContext("2d")!,
                getUnit(selectedParam)!,
                showGrid,
                "s-tooltip",
            );
            chart.render();
            console.log(schoolWeatherData);
        }
    }, [schoolWeatherData, selectedParam, showGrid]);

    // 3. Handle interval preset changes correctly
    const handleIntervalChange = (value: string) => {
        const now = new Date();
        setEndDate(now);

        if (value === "custom") {
            setIsCustomInterval(true);
            return;
        }

        setIsCustomInterval(false);
        const newStart = new Date();

        switch (value) {
            case "day":
                newStart.setTime(now.getTime() - 1000 * 60 * 60 * 24);
                break;
            case "week":
                newStart.setDate(now.getDate() - 7);
                break;
            case "month":
                newStart.setMonth(now.getMonth() - 1);
                break;
            case "year":
                newStart.setFullYear(now.getFullYear() - 1);
                break;
        }
        setStartDate(newStart);
    };

    // If data hasn't loaded yet, show a clean fallback
    if (!schoolWeatherData) {
        return <div>Lade Wetterdaten...</div>;
    }
    return (
        <>
            <h2>Das Stifts-Wetter</h2>
            <div className="d-flex">
                <select
                    id="school-chart-param"
                    className="form-control w-50 m-3 form-select"
                    value={selectedParam}
                    onChange={(e) =>
                        setSelectedParam(
                            e.currentTarget.value as keyof AdvancedWeatherData,
                        )
                    }
                >
                    {dataParams.map((param) => (
                        <option value={param} key={"school-" + param}>
                            {translate(param)}
                        </option>
                    ))}
                </select>
                <select
                    id="school-chart-interval"
                    className="form-control w-50 m-3 form-select"
                    onChange={(e) =>
                        handleIntervalChange(e.currentTarget.value)
                    }
                >
                    <option value="day">Letzte 24 Stunden</option>
                    <option value="week">Letzte 7 Tage</option>
                    <option value="month">Letzte 30 Tage</option>
                    <option value="year">Letzte 365 Tage</option>
                    <option value="custom">Benutzerdefiniert</option>
                </select>
            </div>
            <div className={isCustomInterval ? "d-flex" : "d-none"}>
                Intervallbeginn:
                <input
                    type="datetime-local"
                    id="school-chart-start"
                    className="form-control"
                    // datetime-local expects YYYY-MM-DDTHH:mm format string, not a timestamp
                    value={startDate.toISOString().slice(0, 16)}
                    onChange={(e) => {
                        const val = e.currentTarget.value;
                        if (val) setStartDate(new Date(val));
                    }}
                />
                Intervallende:
                <input
                    type="datetime-local"
                    id="school-chart-end"
                    className="form-control"
                    value={endDate.toISOString().slice(0, 16)}
                    onChange={(e) => {
                        const val = e.currentTarget.value;
                        if (val) setEndDate(new Date(val));
                    }}
                />
            </div>
            <div className="form-check">
                <input
                    type="checkbox"
                    id="school-grid"
                    className="form-check-input"
                    checked={showGrid}
                    onChange={(e) => setShowGrid(e.currentTarget.checked)}
                />
                <label className="form-check-label" htmlFor="school-grid">
                    Raster anzeigen
                </label>
            </div>
            <canvas
                id="school-chart"
                width="800"
                height="400"
                ref={canvasRef}
            />
        </>
    );
}

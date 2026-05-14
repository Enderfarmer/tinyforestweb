import { useState } from "react";
import fetchWeatherData, { mock } from "../api.ts";
import transform from "../transform.tsx";
import { AdvancedWeatherData } from "../types.ts";
import { CHANGE_RATE } from "../App.tsx";

export default function SchoolTable({ isRaw }: { isRaw: boolean }) {
    const [isInitialized, setIsInitialized] = useState(false);
    const [schoolWeatherData, setSchoolWeatherData] =
        useState<AdvancedWeatherData>(mock);
    if (!isInitialized) {
        setInterval(() => {
            fetchWeatherData("Stiftsgymnasium").then((data) => {
                setSchoolWeatherData(data as AdvancedWeatherData);
            });
        }, CHANGE_RATE);
        setIsInitialized(true);
    }
    return (
        <>
            <h2>Das Stifts-Wetter</h2>
            <table cellSpacing="20px" className="table table-wrap">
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
                        <th>Regen</th>
                        <th>Windgeschwindigkeit</th>
                        <th>Windrichtung</th>
                        <th>UV-Index</th>
                        <th>Bodendruck</th>
                    </tr>
                </thead>
                <tbody>{transform(schoolWeatherData, isRaw)}</tbody>
            </table>
        </>
    );
}

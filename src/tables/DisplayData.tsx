import { WeatherData } from "../types.ts";
import transform from "../transform.tsx";

export default function DisplayData({
    data,
    isRaw,
}: {
    data: WeatherData;
    isRaw: boolean;
}) {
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
            <tbody>{transform(data, isRaw)}</tbody>
        </table>
    );
}

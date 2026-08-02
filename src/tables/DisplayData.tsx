import { WeatherData } from "../types.ts";
import transform from "../transform.tsx";

export default function DisplayData({ data }: { data: WeatherData }) {
    return (
        <table className="table">
            <thead>
                <tr>
                    <th>Temperatur</th>
                    <th>Luftfeuchtigkeit</th>
                    <th>
                        CO<sub>2</sub>
                    </th>
                    <th>PM (nach Partikelgrößen)</th>
                    <th>Bodenfeuchte</th>
                    <th>Luftdruck</th>
                    <th>NOX</th>
                </tr>
            </thead>
            <tbody>{transform(data)}</tbody>
        </table>
    );
}

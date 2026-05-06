import { useState } from "react";
import { WeatherPoint, weatherPoints } from "./types.ts";
import SchoolTable from "./SchoolTable.tsx";
import ComparisonTable from "./ComparisonTable.tsx";
import SinglePoint from "./SinglePoint.tsx";
export const CHANGE_RATE = 1000 * 10;
function App() {
    const [isRaw, setIsRaw] = useState(true);
    const [aWeatherPoint, setAWeatherPoint] =
        useState<WeatherPoint>("Stiftsgymnasium");
    const [bWeatherPoint, setBWeatherPoint] = useState<WeatherPoint>(
        "Tiny Forest 1 - Wald",
    );
    const [cWeatherPoint, setCWeatherPoint] = useState<WeatherPoint>(
        "Tiny Forest 1 - Kontrollstation",
    );
    return (
        <div>
            <div className="hero-container">
                <div>
                    <h1 className="text-white">
                        Projekt Tiny forest: Macht er einen Unterschied?
                    </h1>
                </div>
            </div>
            <div className="container">
                <select
                    id="raw-processed"
                    value={isRaw ? "raw" : "processed"}
                    onChange={(e) => setIsRaw(e.target.value === "raw")}
                    className="form-control form-select m-3 w-50"
                >
                    <option value="raw">Rohdaten</option>
                    <option value="processed">Bewertete Daten</option>
                </select>
                <SchoolTable isRaw={isRaw} />
                <h2>
                    Vergleich zwischen zwei Punkten{" "}
                    <img
                        src="/question.svg"
                        alt="Wie funktioniert das?"
                        id="tooltip"
                        title="Punkt A - Punkt B, also Temperatur: -5 bedeutet,
                    dass Punkt A 5°C kälter ist als Punkt B."
                        loading="lazy"
                    />
                </h2>
                <div className="d-flex">
                    <select
                        id="point-a"
                        onChange={(e) =>
                            setAWeatherPoint(e.target.value as WeatherPoint)
                        }
                        value={aWeatherPoint}
                        className="form-control form-select m-2"
                    >
                        {weatherPoints.map((point) => (
                            <option key={"point-a-" + point} value={point}>
                                {point}
                            </option>
                        ))}
                    </select>
                    <select
                        id="point-b"
                        onChange={(e) =>
                            setBWeatherPoint(e.target.value as WeatherPoint)
                        }
                        value={bWeatherPoint}
                        className="form-control form-select m-2"
                    >
                        {weatherPoints.map((point) => (
                            <option key={"point-b-" + point} value={point}>
                                {point}
                            </option>
                        ))}
                    </select>
                </div>
                <ComparisonTable
                    pointA={aWeatherPoint}
                    pointB={bWeatherPoint}
                    isRaw={isRaw}
                />
                <h2>Einzelne Wetterstation</h2>
                <select
                    id="point-c"
                    onChange={(e) =>
                        setCWeatherPoint(e.target.value as WeatherPoint)
                    }
                    value={cWeatherPoint}
                    className="form-control form-select m-2"
                >
                    {weatherPoints.map((point) => (
                        <option key={point} value={point}>
                            {point}
                        </option>
                    ))}
                </select>
                <SinglePoint point={cWeatherPoint} isRaw={isRaw} />
            </div>
        </div>
    );
}

export default App;

import { DataParam } from "../types";

const translationMap: Record<string, string> = {
    temperature: "Temperatur",
    humidity: "Luftfeuchtigkeit",
    co2: "CO₂",
    PM2p5: "Feinstaub der Größe 2,5 µm",
    PM5: "Feinstaub der Größe 5 µm",
    PM7p5: "Feinstaub der Größe 7,5 µm",
    PM10: "Feinstaub der Größe 10 µm",
    soilMoisture: "Bodenfeuchtigkeit",
    NOX: "Stickstoffoxide",
    airPressure: "Luftdruck",
    rain: "Regen in mm",
    windSpeed: "Windgeschwindigkeit",
    windDirection: "Windrichtung",
    uvRadiation: "UV-Strahlungsindex",
};
export default function translate(param: DataParam): string {
    return translationMap[param];
}

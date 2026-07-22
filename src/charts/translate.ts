import { DataParam } from "../types";

const translationMap: Record<string, string> = {
    temperature: "Temperatur",
    humidity: "Luftfeuchtigkeit",
    co2: "CO₂",
    PM: "Feinstaub",
    soilMoisture: "Bodenfeuchtigkeit",
    NOX: "Stickstoffoxide",
    airPressure: "Luftdruck",
    rain: "Regen in mm",
    windSpeed: "Windgeschwindigkeit",
    windDirection: "Windrichtung",
    uvRadiation: "UV-Strahlungsindex",
    soilPressure: "Bodendruck",
};
export default function translate(param: DataParam): string {
    return translationMap[param];
}

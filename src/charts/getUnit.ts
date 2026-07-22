import { AdvancedWeatherData, DataParam, Unit } from "../types";

const unitMapping: { [P in keyof AdvancedWeatherData]: Unit } = {
    windSpeed: "m/s",
    PM: "ppm",
    airPressure: "hPa",
    humidity: "%",
    co2: "ppm",
    rain: "mm",
    soilMoisture: "%",
    soilPressure: "hPa",
    temperature: "°C",
    NOX: "ppm",
    isMock: "%",
    windDirection: "%",
    uvRadiation: "",
};

export default function getUnit(param: DataParam) {
    return unitMapping[param];
}

import { AdvancedWeatherData, DataParam, Unit } from "../types";

const unitMapping: { [P in keyof AdvancedWeatherData]: Unit } = {
    windSpeed: "m/s",
    PM2p5: "ppm",
    PM5: "ppm",
    PM7p5: "ppm",
    PM10: "ppm",
    airPressure: "hPa",
    humidity: "%",
    co2: "ppm",
    rain: "mm",
    soilMoisture: "%",
    temperature: "°C",
    NOX: "ppm",
    isMock: "%",
    windDirection: "%",
    uvRadiation: "",
};

export default function getUnit(param: DataParam) {
    return unitMapping[param];
}

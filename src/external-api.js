const application = require("express")();
const cors = require("cors");

application.use(cors());
application.get("/api/weather/:id", (req, res) => {
    const id = req.params.id;
    const data = {
        rain: 0,
        windSpeed: 2,
        windDirection: "N",
        uvRadiation: 1,
        soilPressure: 0,
        temperature: 20,
        humidity: 50,
        co2: 2,
        PM: 7.5,
        soilMoisture: 30,
        airPressure: 1013,
        NOX: 0.1,
    };
    req.header("Origin", "*");
    data.temperature = Math.random() * 30;
    data.humidity = Math.max(Math.random() * 100, 30);
    res.json(data);
    res.end();
    console.log(res.statusCode);
});

application.listen(8080);

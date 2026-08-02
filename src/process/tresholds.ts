import { CenterEdgesTreshold, SimpleTreshold } from "./ttypes.ts";

const simpleThresholds: { [key: string]: SimpleTreshold } = {
    rain: {
        green: 5,
        yellow: 15,
        simple: true,
    },
    uvradiation: {
        green: 2,
        yellow: 5,
        simple: true,
    },
    nox: {
        green: 30,
        yellow: 60,
        simple: true,
    },
    pm2p5: {
        green: 15,
        yellow: 30,
        simple: true,
    },
    pm5: {
        green: 20,
        yellow: 40,
        simple: true,
    },
    pm7p5: {
        green: 25,
        yellow: 50,
        simple: true,
    },
    pm10: {
        green: 27,
        yellow: 54,
        simple: true,
    },
    winddirection: {
        green: 0,
        yellow: 0,
        notEvaluable: true,
        simple: true,
    },
    windspeed: {
        green: 5,
        yellow: 10,
        simple: true,
    },
};
const centerEdgesThresholds: { [key: string]: CenterEdgesTreshold } = {
    temperature: {
        green: {
            minEnd: 0,
            maxEnd: 25,
        },
        yellow: {
            minEnd: -7,
            maxEnd: 30,
        },
    },
    humidity: {
        green: {
            minEnd: 30,
            maxEnd: 65,
        },
        yellow: {
            minEnd: 20,
            maxEnd: 80,
        },
    },
    co2: {
        green: {
            minEnd: 380,
            maxEnd: 500,
        },
        yellow: {
            minEnd: 350,
            maxEnd: 700,
        },
    },
    soilmoisture: {
        green: {
            minEnd: 50,
            maxEnd: 100,
        },
        yellow: {
            minEnd: 30,
            maxEnd: 120,
        },
    },
};

const thresholds: { [key: string]: SimpleTreshold | CenterEdgesTreshold } = {
    ...simpleThresholds,
    ...centerEdgesThresholds,
};

export default thresholds;

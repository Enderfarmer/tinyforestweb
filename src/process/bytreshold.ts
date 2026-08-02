import {
    SimpleTreshold,
    Color,
    CenterEdgesTreshold,
    MaxMinValue,
} from "./ttypes.ts";

export function bySimpleTreshold(
    tresholds: SimpleTreshold,
    invert: boolean = false,
): (value: number) => Color {
    let numbers: number[] = [
        tresholds.green,
        tresholds.yellow,
        tresholds.yellow + 1,
    ];
    let colors: Color[] = ["green", "#f7d31e", "red"];
    return (value: number) => {
        if (tresholds.notEvaluable) {
            return "black";
        }
        let index;
        if (invert) {
            index = numbers.findIndex((n) => value > n);
        } else {
            index = numbers.findIndex((n) => value < n);
        }
        console.log(index);
        return colors[(colors.length + index) % colors.length];
    };
}
function checkMaxMin(value: number, maxMin: MaxMinValue) {
    return value >= maxMin.minEnd && value <= maxMin.maxEnd;
}
export function byCenterEdgesTreshold(
    tresholds: CenterEdgesTreshold,
): (value: number) => Color {
    return (value: number) => {
        if (
            value < tresholds.yellow.minEnd ||
            value > tresholds.yellow.maxEnd
        ) {
            return "red";
        }
        if (checkMaxMin(value, tresholds.green)) {
            return "green";
        }
        return "#f7d31e";
    };
}

export default function byTreshold(
    tresholds: SimpleTreshold | CenterEdgesTreshold,
    invert: boolean = false,
): (value: number) => Color {
    console.log(tresholds);
    if ("simple" in tresholds) {
        console.log("Using simple treshold");
        return bySimpleTreshold(tresholds as SimpleTreshold, invert);
    }
    return byCenterEdgesTreshold(tresholds as CenterEdgesTreshold);
}

import { DataParam } from "../types.ts";
import byTreshold from "./bytreshold.ts";
import thresholds from "./tresholds.ts";
import { CenterEdgesTreshold, Color, SimpleTreshold } from "./ttypes.ts";

export default function process(value: number, param: DataParam): Color {
    console.log(`Processing ${param} with value ${value}`);
    let tresholds: SimpleTreshold | CenterEdgesTreshold =
        thresholds[param.toLowerCase()];
    return byTreshold(tresholds)(value);
}

import { DataParam } from "../types.ts";
import byTreshold from "./bytreshold.ts";
import thresholds from "./tresholds.ts";
import { CenterEdgesTreshold, Color, SimpleTreshold } from "./ttypes.ts";

export default function process(value: number, param: DataParam): Color {
    let tresholds: SimpleTreshold | CenterEdgesTreshold =
        thresholds[param.toLowerCase()];
    return byTreshold(tresholds)(value);
}

export type SimpleTreshold = {
    green: number;
    yellow: number;
    notEvaluable?: true;
    simple?: true;
};
export type CenterEdgesTreshold = {
    green: MaxMinValue;
    yellow: MaxMinValue;
};
export type MaxMinValue = {
    maxEnd: number;
    minEnd: number;
};

export type Color = "red" | "green" | "#f7d31e" | "black";

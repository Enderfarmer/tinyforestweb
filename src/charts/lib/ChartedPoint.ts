import Chart from "./Chart.ts";
import {
    POINT_RADIUS,
    SCALING_LINE_START,
    USABLE_CANVAS_HEIGHT,
    USABLE_CANVAS_WIDTH,
} from "./Config.ts";

export default class ChartedPoint {
    public chart: Chart;
    public value: number;
    public date: Date;
    public x: number = 0;
    public y: number = 0;
    constructor(value: number, date: Date, chart: Chart) {
        this.chart = chart;
        this.date = date;
        this.value = value;
    }
    calculatePos() {
        const relativeValue = this.value - this.chart.yAxis.minValue;
        const relativeTime = this.date.getTime() - this.chart.xAxis.minValue;

        const relativeY =
            relativeValue /
            (this.chart.yAxis.maxValue - this.chart.yAxis.minValue);
        const relativeX =
            relativeTime /
            (this.chart.xAxis.maxValue - this.chart.xAxis.minValue);
        const TOP_BOUND = 15;
        const BOTTOM_BOUND = USABLE_CANVAS_HEIGHT;
        const AVAILABLE_SPAN = BOTTOM_BOUND - TOP_BOUND;

        // Calculate y starting from the bottom bound, moving up through the span
        this.y = BOTTOM_BOUND - relativeY * AVAILABLE_SPAN;
        this.x = relativeX * USABLE_CANVAS_WIDTH;
        this.x += SCALING_LINE_START;
    }

    render() {
        this.calculatePos();
        // console.log(this.x, this.y);
        this.chart.ctx.fillRect(
            this.x - POINT_RADIUS,
            this.y - POINT_RADIUS,
            2 * POINT_RADIUS,
            2 * POINT_RADIUS,
        );
        this.chart.ctx.stroke();
    }
}

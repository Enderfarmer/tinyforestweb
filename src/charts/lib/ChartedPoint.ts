import BiLineChart from "./BiLineChart.ts";
import Chart from "./Chart.ts";
import Settings, { DefaultSettings } from "./Settings.ts";

export default class ChartedPoint {
    public chart: Chart | BiLineChart;
    public value: number;
    public date: Date;
    public x: number = 0;
    public y: number = 0;
    public settings: Settings;
    constructor(
        value: number,
        date: Date,
        chart: Chart | BiLineChart,
        settings: Settings = DefaultSettings,
    ) {
        this.chart = chart;
        this.date = date;
        this.value = value;
        this.settings = settings;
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
        const BOTTOM_BOUND = this.settings.usableCanvasHeight;
        const AVAILABLE_SPAN = BOTTOM_BOUND - TOP_BOUND;

        // Calculate y starting from the bottom bound, moving up through the span
        this.y = BOTTOM_BOUND - relativeY * AVAILABLE_SPAN;
        this.x = relativeX * this.settings.usableCanvasWidth;
        this.x += this.settings.scalingLineStart;
    }

    render() {
        this.calculatePos();
        this.chart.ctx.fillRect(
            this.x - this.settings.pointRadius,
            this.y - this.settings.pointRadius,
            2 * this.settings.pointRadius,
            2 * this.settings.pointRadius,
        );
        this.chart.ctx.stroke();
    }
}

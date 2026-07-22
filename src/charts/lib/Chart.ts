import { DataParam, ParamTimeline, Unit } from "../../types.ts";
import Axis from "./Axis.ts";
import ChartedPoint from "./ChartedPoint.ts";
import Settings from "./Settings.ts";

export default class Chart {
    public ctx: CanvasRenderingContext2D;
    private propToChart: DataParam;
    private points: ChartedPoint[];
    public xAxis: Axis;
    public yAxis: Axis;

    constructor(
        propToChart: DataParam,
        dataList: ParamTimeline,
        ctx: CanvasRenderingContext2D,
        unit: Unit,
        isRaw: boolean = false,
    ) {
        this.ctx = ctx;
        this.propToChart = propToChart;
        let handledFirstEntry = false;
        let minYValue: number = 50;
        let maxYValue: number = 120;
        let minTime: number = 0;
        let maxTime: number = Date.now();
        let points = [];
        for (const entry of dataList) {
            if (typeof entry?.value == "number") {
                if (!handledFirstEntry) {
                    minYValue = entry.value;
                    maxYValue = entry.value;
                    minTime = entry.time;
                    maxTime = entry.time;
                    handledFirstEntry = true;
                }

                if (entry.value < minYValue) {
                    minYValue = entry.value;
                } else if (entry.value > maxYValue) {
                    maxYValue = entry.value;
                }

                if (entry.time < minTime) {
                    minTime = entry.time;
                } else if (entry.time > maxTime) {
                    maxTime = entry.time;
                }
                points.push(
                    new ChartedPoint(
                        entry?.value,
                        new Date(entry?.time),
                        this,
                        new Settings(
                            ctx.canvas.height,
                            ctx.canvas.width,
                            isRaw,
                        ),
                    ),
                );
            } else {
                throw new Error("Can't chart non-numeric data!");
            }
        }
        minTime -= 60;
        minYValue = Math.floor(minYValue);
        points.sort((a, b) => a.date.getTime() - b.date.getTime());
        this.yAxis = new Axis(
            minYValue,
            maxYValue,
            false,
            unit,
            new Settings(ctx.canvas.height, ctx.canvas.width, isRaw),
        );
        this.xAxis = new Axis(
            minTime,
            maxTime,
            true,
            unit,
            new Settings(ctx.canvas.height, ctx.canvas.width),
        );
        points.forEach((point) => point.calculatePos());
        this.points = points;
    }
    render() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.yAxis.render(this.ctx);
        this.xAxis.render(this.ctx);
        // this.points.forEach((point) => point.render());
        for (let i = 0; i < this.points.length; i++) {
            this.points[i].render();
            console.log(
                "Rendering point: " + this.points[i].x,
                this.points[i].y,
            );

            this.ctx.moveTo(this.points[i].x, this.points[i].y);
            if (i < this.points.length - 1) {
                this.ctx.lineTo(this.points[i + 1].x, this.points[i + 1].y);
            }
        }
        this.ctx.stroke();
    }
}

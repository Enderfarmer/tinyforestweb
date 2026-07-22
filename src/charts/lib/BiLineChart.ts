import { DataParam, ParamTimeline, Unit } from "../../types.ts";
import Axis from "./Axis.ts";
import ChartedPoint from "./ChartedPoint.ts";
import Settings from "./Settings.ts";

export default class BiLineChart {
    public ctx: CanvasRenderingContext2D;
    private propToChart: DataParam;
    private firstLine: ChartedPoint[];
    private secondLine: ChartedPoint[];
    public xAxis: Axis;
    public yAxis: Axis;

    constructor(
        propToChart: DataParam,
        firstDataList: ParamTimeline,
        secondDataList: ParamTimeline,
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
        let firstLine = [];
        let secondLine = [];
        for (const entry of firstDataList) {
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
                firstLine.push(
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
        for (const entry of secondDataList) {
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
                secondLine.push(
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
        firstLine.sort((a, b) => a.date.getTime() - b.date.getTime());
        secondLine.sort((a, b) => a.date.getTime() - b.date.getTime());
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
        firstLine.forEach((point) => point.calculatePos());
        secondLine.forEach((point) => point.calculatePos());
        this.firstLine = firstLine;
        this.secondLine = secondLine;
    }
    render() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.yAxis.render(this.ctx);
        this.xAxis.render(this.ctx);
        this.ctx.beginPath();
        this.ctx.fillStyle = "red";
        this.ctx.strokeStyle = "red";
        for (let i = 0; i < this.firstLine.length; i++) {
            this.firstLine[i].render();
            console.log(
                "Rendering point: " + this.firstLine[i].x,
                this.firstLine[i].y,
            );

            this.ctx.moveTo(this.firstLine[i].x, this.firstLine[i].y);
            if (i < this.firstLine.length - 1) {
                this.ctx.lineTo(
                    this.firstLine[i + 1].x,
                    this.firstLine[i + 1].y,
                );
            }
        }
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.fillStyle = "green";
        this.ctx.strokeStyle = "green";
        for (let i = 0; i < this.secondLine.length; i++) {
            this.secondLine[i].render();
            console.log(
                "Rendering point: " + this.secondLine[i].x,
                this.secondLine[i].y,
            );

            this.ctx.moveTo(this.secondLine[i].x, this.secondLine[i].y);
            if (i < this.secondLine.length - 1) {
                this.ctx.lineTo(
                    this.secondLine[i + 1].x,
                    this.secondLine[i + 1].y,
                );
            }
        }
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.fillStyle = "black";
        this.ctx.strokeStyle = "black";
    }
}

import { DataParam, Line, ParamTimeline, Unit } from "../../types.ts";
import Axis from "./Axis.ts";
import Chart from "./Chart.ts";
import ChartedPoint from "./ChartedPoint.ts";
import MouseTracker from "./MouseTracker.ts";
import Settings from "./Settings.ts";

export default class BiLineChart {
    public ctx: CanvasRenderingContext2D;
    private propToChart: DataParam;
    private firstLine: ChartedPoint[];
    private secondLine: ChartedPoint[];
    public xAxis: Axis;
    public yAxis: Axis;
    public lines0: Line[] = [];
    public lines1: Line[] = [];

    constructor(
        propToChart: DataParam,
        firstDataList: ParamTimeline,
        secondDataList: ParamTimeline,
        canvas: HTMLCanvasElement,
        unit: Unit,
        showGrid: boolean = false,
        tooltipId: string = "m-tooltip",
        secondTooltipId: string = "n-tooltip",
    ) {
        this.ctx = Chart.setupHiDpiCanvas(canvas, 800, 400);
        const { ctx, cssWidth, cssHeight } =
            Chart.resizeCanvasToDisplaySize(canvas);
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
                        new Settings(cssHeight, cssWidth),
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
                        new Settings(cssHeight, cssWidth),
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
            new Settings(cssHeight, cssWidth, showGrid),
        );
        this.xAxis = new Axis(
            minTime,
            maxTime,
            true,
            unit,
            new Settings(cssHeight, cssWidth, showGrid),
        );
        firstLine.forEach((point) => point.calculatePos());
        secondLine.forEach((point) => point.calculatePos());
        this.firstLine = firstLine;
        this.secondLine = secondLine;
        for (let i = 0; i < this.firstLine.length - 1; i++) {
            const dx = this.firstLine[i + 1].x - this.firstLine[i].x;
            const dy = this.firstLine[i + 1].y - this.firstLine[i].y;

            this.lines0.push({
                x1: this.firstLine[i].x,
                x2: this.firstLine[i + 1].x,
                startY: this.firstLine[i].y,
                m: dy / dx,
                minActualValue: this.firstLine[i].value,
                mForActualValue:
                    (this.firstLine[i + 1].value - this.firstLine[i].value) /
                    dx,
            });
        }
        for (let i = 0; i < this.secondLine.length - 1; i++) {
            const dx = this.secondLine[i + 1].x - this.secondLine[i].x;
            const dy = this.secondLine[i + 1].y - this.secondLine[i].y;

            this.lines1.push({
                x2: this.secondLine[i + 1].x,
                x1: this.secondLine[i].x,
                startY: this.secondLine[i].y,
                m: dy / dx,
                minActualValue: this.secondLine[i].value,
                mForActualValue:
                    (this.secondLine[i + 1].value - this.secondLine[i].value) /
                    dx,
            });
        }

        let tooltip = document.createElement("div") as HTMLDivElement;
        tooltip.setAttribute("id", tooltipId);
        tooltip.setAttribute("role", "tooltip");
        tooltip.classList.add("popover");
        document.getElementById("root")!.appendChild(tooltip);
        const mouseTracker = new MouseTracker(
            ctx.canvas,
            tooltipId,
            this.lines0,
            this,
        );
        mouseTracker.init();
        const mouseTracker1 = new MouseTracker(
            ctx.canvas,
            tooltipId,
            this.lines1,
            this,
        );
        mouseTracker1.init();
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

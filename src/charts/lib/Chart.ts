import { DataParam, Line, ParamTimeline, Unit } from "../../types.ts";
import Axis from "./Axis.ts";
import ChartedPoint from "./ChartedPoint.ts";
import MouseTracker from "./MouseTracker.ts";
import Settings from "./Settings.ts";

export default class Chart {
    public ctx: CanvasRenderingContext2D;
    private points: ChartedPoint[];
    private lines: Line[] = [];
    public xAxis: Axis;
    public yAxis: Axis;
    private mouseTracker: MouseTracker;

    constructor(
        propToChart: DataParam,
        dataList: ParamTimeline,
        canvas: HTMLCanvasElement,
        unit: Unit,
        showGrid: boolean = false,
        tooltipId: string = "m-tooltip",
    ) {
        this.ctx = Chart.setupHiDpiCanvas(canvas, 800, 400);
        const { ctx, cssWidth, cssHeight } =
            Chart.resizeCanvasToDisplaySize(canvas);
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
                        new Settings(cssHeight, cssWidth),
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
            new Settings(cssHeight, cssWidth, showGrid),
            propToChart,
        );
        this.xAxis = new Axis(
            minTime,
            maxTime,
            true,
            unit,
            new Settings(cssHeight, cssWidth, showGrid),
            propToChart,
            this.yAxis,
        );
        points.forEach((point) => point.calculatePos());
        this.points = points;
        this.points.sort((a, b) => a.x - b.x);
        // 1. Line storage (no inversion needed)
        for (let i = 0; i < this.points.length - 1; i++) {
            const dx = this.points[i + 1].x - this.points[i].x;
            const dy = this.points[i + 1].y - this.points[i].y;

            this.lines.push({
                x1: this.points[i].x,
                x2: this.points[i + 1].x,
                startY: this.points[i].y,
                m: dy / dx,
                minActualValue: this.points[i].value,
                mForActualValue:
                    (this.points[i + 1].value - this.points[i].value) / dx,
            });
        }

        let tooltip = document.createElement("div") as HTMLDivElement;
        tooltip.setAttribute("id", tooltipId);
        tooltip.setAttribute("role", "tooltip");
        tooltip.classList.add("popover");
        document.getElementById("root")!.appendChild(tooltip);
        this.mouseTracker = new MouseTracker(
            this.ctx.canvas,
            tooltipId,
            this.lines,
            this,
        );
        this.mouseTracker.init();
    }
    render() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.yAxis.render(this.ctx);
        this.xAxis.render(this.ctx);
        // this.points.forEach((point) => point.render());
        for (let i = 0; i < this.points.length; i++) {
            this.points[i].render();

            this.ctx.moveTo(this.points[i].x, this.points[i].y);
            if (i < this.points.length - 1) {
                this.ctx.lineTo(this.points[i + 1].x, this.points[i + 1].y);
            }
        }
        this.ctx.stroke();
    }
    public static resizeCanvasToDisplaySize(canvas: HTMLCanvasElement) {
        const rect = canvas.getBoundingClientRect();
        const cssWidth = Math.max(1, Math.round(rect.width));
        const cssHeight = Math.max(1, Math.round(rect.height));
        const dpr = window.devicePixelRatio || 1;

        const targetWidth = Math.round(cssWidth * dpr);
        const targetHeight = Math.round(cssHeight * dpr);

        if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
            canvas.width = targetWidth;
            canvas.height = targetHeight;
        }

        const ctx = canvas.getContext("2d")!;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { ctx, cssWidth, cssHeight, dpr };
    }
    public static setupHiDpiCanvas(
        canvas: HTMLCanvasElement,
        cssWidth: number,
        cssHeight: number,
    ): CanvasRenderingContext2D {
        const dpr = window.devicePixelRatio || 1;

        canvas.style.width = `${cssWidth}px`;
        canvas.style.height = `${cssHeight}px`;

        canvas.width = Math.round(cssWidth * dpr);
        canvas.height = Math.round(cssHeight * dpr);

        const ctx = canvas.getContext("2d")!;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // resets prior transforms before scaling
        console.log(Chart.resizeCanvasToDisplaySize(canvas));
        return ctx;
    }
}

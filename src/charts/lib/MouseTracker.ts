import { $ } from "jquery";
import { Line } from "../../types";
import Chart from "./Chart";
import BiLineChart from "./BiLineChart";
export default class MouseTracker {
    private canvasjQ: JQuery<HTMLCanvasElement>;
    private canvasPos: { left: number; top: number };
    private tooltip: JQuery<HTMLDivElement>;
    private lineList: Line[];
    private chart: Chart | BiLineChart;

    constructor(
        canvas: HTMLCanvasElement,
        tooltipId: string,
        lineList: Line[],
        chart: Chart | BiLineChart,
    ) {
        this.chart = chart;
        this.canvasjQ = $(canvas);
        this.canvasPos = this.canvasjQ.offset()!;
        this.tooltip = $(`#${tooltipId}`);
        this.lineList = lineList;
    }

    init() {
        document.addEventListener("mousemove", (e) => {
            if (e.target === this.canvasjQ[0]) {
                let mouseX = e.pageX;
                let mouseY = e.pageY;

                let canvasX = mouseX - Math.round(this.canvasPos.left);
                this.tooltip.show();
                var theHeight = this.tooltip.height()!;
                this.tooltip.css("left", mouseX + 10 + "px");
                this.tooltip.css("top", mouseY - theHeight / 2 - 10 + "px");
                for (const line of this.lineList) {
                    if (canvasX >= line.x1 && canvasX <= line.x2) {
                        let y = line.startY + line.m * (canvasX - line.x1);
                        let actualValue =
                            line.minActualValue +
                            line.mForActualValue * (canvasX - line.x1);

                        this.tooltip.html(
                            `${Math.round(actualValue * 100) / 100}${this.chart.yAxis.unit}`,
                        );
                        this.chart.render();
                        const ctx = this.canvasjQ[0].getContext("2d")!;
                        ctx.fillRect(canvasX - 3, y - 3, 6, 6);
                        ctx.stroke();
                    }
                }
            } else {
                this.tooltip.hide();
            }
        });
    }
}

import process from "../../process/process.ts";
import { DataParam, Unit } from "../../types.ts";
import Settings, { DefaultSettings } from "./Settings.ts";

export default class Axis {
    public minValue: number;
    public maxValue: number;
    public horizontal: boolean;
    public unit: Unit;
    public settings: Settings;
    public paramToChart: DataParam;

    constructor(
        minVal: number = 0,
        maxVal: number,
        horizontal: boolean,
        unit: Unit,
        settings: Settings = DefaultSettings,
        paramToChart: DataParam = "temperature",
    ) {
        this.minValue = minVal;
        this.maxValue = maxVal;
        this.horizontal = horizontal;
        this.unit = unit;
        this.settings = settings;
        this.paramToChart = paramToChart;
    }
    writeWithZero(num: number) {
        return num >= 10 ? "" + num : "0" + num;
    }
    render(ctx: CanvasRenderingContext2D) {
        ctx.font = this.settings.textHeight + "px serif";
        ctx.lineWidth = 2;
        ctx.beginPath();
        // Move the cursor to the left bottom corner of the canvas
        ctx.moveTo(
            this.settings.scalingLineStart,
            this.settings.usableCanvasHeight,
        );

        if (this.horizontal) {
            // Draw a horizontal line across the bottom of the canvas
            ctx.lineTo(
                this.settings.canvasWidth,
                this.settings.usableCanvasHeight,
            );
            const distBetweenInscriptions =
                this.settings.usableCanvasWidth / this.settings.widthSteps;
            const timeScalingStepSize =
                (this.maxValue - this.minValue) / this.settings.widthSteps;
            const hasYearDifference =
                new Date(this.maxValue).getFullYear() !==
                new Date(this.minValue).getFullYear();
            const hasDayDifference =
                hasYearDifference ||
                new Date(this.maxValue).getDate() !==
                    new Date(this.minValue).getDate();
            const maxWidth = hasYearDifference
                ? this.settings.maxTextWithYearWidth
                : hasDayDifference
                  ? this.settings.maxTextWithDateWidth
                  : this.settings.maxTextWidth;
            for (let i = 0; i <= this.settings.widthSteps; i++) {
                let width =
                    i * distBetweenInscriptions +
                    this.settings.scalingLineStart;
                const date = new Date(this.minValue + i * timeScalingStepSize);
                ctx.moveTo(
                    width,
                    this.settings.usableCanvasHeight -
                        this.settings.scalingLineLength,
                );
                ctx.lineTo(
                    width,
                    this.settings.usableCanvasHeight +
                        this.settings.scalingLineLength,
                );
                ctx.fillText(
                    `${hasDayDifference ? this.writeWithZero(date.getDate() + 1) + "." + this.writeWithZero(date.getMonth() + 1) : ""}${hasYearDifference ? "." + date.getFullYear() : ""}${hasDayDifference && !hasYearDifference ? ", " : ""}${!hasYearDifference ? this.writeWithZero(date.getHours()) + ":" : ""}${!hasYearDifference ? this.writeWithZero(date.getMinutes()) : ""} `,
                    width - this.settings.maxTextWidth / 2,
                    this.settings.usableCanvasHeight +
                        this.settings.textHeight +
                        5,
                    maxWidth,
                );
                ctx.stroke();
                ctx.beginPath();
                ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
                const previousLineWidth = ctx.lineWidth;
                ctx.lineWidth = 1;
                ctx.moveTo(
                    width,
                    this.settings.usableCanvasHeight -
                        this.settings.scalingLineLength,
                );
                if (this.settings.showGrid) ctx.lineTo(width, 0);
                ctx.stroke();
                ctx.lineWidth = previousLineWidth;
                ctx.strokeStyle = "black";
                ctx.beginPath();
            }
            ctx.moveTo(
                this.settings.canvasWidth - 2,
                this.settings.usableCanvasHeight,
            );
            ctx.lineTo(
                this.settings.canvasWidth - this.settings.longArrowLength,
                this.settings.usableCanvasHeight -
                    this.settings.shortArrowLength,
            );
            ctx.moveTo(
                this.settings.canvasWidth - 2,
                this.settings.usableCanvasHeight,
            );
            ctx.lineTo(
                this.settings.canvasWidth - this.settings.longArrowLength,
                this.settings.usableCanvasHeight +
                    this.settings.shortArrowLength,
            );
        } else {
            const distBetweenInscriptions =
                this.settings.usableCanvasHeight / this.settings.heightSteps -
                1;
            const scalingStepSize =
                (this.maxValue - this.minValue) / this.settings.heightSteps;
            ctx.lineTo(this.settings.scalingLineStart, 0);
            for (let i = 0; i <= this.settings.heightSteps; i++) {
                let height =
                    this.settings.usableCanvasHeight -
                    i * distBetweenInscriptions;

                // Move to the starting position
                ctx.moveTo(
                    this.settings.scalingLineStart -
                        this.settings.scalingLineLength,
                    height,
                );

                // Draw the scaling line
                ctx.lineTo(
                    this.settings.scalingLineStart +
                        this.settings.scalingLineLength,
                    height,
                );
                ctx.stroke();
                ctx.beginPath();
                ctx.strokeStyle = process(
                    this.minValue + i * scalingStepSize,
                    this.paramToChart,
                );
                ctx.fillStyle = process(
                    this.minValue + i * scalingStepSize,
                    this.paramToChart,
                );
                // Write the scaling number
                ctx.fillText(
                    (this.minValue + i * scalingStepSize).toFixed(1) +
                        this.unit,
                    0,
                    height + this.settings.textHeight / 2 - 6,
                    this.settings.maxTextWidth,
                );
                ctx.stroke();
                ctx.beginPath();
                ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
                const previousLineWidth = ctx.lineWidth;
                ctx.lineWidth = 1;
                ctx.moveTo(
                    this.settings.scalingLineStart +
                        this.settings.scalingLineLength,
                    height,
                );
                if (this.settings.showGrid)
                    ctx.lineTo(this.settings.canvasWidth, height);
                ctx.stroke();
                ctx.lineWidth = previousLineWidth;
                ctx.strokeStyle = "black";
                ctx.fillStyle = "black";
                ctx.beginPath();
            }
            ctx.moveTo(this.settings.scalingLineStart, 2);
            ctx.lineTo(
                this.settings.scalingLineStart - this.settings.shortArrowLength,
                this.settings.longArrowLength,
            );
            ctx.moveTo(this.settings.scalingLineStart, 2);
            ctx.lineTo(
                this.settings.scalingLineStart + this.settings.shortArrowLength,
                this.settings.longArrowLength,
            );
        }
        ctx.stroke();
    }
}

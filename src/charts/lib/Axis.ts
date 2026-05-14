import { Unit } from "../../types.ts";
import {
    AXIS_SCALING_LINE_LENGTH,
    HEIGHT_STEPS,
    TEXT_HEIGHT,
    MAX_TEXT_WIDTH,
    SCALING_LINE_START,
    USABLE_CANVAS_HEIGHT,
    CANVAS_WIDTH,
    USABLE_CANVAS_WIDTH,
    WIDTH_STEPS,
    MAX_TEXT_WITH_YEAR_WIDTH,
    MAX_TEXT_WITH_DATE_WIDTH,
    SHORT_ARROW_LENGTH,
    LONG_ARROW_LENGTH,
} from "./Config.ts";

export default class Axis {
    public minValue: number;
    public maxValue: number;
    public horizontal: boolean;
    public unit: Unit;

    constructor(
        minVal: number = 0,
        maxVal: number,
        horizontal: boolean,
        unit: Unit,
    ) {
        this.minValue = minVal;
        this.maxValue = maxVal;
        this.horizontal = horizontal;
        this.unit = unit;
    }
    writeWithZero(num: number) {
        return num >= 10 ? "" + num : "0" + num;
    }
    render(ctx: CanvasRenderingContext2D) {
        ctx.font = TEXT_HEIGHT + "px serif";
        ctx.lineWidth = 2;
        ctx.beginPath();
        // Move the cursor to the left bottom corner of the canvas
        ctx.moveTo(SCALING_LINE_START, USABLE_CANVAS_HEIGHT);

        if (this.horizontal) {
            // Draw a horizontal line across the bottom of the canvas
            ctx.lineTo(CANVAS_WIDTH, USABLE_CANVAS_HEIGHT);
            const distBetweenInscriptions = USABLE_CANVAS_WIDTH / WIDTH_STEPS;
            const timeScalingStepSize =
                (this.maxValue - this.minValue) / WIDTH_STEPS;
            const hasYearDifference =
                new Date(this.maxValue).getFullYear() !==
                new Date(this.minValue).getFullYear();
            const hasDayDifference =
                hasYearDifference ||
                new Date(this.maxValue).getDate() !==
                    new Date(this.minValue).getDate();
            const maxWidth = hasYearDifference
                ? MAX_TEXT_WITH_YEAR_WIDTH
                : hasDayDifference
                  ? MAX_TEXT_WITH_DATE_WIDTH
                  : MAX_TEXT_WIDTH;
            for (let i = 0; i <= WIDTH_STEPS; i++) {
                let width = i * distBetweenInscriptions + SCALING_LINE_START;
                const date = new Date(this.minValue + i * timeScalingStepSize);
                ctx.moveTo(
                    width,
                    USABLE_CANVAS_HEIGHT - AXIS_SCALING_LINE_LENGTH,
                );
                ctx.lineTo(
                    width,
                    USABLE_CANVAS_HEIGHT + AXIS_SCALING_LINE_LENGTH,
                );
                ctx.fillText(
                    `${hasDayDifference ? this.writeWithZero(date.getDate()) + "." + this.writeWithZero(date.getMonth()) : ""}${hasYearDifference ? "." + date.getFullYear() + ", " : ""}${this.writeWithZero(date.getHours())}:${this.writeWithZero(date.getMinutes())}`,
                    width - MAX_TEXT_WIDTH / 2,
                    USABLE_CANVAS_HEIGHT + TEXT_HEIGHT + 5,
                    maxWidth,
                );
            }
            ctx.moveTo(CANVAS_WIDTH - 2, USABLE_CANVAS_HEIGHT);
            ctx.lineTo(
                CANVAS_WIDTH - LONG_ARROW_LENGTH,
                USABLE_CANVAS_HEIGHT - SHORT_ARROW_LENGTH,
            );
            ctx.moveTo(CANVAS_WIDTH - 2, USABLE_CANVAS_HEIGHT);
            ctx.lineTo(
                CANVAS_WIDTH - LONG_ARROW_LENGTH,
                USABLE_CANVAS_HEIGHT + SHORT_ARROW_LENGTH,
            );
        } else {
            const distBetweenInscriptions =
                USABLE_CANVAS_HEIGHT / HEIGHT_STEPS - 1;
            const scalingStepSize =
                (this.maxValue - this.minValue) / HEIGHT_STEPS;
            ctx.lineTo(SCALING_LINE_START, 0);
            for (let i = 0; i <= HEIGHT_STEPS; i++) {
                let height = USABLE_CANVAS_HEIGHT - i * distBetweenInscriptions;

                // Move to the starting position
                ctx.moveTo(
                    SCALING_LINE_START - AXIS_SCALING_LINE_LENGTH,
                    height,
                );

                // Draw the scaling line
                ctx.lineTo(
                    SCALING_LINE_START + AXIS_SCALING_LINE_LENGTH,
                    height,
                );

                // Write the scaling number
                ctx.fillText(
                    (this.minValue + i * scalingStepSize).toFixed(1) +
                        this.unit,
                    0,
                    height + TEXT_HEIGHT / 2 - 6,
                    MAX_TEXT_WIDTH,
                );
            }
            ctx.moveTo(SCALING_LINE_START, 2);
            ctx.lineTo(
                SCALING_LINE_START - SHORT_ARROW_LENGTH,
                LONG_ARROW_LENGTH,
            );
            ctx.moveTo(SCALING_LINE_START, 2);
            ctx.lineTo(
                SCALING_LINE_START + SHORT_ARROW_LENGTH,
                LONG_ARROW_LENGTH,
            );
        }
        ctx.stroke();
        // ctx.closePath();
    }
}

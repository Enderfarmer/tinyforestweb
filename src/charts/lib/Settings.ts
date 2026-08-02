import {
    AXIS_SCALING_LINE_LENGTH,
    CANVAS_HEIGHT,
    CANVAS_WIDTH,
    MAX_TEXT_WIDTH,
    MAX_TEXT_WITH_DATE_WIDTH,
    MAX_TEXT_WITH_YEAR_WIDTH,
    POINT_RADIUS,
    TEXT_HEIGHT,
    WIDTH_STEPS,
    LONG_ARROW_LENGTH,
    SHORT_ARROW_LENGTH,
    HEIGHT_STEPS,
} from "./DefaultConfig.ts";

export default class Settings {
    public pointRadius: number = POINT_RADIUS;
    public canvasHeight: number;
    public canvasWidth: number;
    public usableCanvasHeight: number;
    public heightSteps: number = HEIGHT_STEPS;
    public widthSteps: number = WIDTH_STEPS;
    public scalingLineLength: number = AXIS_SCALING_LINE_LENGTH;
    public maxTextWidth: number = MAX_TEXT_WIDTH;
    public maxTextWithDateWidth: number = MAX_TEXT_WITH_DATE_WIDTH;
    public maxTextWithYearWidth: number = MAX_TEXT_WITH_YEAR_WIDTH;
    public textHeight: number = TEXT_HEIGHT;
    public scalingLineStart: number = this.maxTextWidth + 10;
    public usableCanvasWidth: number;
    public longArrowLength: number = LONG_ARROW_LENGTH;
    public shortArrowLength: number = SHORT_ARROW_LENGTH;
    public showGrid: boolean = false;

    constructor(
        canvasHeight: number = CANVAS_HEIGHT,
        canvasWidth: number = CANVAS_WIDTH,
        showGrid: boolean = false,
    ) {
        this.canvasHeight = canvasHeight;
        this.canvasWidth = canvasWidth;
        this.usableCanvasHeight = canvasHeight - 50;
        this.usableCanvasWidth = canvasWidth - 90;
        this.showGrid = showGrid;
    }
}
export const DefaultSettings = new Settings(CANVAS_HEIGHT, CANVAS_WIDTH);

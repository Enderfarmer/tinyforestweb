import { useEffect, useRef } from "react";
import Chart from "./lib/Chart.ts";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "./lib/Config.ts";

export default function ExampleChart() {
    const canvas = useRef<HTMLCanvasElement>(null);
    function render(ctx: CanvasRenderingContext2D) {
        const chart: Chart = new Chart(
            "rain",
            [
                {
                    time: 1778516033939,
                    value: 2,
                },
                {
                    time: 1778516133939,
                    value: 5,
                },
                {
                    time: 1778518533939,
                    value: 3,
                },
                {
                    time: 1778516173239,
                    value: 4.5,
                },
                {
                    time: 1778517133939,
                    value: 1.6,
                },
                {
                    time: 1778519133939,
                    value: 2.7,
                },
            ],
            ctx,
            "mm",
        );
        chart.render();
    }
    useEffect(() => {
        render(canvas.current?.getContext("2d") as CanvasRenderingContext2D);
    });
    return (
        <canvas
            id="chart"
            ref={canvas}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
        />
    );
}

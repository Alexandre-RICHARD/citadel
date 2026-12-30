import { imageTheme } from "./imageTheme";

type Box = { x: number; y: number; width: number; height: number };

export function drawCard(
	context: CanvasRenderingContext2D,
	{ x, y, width, height }: Box,
): void {
	context.fillStyle = imageTheme.card;
	context.beginPath();
	context.roundRect(x, y, width, height, 16);
	context.fill();
}

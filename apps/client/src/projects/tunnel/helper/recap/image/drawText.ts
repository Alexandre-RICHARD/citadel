import { cutToWidth } from "./cutToWidth";
import { imageTheme } from "./imageTheme";

type Options = {
	x: number;
	// Le milieu de la ligne
	y: number;
	font: string;
	color?: string;
	align?: CanvasTextAlign;
	maxWidth?: number;
};

// Une ligne de texte, coupée par « … » si elle dépasse
export function drawText(
	context: CanvasRenderingContext2D,
	text: string,
	{
		x,
		y,
		font,
		color = imageTheme.text,
		align = "left",
		maxWidth = imageTheme.contentWidth,
	}: Options,
): void {
	context.font = font;
	context.fillStyle = color;
	context.textAlign = align;
	context.textBaseline = "middle";
	context.fillText(cutToWidth(context, text, maxWidth), x, y);
}

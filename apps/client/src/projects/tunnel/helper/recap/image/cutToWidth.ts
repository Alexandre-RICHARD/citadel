export function cutToWidth(
	context: CanvasRenderingContext2D,
	text: string,
	maxWidth: number,
): string {
	if (context.measureText(text).width <= maxWidth) return text;
	let cut = text;
	while (cut.length > 1 && context.measureText(`${cut}…`).width > maxWidth)
		cut = cut.slice(0, -1);
	return `${cut}…`;
}

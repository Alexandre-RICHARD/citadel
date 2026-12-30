type Measurer = Pick<CanvasRenderingContext2D, "measureText">;

// Coupe un texte en lignes, entre les mots. Un mot trop long garde sa ligne : drawText le coupera
export function wrapText(
	context: Measurer,
	text: string,
	maxWidth: number,
): string[] {
	const lines: string[] = [];
	for (const word of text.split(/\s+/)) {
		const current = lines.at(-1);
		const longer = `${current ?? ""} ${word}`;
		if (current !== undefined && context.measureText(longer).width <= maxWidth)
			lines[lines.length - 1] = longer;
		else lines.push(word);
	}
	return lines;
}

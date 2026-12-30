import { drawCard } from "./drawCard";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";

const GAP = 16;

type Card = {
	height: number;
	draw: (
		context: CanvasRenderingContext2D,
		box: { x: number; y: number; width: number },
	) => void;
};

// Des cartes en colonnes ; toutes celles d'une rangée prennent la hauteur de la plus grande
export function buildCardGridSection(
	cards: readonly Card[],
	columnCount: number,
): ImageSection {
	const { padding, contentWidth } = imageTheme;
	const width = (contentWidth - GAP * (columnCount - 1)) / columnCount;
	const rows = Array.from(
		{ length: Math.ceil(cards.length / columnCount) },
		(_, index) => {
			const row = cards.slice(index * columnCount, (index + 1) * columnCount);
			return { row, height: Math.max(...row.map(({ height }) => height)) };
		},
	);
	return {
		height: rows.reduce((sum, { height }) => sum + height + GAP, 0),
		draw: (context, top) => {
			let y = top;
			for (const { row, height } of rows) {
				for (const [column, card] of row.entries()) {
					const x = padding + column * (width + GAP);
					drawCard(context, { x, y, width, height });
					card.draw(context, { x, y, width });
				}
				y += height + GAP;
			}
		},
	};
}

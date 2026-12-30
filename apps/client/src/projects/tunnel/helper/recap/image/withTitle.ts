import { drawText } from "./drawText";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";

const TITLE_HEIGHT = 80;
const GAP = 56;

// Le même bloc, sous son titre et suivi d'un espace
export function withTitle(title: string, section: ImageSection): ImageSection {
	return {
		height: TITLE_HEIGHT + section.height + GAP,
		draw: (context, top) => {
			drawText(context, title, {
				x: imageTheme.padding,
				y: top + 24,
				font: `700 36px ${imageTheme.display}`,
			});
			section.draw(context, top + TITLE_HEIGHT);
		},
	};
}

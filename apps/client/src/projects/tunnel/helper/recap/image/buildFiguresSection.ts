import type { RecapFm } from "../../../api/model/recapFm.type";
import { buildFigures } from "../../stats/buildFigures";
import { buildCardGridSection } from "./buildCardGridSection";
import { drawText } from "./drawText";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";

export function buildFiguresSection({ stats }: RecapFm): ImageSection {
	const { body, display, muted } = imageTheme;
	const figures = buildFigures(stats.figures);
	return buildCardGridSection(
		figures.map(({ title, value }) => ({
			height: 130,
			draw: (context, { x, y, width }) => {
				drawText(context, value, {
					x: x + width / 2,
					y: y + 50,
					font: `800 40px ${display}`,
					align: "center",
					maxWidth: width - 24,
				});
				drawText(context, title, {
					x: x + width / 2,
					y: y + 98,
					font: `600 23px ${body}`,
					color: muted,
					align: "center",
					maxWidth: width - 24,
				});
			},
		})),
		figures.length,
	);
}

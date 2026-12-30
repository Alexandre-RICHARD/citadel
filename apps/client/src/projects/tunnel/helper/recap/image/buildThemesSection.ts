import type { RecapFm } from "../../../api/model/recapFm.type";
import { tunnelPalette } from "../../palette/tunnelPalette";
import { drawText } from "./drawText";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";

const ROW_HEIGHT = 56;
const BAR_HEIGHT = 32;
const NAME_WIDTH = 330;
const COUNT_WIDTH = 120;
const LEGEND_HEIGHT = 40;
const SEGMENT_GAP = 2;

const { padding, contentWidth, body, display, line, muted } = imageTheme;
const BAR_LEFT = padding + NAME_WIDTH;
const BAR_WIDTH = contentWidth - NAME_WIDTH - COUNT_WIDTH;

type Bar = { x: number; y: number; width: number };

// Des points gagnés que personne n'a encaissés : du gris rayé
function drawPending(
	context: CanvasRenderingContext2D,
	{ x, y, width }: Bar,
): void {
	context.save();
	context.beginPath();
	context.rect(x, y, width, BAR_HEIGHT);
	context.clip();
	context.fillStyle = line;
	context.fillRect(x, y, width, BAR_HEIGHT);
	context.strokeStyle = muted;
	context.lineWidth = 4;
	for (let offset = -BAR_HEIGHT; offset < width; offset += 14) {
		context.beginPath();
		context.moveTo(x + offset, y + BAR_HEIGHT);
		context.lineTo(x + offset + BAR_HEIGHT, y);
		context.stroke();
	}
	context.restore();
}

// La même lecture que l'écran « Qui a pris quoi ? » ; les couleurs des équipes sont celles du classement, au-dessus
export function buildThemesSection({ stats, teams }: RecapFm): ImageSection {
	return {
		height: stats.themes.length * ROW_HEIGHT + LEGEND_HEIGHT,
		draw: (context, top) => {
			for (const [index, theme] of stats.themes.entries()) {
				const y = top + index * ROW_HEIGHT;
				const middle = y + BAR_HEIGHT / 2;
				const totalPoints =
					theme.segments.reduce((sum, { points }) => sum + points, 0) +
					theme.remainingPoints;
				drawText(context, `${theme.icon} ${theme.name}`, {
					x: padding,
					y: middle,
					font: `700 26px ${body}`,
					maxWidth: NAME_WIDTH - 24,
				});

				let x = BAR_LEFT;
				let bankedPoints = 0;
				for (const { points, teamId } of theme.segments) {
					const width = (points / totalPoints) * BAR_WIDTH;
					const team = teams.find(({ id }) => id === teamId);
					if (team === undefined)
						drawPending(context, { x, y, width: width - SEGMENT_GAP });
					else {
						bankedPoints += points;
						context.fillStyle = tunnelPalette[team.color].dark;
						context.fillRect(x, y, width - SEGMENT_GAP, BAR_HEIGHT);
					}
					x += width;
				}
				context.fillStyle = line;
				context.fillRect(x, y, BAR_LEFT + BAR_WIDTH - x, BAR_HEIGHT);
				drawText(context, `${bankedPoints} / ${totalPoints}`, {
					x: padding + contentWidth,
					y: middle,
					font: `700 22px ${display}`,
					align: "right",
				});
			}
			drawText(
				context,
				"À la couleur de l’équipe qui a encaissé. En gris, les points jamais pris ; rayés, ceux restés en cagnotte.",
				{
					x: padding,
					y: top + stats.themes.length * ROW_HEIGHT + LEGEND_HEIGHT / 2,
					font: `600 22px ${body}`,
					color: muted,
				},
			);
		},
	};
}

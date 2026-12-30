import type { RecapFm } from "../../../api/model/recapFm.type";
import { tunnelPalette } from "../../palette/tunnelPalette";
import { computeRaceScale } from "../../stats/computeRaceScale";
import { drawText } from "./drawText";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";

const CHART_HEIGHT = 420;
const AXIS_WIDTH = 64;
const AXIS_HEIGHT = 50;

export function buildRaceSection({ stats, teams }: RecapFm): ImageSection {
	const { padding, contentWidth, body, line, muted } = imageTheme;
	const scale = computeRaceScale(stats.scoreRace);
	const left = padding + AXIS_WIDTH;
	const width = contentWidth - AXIS_WIDTH;
	const axisFont = `600 22px ${body}`;
	return {
		height: CHART_HEIGHT + AXIS_HEIGHT,
		draw: (context, top) => {
			for (const tick of scale.ticks) {
				const y = top + scale.y(tick) * CHART_HEIGHT;
				context.strokeStyle = line;
				context.lineWidth = 1;
				context.beginPath();
				context.moveTo(left, y);
				context.lineTo(left + width, y);
				context.stroke();
				drawText(context, String(tick), {
					x: left - 18,
					y,
					font: axisFont,
					color: muted,
					align: "right",
				});
			}
			context.lineWidth = 5;
			context.lineJoin = "round";
			// La première du classement en dernier, au-dessus des autres
			for (const team of teams.toReversed()) {
				const scores =
					stats.scoreRace.find(({ teamId }) => teamId === team.id)?.scores ??
					[];
				context.strokeStyle = tunnelPalette[team.color].dark;
				context.beginPath();
				let previousY = 0;
				for (const [turn, score] of scores.entries()) {
					const x = left + scale.x(turn) * width;
					const y = top + scale.y(score) * CHART_HEIGHT;
					if (turn === 0) context.moveTo(x, y);
					else {
						context.lineTo(x, previousY);
						context.lineTo(x, y);
					}
					previousY = y;
				}
				context.stroke();
			}
			const axisY = top + CHART_HEIGHT + AXIS_HEIGHT / 2 + 8;
			drawText(context, "Départ", {
				x: left,
				y: axisY,
				font: axisFont,
				color: muted,
			});
			drawText(context, "Arrivée", {
				x: left + width,
				y: axisY,
				font: axisFont,
				color: muted,
				align: "right",
			});
		},
	};
}

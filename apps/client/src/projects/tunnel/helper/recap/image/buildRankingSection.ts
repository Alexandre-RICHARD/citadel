import type { RecapFm } from "../../../api/model/recapFm.type";
import { drawCard } from "./drawCard";
import { drawTeamDot } from "./drawTeamDot";
import { drawText } from "./drawText";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";

const ROW_HEIGHT = 80;
const ROW_GAP = 16;

// Une ligne par équipe : son rang, sa couleur, son nom et son score
export function buildRankingSection({
	teams,
	winnerTeamIds,
}: RecapFm): ImageSection {
	const { padding, contentWidth, display, body, gold, muted } = imageTheme;
	return {
		height: teams.length * (ROW_HEIGHT + ROW_GAP),
		draw: (context, top) => {
			for (const [index, team] of teams.entries()) {
				const y = top + index * (ROW_HEIGHT + ROW_GAP);
				const middle = y + ROW_HEIGHT / 2;
				drawCard(context, {
					x: padding,
					y,
					width: contentWidth,
					height: ROW_HEIGHT,
				});
				drawText(context, String(team.rank), {
					x: padding + 32,
					y: middle,
					font: `800 36px ${display}`,
					color: winnerTeamIds.includes(team.id) ? gold : muted,
				});
				drawTeamDot(context, {
					x: padding + 130,
					y: middle,
					radius: 14,
					color: team.color,
				});
				drawText(context, team.name, {
					x: padding + 170,
					y: middle,
					font: `700 34px ${body}`,
					maxWidth: contentWidth - 360,
				});
				drawText(context, String(team.score), {
					x: padding + contentWidth - 32,
					y: middle,
					font: `800 40px ${display}`,
					align: "right",
				});
			}
		},
	};
}

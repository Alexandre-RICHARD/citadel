import type { RecapFm } from "../../../api/model/recapFm.type";
import { difficulties } from "../../difficulty/difficulties";
import { difficultyLabels } from "../../difficulty/difficultyLabels";
import { tunnelPalette } from "../../palette/tunnelPalette";
import { drawTeamDot } from "./drawTeamDot";
import { drawText } from "./drawText";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";

const HEADER_HEIGHT = 48;
const ROW_HEIGHT = 64;
const NAME_WIDTH = 320;
const TRACK_HEIGHT = 10;
const COLUMN_GAP = 28;

export function buildSuccessesSection({ stats, teams }: RecapFm): ImageSection {
	const { padding, contentWidth, body, line, muted } = imageTheme;
	const columnWidth = (contentWidth - NAME_WIDTH) / difficulties.length;
	return {
		height: HEADER_HEIGHT + teams.length * ROW_HEIGHT,
		draw: (context, top) => {
			for (const [column, difficulty] of difficulties.entries()) {
				const x = padding + NAME_WIDTH + column * columnWidth;
				drawText(context, difficultyLabels[difficulty], {
					x,
					y: top + 16,
					font: `600 22px ${body}`,
					color: muted,
				});
				for (const [row, team] of teams.entries()) {
					const y = top + HEADER_HEIGHT + row * ROW_HEIGHT;
					const success = stats.successes.find(
						(candidate) =>
							candidate.teamId === team.id &&
							candidate.difficulty === difficulty,
					);
					const answerCount = success?.answerCount ?? 0;
					const correctCount = success?.correctCount ?? 0;
					drawText(
						context,
						answerCount === 0 ? "—" : `${correctCount} / ${answerCount}`,
						{ x, y: y + 14, font: `700 24px ${body}` },
					);
					if (answerCount > 0) {
						const width = columnWidth - COLUMN_GAP;
						context.fillStyle = line;
						context.fillRect(x, y + 34, width, TRACK_HEIGHT);
						context.fillStyle = tunnelPalette[team.color].dark;
						context.fillRect(
							x,
							y + 34,
							(correctCount / answerCount) * width,
							TRACK_HEIGHT,
						);
					}
				}
			}
			for (const [row, team] of teams.entries()) {
				const y = top + HEADER_HEIGHT + row * ROW_HEIGHT + 24;
				drawTeamDot(context, {
					x: padding + 12,
					y,
					radius: 12,
					color: team.color,
				});
				drawText(context, team.name, {
					x: padding + 38,
					y,
					font: `700 26px ${body}`,
					maxWidth: NAME_WIDTH - 62,
				});
			}
		},
	};
}

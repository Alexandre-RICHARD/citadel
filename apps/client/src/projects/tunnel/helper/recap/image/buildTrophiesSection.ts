import type { RecapFm } from "../../../api/model/recapFm.type";
import { describeTrophyWinner } from "../../stats/describeTrophyWinner";
import { trophyTexts } from "../../stats/trophyTexts";
import { buildCardGridSection } from "./buildCardGridSection";
import { drawTeamDot } from "./drawTeamDot";
import { drawText } from "./drawText";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";
import { wrapText } from "./wrapText";

const HEADER_HEIGHT = 76;
const NAME_HEIGHT = 38;
const LINE_HEIGHT = 30;
const WINNER_GAP = 14;
const INSET = 28;
const COLUMN_COUNT = 2;

const { body, display, muted, contentWidth } = imageTheme;
const TEXT_WIDTH = (contentWidth - 16) / COLUMN_COUNT - 2 * INSET;
const DETAIL_FONT = `600 23px ${body}`;

// context sert ici à mesurer : la hauteur d'une carte dépend du nombre de lignes de ses textes
export function buildTrophiesSection(
	context: CanvasRenderingContext2D,
	{ stats, teams }: RecapFm,
): ImageSection {
	context.font = DETAIL_FONT;
	return buildCardGridSection(
		stats.trophies.map(({ type, winners }) => {
			const entries = winners.map((winner) => ({
				team: teams.find(({ id }) => id === winner.teamId),
				lines: wrapText(
					context,
					describeTrophyWinner(type, winner, { teams, themes: stats.themes }),
					TEXT_WIDTH,
				),
			}));
			return {
				height:
					HEADER_HEIGHT +
					entries.reduce(
						(sum, { lines }) =>
							sum + NAME_HEIGHT + lines.length * LINE_HEIGHT + WINNER_GAP,
						0,
					),
				draw: (target, { x, y }) => {
					const { emoji, title } = trophyTexts[type];
					drawText(target, `${emoji} ${title}`, {
						x: x + INSET,
						y: y + 40,
						font: `700 25px ${display}`,
						maxWidth: TEXT_WIDTH,
					});
					let lineY = y + HEADER_HEIGHT;
					for (const { team, lines } of entries) {
						if (team !== undefined) {
							drawTeamDot(target, {
								x: x + INSET + 11,
								y: lineY + 14,
								radius: 11,
								color: team.color,
							});
							drawText(target, team.name, {
								x: x + INSET + 34,
								y: lineY + 14,
								font: `700 26px ${body}`,
								maxWidth: TEXT_WIDTH - 34,
							});
						}
						lineY += NAME_HEIGHT;
						for (const line of lines) {
							drawText(target, line, {
								x: x + INSET,
								y: lineY + 12,
								font: DETAIL_FONT,
								color: muted,
								maxWidth: TEXT_WIDTH,
							});
							lineY += LINE_HEIGHT;
						}
						lineY += WINNER_GAP;
					}
				},
			};
		}),
		COLUMN_COUNT,
	);
}

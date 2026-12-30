import type { GameStatsFm } from "../../../api/model/gameStatsFm.type";
import type { RecapFm } from "../../../api/model/recapFm.type";
import { buildCardGridSection } from "./buildCardGridSection";
import { drawText } from "./drawText";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";
import { wrapText } from "./wrapText";

const LINE_HEIGHT = 40;
const INSET = 28;
const DETAILS_HEIGHT = 80;

export function buildCursedQuestionSection(
	context: CanvasRenderingContext2D,
	question: NonNullable<GameStatsFm["cursedQuestion"]>,
	teams: RecapFm["teams"],
): ImageSection {
	const { body, contentWidth, gold, muted } = imageTheme;
	const textWidth = contentWidth - 2 * INSET;
	const statementFont = `700 28px ${body}`;
	context.font = statementFont;
	const lines = wrapText(context, question.statement, textWidth);
	const fallenNames = teams
		.filter(({ id }) => question.fallenTeamIds.includes(id))
		.map(({ name }) => name);
	return buildCardGridSection(
		[
			{
				height: 2 * INSET + lines.length * LINE_HEIGHT + DETAILS_HEIGHT,
				draw: (target, { x, y }) => {
					let lineY = y + INSET + LINE_HEIGHT / 2;
					for (const line of lines) {
						drawText(target, line, {
							x: x + INSET,
							y: lineY,
							font: statementFont,
							maxWidth: textWidth,
						});
						lineY += LINE_HEIGHT;
					}
					drawText(
						target,
						question.answer ?? "Personne n’a trouvé : la réponse reste secrète",
						{
							x: x + INSET,
							y: lineY + 4,
							font: `700 25px ${body}`,
							color: gold,
							maxWidth: textWidth,
						},
					);
					drawText(target, `Elle a fait tomber ${fallenNames.join(", ")}`, {
						x: x + INSET,
						y: lineY + 44,
						font: `600 23px ${body}`,
						color: muted,
						maxWidth: textWidth,
					});
				},
			},
		],
		1,
	);
}

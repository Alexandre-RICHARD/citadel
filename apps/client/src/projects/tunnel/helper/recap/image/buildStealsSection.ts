import type { RecapFm } from "../../../api/model/recapFm.type";
import { countOf } from "../../stats/countOf";
import { groupStealsByThief } from "../../stats/groupStealsByThief";
import { buildCardGridSection } from "./buildCardGridSection";
import { drawTeamDot } from "./drawTeamDot";
import { drawText } from "./drawText";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";

const HEADER_HEIGHT = 116;
const VICTIM_HEIGHT = 36;
const INSET = 28;

export function buildStealsSection({ stats, teams }: RecapFm): ImageSection {
	const { body, display, muted } = imageTheme;
	return buildCardGridSection(
		groupStealsByThief(stats.steals).map(({ teamId, loot, victims }) => ({
			height: HEADER_HEIGHT + victims.length * VICTIM_HEIGHT + 16,
			draw: (context, { x, y, width }) => {
				const thief = teams.find(({ id }) => id === teamId);
				if (thief === undefined) return;
				drawTeamDot(context, {
					x: x + INSET + 12,
					y: y + 40,
					radius: 12,
					color: thief.color,
				});
				drawText(context, thief.name, {
					x: x + INSET + 38,
					y: y + 40,
					font: `700 28px ${body}`,
					maxWidth: width - 2 * INSET - 38,
				});
				drawText(context, `💰 ${countOf(loot, "point")}`, {
					x: x + INSET,
					y: y + 86,
					font: `700 24px ${display}`,
				});
				for (const [index, victim] of victims.entries())
					drawText(
						context,
						`${victim.points} pris à ${teams.find(({ id }) => id === victim.teamId)?.name ?? ""}`,
						{
							x: x + INSET,
							y: y + HEADER_HEIGHT + index * VICTIM_HEIGHT + 16,
							font: `600 24px ${body}`,
							color: muted,
							maxWidth: width - 2 * INSET,
						},
					);
			},
		})),
		2,
	);
}

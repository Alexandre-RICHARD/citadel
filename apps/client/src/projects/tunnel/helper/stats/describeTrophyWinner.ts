import type { StatsTrophyFm } from "../../api/model/statsTrophyFm.type";
import { trophyTexts } from "./trophyTexts";

type Named = { id: number; name: string };

type Context = { teams: readonly Named[]; themes: readonly Named[] };

// L'exploit d'une gagnante, où il a eu lieu et aux dépens de qui : « 8 points volés d'un coup · Cinéma · victime : Les Bleus »
export function describeTrophyWinner(
	type: StatsTrophyFm["type"],
	winner: StatsTrophyFm["winners"][number],
	{ teams, themes }: Context,
): string {
	const theme = themes.find(({ id }) => id === winner.themeId);
	const victims = teams.filter(({ id }) => winner.victimTeamIds.includes(id));
	return [
		trophyTexts[type].describe(winner),
		...(theme === undefined ? [] : [theme.name]),
		...(victims.length === 0
			? []
			: [
					`${victims.length > 1 ? "victimes" : "victime"} : ${victims.map(({ name }) => name).join(", ")}`,
				]),
	].join(" · ");
}

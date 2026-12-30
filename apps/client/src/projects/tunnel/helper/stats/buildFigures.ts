import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import { formatDuration } from "../timer/formatDuration";
import type { StatsFigure } from "./statsFigure.type";

export function buildFigures({
	durationMs,
	turnCount,
	playedQuestionCount,
	questionCount,
	stolenPoints,
}: GameStatsFm["figures"]): StatsFigure[] {
	return [
		...(durationMs === null
			? []
			: [
					{
						title: "Durée de la partie",
						value: formatDuration(durationMs),
						detail: "du lancement à la dernière réponse",
					},
				]),
		{
			title: "Tours joués",
			value: String(turnCount),
			detail: "toutes équipes confondues",
		},
		{
			title: "Questions jouées",
			value: String(playedQuestionCount),
			detail: `sur les ${questionCount} de la partie`,
		},
		{
			title: "Points volés",
			value: String(stolenPoints),
			detail:
				stolenPoints === 0
					? "une soirée entre gens honnêtes"
					: "sans le moindre remords",
		},
	];
}

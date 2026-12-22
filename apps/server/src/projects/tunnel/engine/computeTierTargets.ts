import { computeTierPercents } from "@citadel/specs/src/projects/tunnel/helper/game/computeTierPercents.ts";
import { computeTierTarget } from "@citadel/specs/src/projects/tunnel/helper/game/computeTierTarget.ts";

import type { GameState } from "./type/gameState.type.ts";

/**
 * Les cibles des quatre paliers, en points. Les points possibles sont ceux des questions en jeu, hors bonus : une
 * question annulée en sort, sa remplaçante y entre
 */
export function computeTierTargets(
	state: GameState,
	firstTierPercent: number,
	teamCount: number,
): number[] {
	let possiblePoints = 0;
	for (const themeQuestions of state.themeQuestions.values())
		for (const question of themeQuestions) possiblePoints += question.points;
	return computeTierPercents(firstTierPercent).map((percent) =>
		computeTierTarget(possiblePoints, teamCount, percent),
	);
}

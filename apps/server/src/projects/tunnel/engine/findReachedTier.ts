import { tierRules } from "@citadel/specs/src/projects/tunnel/helper/game/tierRules.ts";

import type { GameTeamBean } from "../bean/game/gameTeamBean.type.ts";
import { computeTeamScore } from "./computeTeamScore.ts";
import { computeTierTargets } from "./computeTierTargets.ts";
import type { GameState } from "./type/gameState.type.ts";

/**
 * Le palier qu'une équipe vient d'atteindre, ou null. Si elle en franchit plusieurs d'un coup, seul le plus élevé
 * compte (cahier, §4). Après le dernier palier, plus aucun menu
 */
export function findReachedTier(
	state: GameState,
	teams: readonly GameTeamBean[],
	firstTierPercent: number,
): number | null {
	if (state.tierIndex >= tierRules.count || teams.length === 0) return null;
	const targets = computeTierTargets(state, firstTierPercent, teams.length);
	const bestScore = Math.max(
		...teams.map(({ id }) => computeTeamScore(state, id)),
	);

	let reached: number | null = null;
	for (let index = state.tierIndex; index < tierRules.count; index += 1) {
		const target = targets[index] ?? 0;
		if (target > 0 && bestScore >= target) reached = index;
	}
	return reached;
}

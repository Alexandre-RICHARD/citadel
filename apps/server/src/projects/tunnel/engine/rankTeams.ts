import type { GameTeamBean } from "../bean/game/gameTeamBean.type.ts";
import { computeTeamScore } from "./computeTeamScore.ts";
import type { GameState } from "./type/gameState.type.ts";

/**
 * Le classement : du meilleur score au moins bon, à égalité dans l'ordre de passage. Deux équipes à égalité ont le
 * même rang, et la suivante prend le rang qui suit leur nombre (1, 1, 3)
 */
export function rankTeams(
	state: GameState,
	teams: readonly GameTeamBean[],
): { team: GameTeamBean; score: number; rank: number }[] {
	const sorted = teams
		.map((team) => ({ team, score: computeTeamScore(state, team.id) }))
		.sort((a, b) => b.score - a.score || a.team.playOrder - b.team.playOrder);
	return sorted.map((entry) => ({
		...entry,
		rank: sorted.findIndex(({ score }) => score === entry.score) + 1,
	}));
}

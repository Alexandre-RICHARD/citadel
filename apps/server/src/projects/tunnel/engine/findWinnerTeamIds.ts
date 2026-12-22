import type { GameTeamBean } from "../bean/game/gameTeamBean.type.ts";
import { computeTeamScore } from "./computeTeamScore.ts";
import type { GameState } from "./type/gameState.type.ts";

// Les équipes en tête. Une égalité au verrouillage donne plusieurs gagnantes : un jeu bonus hors application les
// départage d'abord, par un ajustement de points
export function findWinnerTeamIds(
	state: GameState,
	teams: GameTeamBean[],
): number[] {
	const scores = teams.map((team) => ({
		teamId: team.id,
		score: computeTeamScore(state, team.id),
	}));
	const bestScore = Math.max(...scores.map(({ score }) => score));
	return scores
		.filter(({ score }) => score === bestScore)
		.map(({ teamId }) => teamId);
}

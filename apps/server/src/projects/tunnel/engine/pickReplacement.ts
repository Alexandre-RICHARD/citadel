import type { GameQuestionBean } from "../bean/game/gameQuestionBean.type.ts";

function isCloser(
	candidate: GameQuestionBean,
	best: GameQuestionBean,
	cancelled: GameQuestionBean,
): boolean {
	const candidateGap = Math.abs(candidate.difficulty - cancelled.difficulty);
	const bestGap = Math.abs(best.difficulty - cancelled.difficulty);
	if (candidateGap !== bestGap) return candidateGap < bestGap;
	return candidate.difficulty < best.difficulty;
}

/**
 * La question de réserve qui remplace une question annulée : du même niveau, sinon du niveau le plus proche ; à
 * égalité, la plus facile (une question annulée ne doit pas rendre le thème plus dur), puis la première de la réserve
 */
export function pickReplacement(
	reserve: readonly GameQuestionBean[],
	cancelled: GameQuestionBean,
): GameQuestionBean | null {
	let best: GameQuestionBean | null = null;
	for (const candidate of reserve) {
		if (best === null || isCloser(candidate, best, cancelled)) best = candidate;
	}
	return best;
}

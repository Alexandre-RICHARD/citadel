import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";

import type { GameState } from "./type/gameState.type.ts";

// Le score d'une équipe, jamais stocké : les points des questions qu'elle a encaissées, plus ses ajustements
export function computeTeamScore(state: GameState, teamId: number): number {
	let score = 0;
	for (const progress of state.questions.values())
		if (
			progress.state === QuestionStateEnum.VALIDATED &&
			progress.validatedByTeamId === teamId
		)
			score += progress.pointsAwarded ?? 0;

	for (const adjustment of state.adjustments.get(teamId) ?? [])
		score += adjustment.points;

	return score;
}

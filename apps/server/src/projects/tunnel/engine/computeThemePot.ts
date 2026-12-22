import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";

import type { GameQuestionBean } from "../bean/game/gameQuestionBean.type.ts";
import type { QuestionProgress } from "./type/questionProgress.type.ts";

// La cagnotte d'un thème : les points obtenus de ses questions en suspens, quelle que soit l'équipe qui les a gagnés
export function computeThemePot(
	themeQuestions: readonly GameQuestionBean[],
	questions: Map<number, QuestionProgress>,
): number {
	let pot = 0;
	for (const question of themeQuestions) {
		const progress = questions.get(question.id);
		if (progress?.state === QuestionStateEnum.PENDING)
			pot += progress.pointsAwarded ?? 0;
	}
	return pot;
}

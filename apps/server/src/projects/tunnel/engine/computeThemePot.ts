import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";

import type { GameThemeBean } from "../bean/game/gameThemeBean.type.ts";
import type { QuestionProgress } from "./type/questionProgress.type.ts";

// La cagnotte d'un thème : les points obtenus de ses questions en suspens, quelle que soit l'équipe qui les a gagnés
export function computeThemePot(
	theme: GameThemeBean,
	questions: Map<number, QuestionProgress>,
): number {
	let pot = 0;
	for (const question of theme.questions) {
		const progress = questions.get(question.id);
		if (progress?.state === QuestionStateEnum.PENDING)
			pot += progress.pointsAwarded ?? 0;
	}
	return pot;
}

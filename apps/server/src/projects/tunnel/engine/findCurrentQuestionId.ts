import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";

import type { GameThemeBean } from "../bean/game/gameThemeBean.type.ts";
import type { QuestionProgress } from "./type/questionProgress.type.ts";

// La question en cours d'un thème : sa première question à jouer. C'est toujours elle qu'on pose. Vide : il n'en
// reste aucune
export function findCurrentQuestionId(
	theme: GameThemeBean,
	questions: Map<number, QuestionProgress>,
): number | null {
	const current = theme.questions.find(
		(question) =>
			questions.get(question.id)?.state === QuestionStateEnum.TO_PLAY,
	);
	return current?.id ?? null;
}

import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";

import type { GameQuestionBean } from "../bean/game/gameQuestionBean.type.ts";
import type { QuestionProgress } from "./type/questionProgress.type.ts";

// La question en cours d'un thème : sa première question à jouer, dans l'ordre en jeu (celui qui tient compte des
// annulations). C'est toujours elle qu'on pose. Vide : il n'en reste aucune
export function findCurrentQuestionId(
	themeQuestions: readonly GameQuestionBean[],
	questions: Map<number, QuestionProgress>,
): number | null {
	const current = themeQuestions.find(
		(question) =>
			questions.get(question.id)?.state === QuestionStateEnum.TO_PLAY,
	);
	return current?.id ?? null;
}

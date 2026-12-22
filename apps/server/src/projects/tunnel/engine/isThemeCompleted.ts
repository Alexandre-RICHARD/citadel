import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";

import type { GameQuestionBean } from "../bean/game/gameQuestionBean.type.ts";
import type { QuestionProgress } from "./type/questionProgress.type.ts";

// Un thème est terminé quand toutes ses questions en jeu sont validées : il ne peut plus être choisi. Un thème dont
// toutes les questions ont été annulées, sans réserve, l'est aussi. N'a de sens qu'une fois la partie lancée
export function isThemeCompleted(
	themeQuestions: readonly GameQuestionBean[],
	questions: Map<number, QuestionProgress>,
): boolean {
	return themeQuestions.every(
		(question) =>
			questions.get(question.id)?.state === QuestionStateEnum.VALIDATED,
	);
}

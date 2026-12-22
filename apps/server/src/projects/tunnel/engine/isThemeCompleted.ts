import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";

import type { GameThemeBean } from "../bean/game/gameThemeBean.type.ts";
import type { QuestionProgress } from "./type/questionProgress.type.ts";

// Un thème est terminé quand toutes ses questions sont validées : il ne peut plus être choisi
export function isThemeCompleted(
	theme: GameThemeBean,
	questions: Map<number, QuestionProgress>,
): boolean {
	return (
		theme.questions.length > 0 &&
		theme.questions.every(
			(question) =>
				questions.get(question.id)?.state === QuestionStateEnum.VALIDATED,
		)
	);
}

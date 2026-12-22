import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";

/**
 * La question en cours d'un thème : la première encore à jouer, dans l'ordre du tirage. undefined si le thème est
 * terminé (ou pas encore tiré)
 */
export function findCurrentQuestion<
	Question extends { position: number; state: QuestionStateEnum },
>(questions: readonly Question[]): Question | undefined {
	return [...questions]
		.sort((a, b) => a.position - b.position)
		.find(({ state }) => state === QuestionStateEnum.TO_PLAY);
}

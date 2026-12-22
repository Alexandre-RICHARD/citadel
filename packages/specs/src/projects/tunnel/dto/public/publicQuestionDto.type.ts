import type { QuestionStateEnum } from "../../enum/questionState.enum.ts";

// Une question vue par l'écran joueurs : seul son état est public. Énoncé, réponse, explication et points n'y sont
// qu'une fois la question validée ; son niveau jamais, pour garder le mystère de la répartition
export type PublicQuestionDto = {
	state: QuestionStateEnum;
	validatedByTeamId: number | null;
	pointsAwarded: number | null;
	statement: string | null;
	answer: string | null;
	explanation: string | null;
};

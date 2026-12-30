import type { QuestionStateEnum } from "../../enum/questionState.enum.ts";

// Une question vue par l'écran joueurs. Énoncé, réponse et explication n'y sont qu'une fois la question réussie (en
// suspens ou validée), comme l'équipe qui l'a réussie (answeredByTeamId). Celle qui l'a encaissée (validatedByTeamId,
// une autre en cas de vol) et les points, une fois validée ; son niveau jamais, pour garder le mystère de la répartition
export type PublicQuestionDto = {
	state: QuestionStateEnum;
	answeredByTeamId: number | null;
	validatedByTeamId: number | null;
	pointsAwarded: number | null;
	statement: string | null;
	answer: string | null;
	explanation: string | null;
};

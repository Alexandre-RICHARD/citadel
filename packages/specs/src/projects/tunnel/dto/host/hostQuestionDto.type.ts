import type { DifficultyEnum } from "../../enum/difficulty.enum.ts";
import type { QuestionStateEnum } from "../../enum/questionState.enum.ts";

// Une question tirée, telle que la voit le présentateur : tout, réponse et note privée comprises.
// answeredByTeamId : l'équipe qui l'a réussie (en suspens ou validée) ; validatedByTeamId : celle qui l'a encaissée.
// attemptCount : le nombre de fois où elle a été affichée
export type HostQuestionDto = {
	id: number;
	position: number;
	difficulty: DifficultyEnum;
	points: number;
	timerSeconds: number;
	statement: string;
	answer: string;
	explanation: string | null;
	hostNote: string | null;
	state: QuestionStateEnum;
	pointsAwarded: number | null;
	answeredByTeamId: number | null;
	validatedByTeamId: number | null;
	attemptCount: number;
};

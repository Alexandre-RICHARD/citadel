import type { DifficultyEnum } from "../../enum/difficulty.enum.ts";

// Les réponses justes d'une équipe à un niveau, parmi celles qu'elle a données
export type StatsSuccessDto = {
	teamId: number;
	difficulty: DifficultyEnum;
	correctCount: number;
	answerCount: number;
};

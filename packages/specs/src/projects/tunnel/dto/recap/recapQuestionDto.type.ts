import type { DifficultyEnum } from "../../enum/difficulty.enum.ts";

// Une question validée, relue après la partie. number : sa place dans le thème, à partir de 1
export type RecapQuestionDto = {
	number: number;
	difficulty: DifficultyEnum;
	statement: string;
	answer: string;
	explanation: string | null;
	pointsAwarded: number;
	validatedByTeamId: number;
};

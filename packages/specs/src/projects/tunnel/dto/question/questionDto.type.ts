import type { DifficultyEnum } from "../../enum/difficulty.enum.ts";

// isUsed : une copie de la question a été tirée dans une partie qui n'est pas de test
export type QuestionDto = {
	id: number;
	themeId: number;
	difficulty: DifficultyEnum;
	statement: string;
	answer: string;
	explanation: string | null;
	hostNote: string | null;
	isUsed: boolean;
	createdAt: string;
	updatedAt: string;
};

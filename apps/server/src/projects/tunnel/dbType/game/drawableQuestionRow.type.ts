import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";

// Une question de la banque qu'un tirage peut prendre
export type DrawableQuestionRow = {
	id: number;
	difficulty: DifficultyEnum;
	statement: string;
	answer: string;
	explanation: string | null;
	hostNote: string | null;
};

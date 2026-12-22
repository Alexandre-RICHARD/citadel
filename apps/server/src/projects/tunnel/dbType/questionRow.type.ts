import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";

export type QuestionRow = {
	id: number;
	themeId: number;
	difficulty: DifficultyEnum;
	statement: string;
	answer: string;
	explanation: string | null;
	hostNote: string | null;
	isUsed: number;
	createdAt: Date;
	updatedAt: Date;
};

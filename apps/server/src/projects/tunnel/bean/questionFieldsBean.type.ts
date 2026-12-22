import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";

export type QuestionFieldsBean = {
	difficulty: DifficultyEnum;
	statement: string;
	answer: string;
	explanation: string | null;
	hostNote: string | null;
};

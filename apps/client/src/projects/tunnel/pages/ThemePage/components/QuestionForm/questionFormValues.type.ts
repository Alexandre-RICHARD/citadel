import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";

// Les champs tels que saisis : vides plutôt que null
export type QuestionFormValues = {
	difficulty: DifficultyEnum;
	statement: string;
	answer: string;
	explanation: string;
	hostNote: string;
};

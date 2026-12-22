import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";

export type QuestionFm = {
	id: number;
	themeId: number;
	difficulty: DifficultyEnum;
	statement: string;
	answer: string;
	// Du Markdown
	explanation: string | null;
	hostNote: string | null;
	// Tirée dans une partie qui n'est pas de test
	isUsed: boolean;
	isTemporary: boolean;
};

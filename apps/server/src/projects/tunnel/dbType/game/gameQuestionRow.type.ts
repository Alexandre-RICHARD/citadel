import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";

// position vide : une question de réserve
export type GameQuestionRow = {
	id: number;
	gameThemeId: number;
	position: number | null;
	difficulty: DifficultyEnum;
	points: number;
	timerSeconds: number;
	statement: string;
	answer: string;
	explanation: string | null;
	hostNote: string | null;
};

import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";

// Une question tirée dans une partie (position remplie) : la copie figée de la banque
export type GameQuestionBean = {
	id: number;
	position: number;
	difficulty: DifficultyEnum;
	points: number;
	timerSeconds: number;
	statement: string;
	answer: string;
	explanation: string | null;
	hostNote: string | null;
};

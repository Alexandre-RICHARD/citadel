import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";

// Une question copiée dans une partie, figée : tirée (position remplie) ou en réserve (position vide)
export type GameQuestionBean = {
	id: number;
	position: number | null;
	difficulty: DifficultyEnum;
	points: number;
	timerSeconds: number;
	statement: string;
	answer: string;
	explanation: string | null;
	hostNote: string | null;
};

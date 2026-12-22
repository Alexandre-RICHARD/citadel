import type { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";

// Les booléens arrivent en 0 ou 1 de MariaDB
export type GameRow = {
	id: number;
	userId: number;
	name: string;
	code: string;
	recapToken: string;
	status: GameStatusEnum;
	timerEnabled: number;
	maxQuestionsPerTheme: number;
	excludeUsedQuestions: number;
	isTest: number;
	firstTierPercent: number;
	drawnAt: Date | null;
	startedAt: Date | null;
	createdAt: Date;
};

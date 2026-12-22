import type { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";

export type GameSummaryRow = {
	id: number;
	name: string;
	code: string;
	status: GameStatusEnum;
	recapToken: string;
	isTest: number;
	themeCount: number;
	teamCount: number;
	createdAt: Date;
	startedAt: Date | null;
};

import type { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";

export type GameSummaryFm = {
	id: number;
	name: string;
	code: string;
	status: GameStatusEnum;
	recapToken: string | null;
	isTest: boolean;
	themeCount: number;
	teamCount: number;
	createdAt: Date;
	startedAt: Date | null;
	isTemporary: boolean;
};

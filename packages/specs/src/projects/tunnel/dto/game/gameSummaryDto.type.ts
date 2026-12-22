import type { GameStatusEnum } from "../../enum/gameStatus.enum.ts";

// Une partie dans la liste « Mes parties »
export type GameSummaryDto = {
	id: number;
	name: string;
	code: string;
	status: GameStatusEnum;
	isTest: boolean;
	themeCount: number;
	teamCount: number;
	createdAt: string;
	startedAt: string | null;
};

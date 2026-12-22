import type { GameStatusEnum } from "../../enum/gameStatus.enum.ts";

// Une partie dans la liste « Mes parties ». recapToken : le jeton du lien de récapitulatif, une fois le résultat
// verrouillé (vide avant : le lien ne mènerait encore nulle part)
export type GameSummaryDto = {
	id: number;
	name: string;
	code: string;
	status: GameStatusEnum;
	recapToken: string | null;
	isTest: boolean;
	themeCount: number;
	teamCount: number;
	createdAt: string;
	startedAt: string | null;
};

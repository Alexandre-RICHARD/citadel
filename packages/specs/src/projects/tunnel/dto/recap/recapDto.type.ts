import type { GameStatsDto } from "../stats/gameStatsDto.type.ts";
import type { RecapTeamDto } from "./recapTeamDto.type.ts";
import type { RecapThemeDto } from "./recapThemeDto.type.ts";

// Le résumé d'une partie verrouillée, par son lien permanent : sans compte, sans aucun prénom complet. teams : dans
// l'ordre du classement officiel. lockedAt : l'heure du verrouillage
export type RecapDto = {
	name: string;
	isTest: boolean;
	lockedAt: string;
	winnerTeamIds: number[];
	teams: RecapTeamDto[];
	themes: RecapThemeDto[];
	stats: GameStatsDto;
};

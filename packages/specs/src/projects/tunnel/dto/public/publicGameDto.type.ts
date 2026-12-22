import type { GameStatusEnum } from "../../enum/gameStatus.enum.ts";
import type { PublicSceneDto } from "./publicSceneDto.type.ts";
import type { PublicTeamDto } from "./publicTeamDto.type.ts";
import type { PublicThemeDto } from "./publicThemeDto.type.ts";

// La projection publique d'une partie, pour tout écran qui a le code : jamais une donnée que l'écran ne doit pas
// montrer. themes : en brouillon, avant le tirage, questionCount est le nombre qui sera tiré au plus
export type PublicGameDto = {
	name: string;
	code: string;
	status: GameStatusEnum;
	timerEnabled: boolean;
	isTest: boolean;
	isDrawn: boolean;
	themes: PublicThemeDto[];
	teams: PublicTeamDto[];
	activeTeamId: number | null;
	scene: PublicSceneDto;
	serverNow: string;
};

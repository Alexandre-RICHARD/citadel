import type { PlayActionBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/games/playAction/playActionBodyDto.type";

// Une action de jeu du présentateur, telle que l'envoie la console
export type GameActionFm = PlayActionBodyDto["action"];

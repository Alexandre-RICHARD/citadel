import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum";

// Raisons des codes métier, après « Impossible de … : »
export const tunnelErrorReasons: Record<TunnelErrorCodeEnum, string> = {
	[TunnelErrorCodeEnum.THEME_NOT_FOUND]: "ce thème n'existe plus",
	[TunnelErrorCodeEnum.THEME_NAME_TAKEN]: "un thème du même nom existe déjà",
	[TunnelErrorCodeEnum.QUESTION_NOT_FOUND]: "cette question n'existe plus",
	[TunnelErrorCodeEnum.GAME_NOT_FOUND]: "cette partie n'existe plus",
	[TunnelErrorCodeEnum.TEAM_NOT_FOUND]: "cette équipe n'existe plus",
	[TunnelErrorCodeEnum.GAME_NOT_DRAFT]: "la partie est déjà lancée",
	[TunnelErrorCodeEnum.GAME_NOT_READY]:
		"il faut d'abord tirer les questions et créer au moins deux équipes",
	[TunnelErrorCodeEnum.NO_THEME_SELECTED]: "aucun thème n'est choisi",
	[TunnelErrorCodeEnum.NO_QUESTION_TO_DRAW]:
		"un thème n'a aucune question à tirer",
	[TunnelErrorCodeEnum.TEAM_LIMIT_REACHED]: "dix équipes au plus",
	[TunnelErrorCodeEnum.TEAM_NAME_TAKEN]: "une équipe porte déjà ce nom",
	[TunnelErrorCodeEnum.TEAM_COLOR_TAKEN]: "une équipe a déjà cette couleur",
	[TunnelErrorCodeEnum.TEAM_ORDER_MISMATCH]:
		"la liste des équipes a changé entre-temps",
	[TunnelErrorCodeEnum.STALE_GAME_STATE]:
		"une autre action vient de passer, l'écran se met à jour",
	[TunnelErrorCodeEnum.ACTION_NOT_ALLOWED]:
		"cette action n'est plus possible à ce moment du jeu",
	[TunnelErrorCodeEnum.JOIN_BLOCKED]:
		"trop de codes erronés depuis cet appareil, réessayer dans quelques minutes",
	[TunnelErrorCodeEnum.ROOM_FULL]: "la salle est pleine",
};

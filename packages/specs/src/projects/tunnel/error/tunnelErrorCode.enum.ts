// Codes d'erreur métier du Tunnel, partagés entre les endpoints
export enum TunnelErrorCodeEnum {
	// Le thème n'existe pas, appartient à un autre compte, ou est public alors que l'action demande d'en être
	// propriétaire
	THEME_NOT_FOUND = "THEME_NOT_FOUND",
	THEME_NAME_TAKEN = "THEME_NAME_TAKEN",
	QUESTION_NOT_FOUND = "QUESTION_NOT_FOUND",
	// La partie n'existe pas, appartient à un autre compte, ou (pour l'écran joueurs) est clôturée
	GAME_NOT_FOUND = "GAME_NOT_FOUND",
	TEAM_NOT_FOUND = "TEAM_NOT_FOUND",
	// La configuration ne se modifie plus une fois la partie lancée
	GAME_NOT_DRAFT = "GAME_NOT_DRAFT",
	// Lancement refusé : tirage pas fait, ou moins de deux équipes
	GAME_NOT_READY = "GAME_NOT_READY",
	NO_THEME_SELECTED = "NO_THEME_SELECTED",
	// Un thème choisi n'a aucune question à tirer (aucune, ou toutes déjà utilisées)
	NO_QUESTION_TO_DRAW = "NO_QUESTION_TO_DRAW",
	TEAM_LIMIT_REACHED = "TEAM_LIMIT_REACHED",
	TEAM_NAME_TAKEN = "TEAM_NAME_TAKEN",
	TEAM_COLOR_TAKEN = "TEAM_COLOR_TAKEN",
	// L'ordre de passage envoyé ne contient pas exactement les équipes de la partie
	TEAM_ORDER_MISMATCH = "TEAM_ORDER_MISMATCH",
	// Une autre action est passée depuis ce que l'écran connaît (double appui, deuxième onglet)
	STALE_GAME_STATE = "STALE_GAME_STATE",
	// L'action n'a pas de sens à ce moment du jeu (juger sans question affichée, annuler trop tard…)
	ACTION_NOT_ALLOWED = "ACTION_NOT_ALLOWED",
	// Trop de codes erronés depuis cet appareil (ou cette adresse) : la saisie est bloquée quelques minutes
	JOIN_BLOCKED = "JOIN_BLOCKED",
	// Vingt appareils regardent déjà la partie : l'écran réessaie de lui-même
	ROOM_FULL = "ROOM_FULL",
}

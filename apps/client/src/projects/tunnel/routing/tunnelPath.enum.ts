// Les pages du Tunnel, sous /tunnel
export enum TunnelPathEnum {
	MENU = "/tunnel",
	// Les règles du jeu, ouvertes à tous
	RULES = "/tunnel/rules",
	THEMES = "/tunnel/themes",
	IMPORT = "/tunnel/import",
	GAMES = "/tunnel/games",
	// L'écran joueurs, ouvert sans compte : la saisie du code, puis /tunnel/play/<code>
	PLAY = "/tunnel/play",
	// Le récapitulatif d’une partie verrouillée, par son lien permanent : /tunnel/recap/<jeton>
	RECAP = "/tunnel/recap",
}

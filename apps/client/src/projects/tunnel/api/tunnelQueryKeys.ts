const ROOT = "tunnel";

// Racines distinctes : invalider la liste des thèmes ne touche pas aux questions de chaque thème
export const tunnelQueryKeys = {
	// Le préfixe de toutes les lectures du projet : ses données supprimées depuis le profil quittent le cache
	all: () => [ROOT] as const,
	themeList: () => [ROOT, "themeList"] as const,
	themeQuestions: (themeId: number) =>
		[ROOT, "themeQuestions", themeId] as const,
	gameList: () => [ROOT, "gameList"] as const,
	// Toute la partie vue par son présentateur, tenue à jour par son flux SSE
	hostGame: (gameId: number) => [ROOT, "hostGame", gameId] as const,
	// La projection publique d'une partie, pour l'écran joueurs
	publicGame: (code: string) => [ROOT, "publicGame", code] as const,
	// Le dernier message éphémère du présentateur, reçu par le flux de l'écran joueurs ; jamais lu au serveur
	gameSignal: (code: string) => [ROOT, "gameSignal", code] as const,
	// Le récapitulatif d’une partie verrouillée, par son jeton
	recap: (token: string) => [ROOT, "recap", token] as const,
	// Une seule mutation à la fois par action et par élément
	mutation: (action: string, id?: number) =>
		id === undefined ? [ROOT, action] : [ROOT, action, id],
};

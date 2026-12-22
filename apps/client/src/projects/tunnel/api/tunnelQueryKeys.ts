const ROOT = "tunnel";

// Racines distinctes : invalider la liste des thèmes ne touche pas aux questions de chaque thème
export const tunnelQueryKeys = {
	// Le préfixe de toutes les lectures du projet : ses données supprimées depuis le profil quittent le cache
	all: () => [ROOT] as const,
	themeList: () => [ROOT, "themeList"] as const,
	themeQuestions: (themeId: number) =>
		[ROOT, "themeQuestions", themeId] as const,
	// Une seule mutation à la fois par action et par élément
	mutation: (action: string, id?: number) =>
		id === undefined ? [ROOT, action] : [ROOT, action, id],
};

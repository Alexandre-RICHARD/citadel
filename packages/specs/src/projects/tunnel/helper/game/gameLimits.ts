// Les bornes d'une partie, vérifiées par le serveur et affichées par le front
export const gameLimits = {
	minTeams: 2,
	// Une couleur par équipe : au-delà de dix, deux teintes se confondraient depuis le canapé
	maxTeams: 10,
	maxMembersPerTeam: 20,
	maxThemes: 30,
	maxQuestionsPerTheme: 50,
	defaultQuestionsPerTheme: 10,
	minFirstTierPercent: 1,
	maxFirstTierPercent: 119,
	defaultFirstTierPercent: 60,
	// Un ajustement de points, dans un sens ou dans l'autre
	maxAdjustment: 100,
	// Le temps ajouté d'un coup au chrono d'une question
	maxTimerExtensionSeconds: 120,
	// Les appareils qui regardent une partie, TV comprise
	maxDevices: 20,
	// Le temps laissé pour annuler la dernière action importante
	undoWindowMs: 10_000,
} as const;

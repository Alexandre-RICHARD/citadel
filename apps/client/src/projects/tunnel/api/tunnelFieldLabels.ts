// Nom de chaque champ des corps de requête, pour les erreurs de saisie : « l'énoncé doit contenir au plus 1000 caractères »
export const tunnelFieldLabels: Readonly<Record<string, string>> = {
	name: "le nom",
	icon: "l'emoji",
	color: "la couleur",
	difficulty: "le niveau",
	statement: "l'énoncé",
	answer: "la réponse",
	explanation: "l'explication",
	hostNote: "la note du présentateur",
	// Une partie
	timerEnabled: "le chrono",
	maxQuestionsPerTheme: "le nombre de questions par thème",
	excludeUsedQuestions: "l'exclusion des questions utilisées",
	isTest: "la partie de test",
	firstTierPercent: "le premier palier",
	themeIds: "la liste des thèmes",
	members: "les membres",
	teamIds: "la liste des équipes",
	points: "les points",
	reason: "le motif",
	// Le fichier d'import
	format: "le format",
	version: "la version",
	themes: "la liste des thèmes",
	questions: "la liste des questions",
	theme_id: "l'identifiant du thème",
};

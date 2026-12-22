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
	// Le fichier d'import
	format: "le format",
	version: "la version",
	themes: "la liste des thèmes",
	questions: "la liste des questions",
	theme_id: "l'identifiant du thème",
};

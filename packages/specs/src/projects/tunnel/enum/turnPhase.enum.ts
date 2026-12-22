// Où en est le tour de l'équipe active. DECIDING : elle vient de réussir et choisit de continuer ou de s'arrêter.
// OVER : plus aucun tour, la partie est terminée
export enum TurnPhaseEnum {
	CHOOSING_THEME = "choosing_theme",
	THEME_CHOSEN = "theme_chosen",
	QUESTION_SHOWN = "question_shown",
	DECIDING = "deciding",
	OVER = "over",
}

// Où en est le tour de l'équipe active. DECIDING : elle vient de réussir et choisit de continuer ou de s'arrêter.
// REPLACEMENT_CHOICE : sa question vient d'être annulée, elle joue la suivante (la remplaçante) ou se retire.
// OVER : plus aucun tour, la partie est terminée
export enum TurnPhaseEnum {
	CHOOSING_THEME = "choosing_theme",
	THEME_CHOSEN = "theme_chosen",
	QUESTION_SHOWN = "question_shown",
	DECIDING = "deciding",
	REPLACEMENT_CHOICE = "replacement_choice",
	OVER = "over",
}

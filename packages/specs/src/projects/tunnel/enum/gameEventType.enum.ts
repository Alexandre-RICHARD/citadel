// Les événements du journal d'une partie : l'état se recalcule en les rejouant dans l'ordre.
// ACTION_UNDONE n'a aucun effet sur le jeu : il trace l'annulation d'un événement, marqué undone_at
export enum GameEventTypeEnum {
	THEME_CHOSEN = "theme_chosen",
	QUESTION_SHOWN = "question_shown",
	ANSWER_JUDGED = "answer_judged",
	STREAK_CONTINUED = "streak_continued",
	STREAK_BANKED = "streak_banked",
	SCORE_ADJUSTED = "score_adjusted",
	SCENE_CHANGED = "scene_changed",
	GAME_FINISHED = "game_finished",
	RESULT_LOCKED = "result_locked",
	ACTION_UNDONE = "action_undone",
}

// Les événements du journal d'une partie : l'état se recalcule en les rejouant dans l'ordre.
// ACTION_UNDONE n'a aucun effet sur le jeu : il trace l'annulation d'un événement, marqué undone_at.
// Atteindre un palier n'est pas un événement : le moteur le constate en rejouant, après chaque encaissement et
// chaque ajustement
export enum GameEventTypeEnum {
	THEME_CHOSEN = "theme_chosen",
	QUESTION_SHOWN = "question_shown",
	ANSWER_JUDGED = "answer_judged",
	STREAK_CONTINUED = "streak_continued",
	STREAK_BANKED = "streak_banked",
	QUESTION_CANCELLED = "question_cancelled",
	TURN_WITHDRAWN = "turn_withdrawn",
	TURN_PASSED = "turn_passed",
	TEAM_PAUSED = "team_paused",
	TEAM_RESUMED = "team_resumed",
	TIMER_PAUSED = "timer_paused",
	TIMER_RESUMED = "timer_resumed",
	TIMER_EXTENDED = "timer_extended",
	TIER_CONTINUED = "tier_continued",
	GAME_PAUSED = "game_paused",
	GAME_RESUMED = "game_resumed",
	SCORE_ADJUSTED = "score_adjusted",
	SCENE_CHANGED = "scene_changed",
	GAME_FINISHED = "game_finished",
	RESULT_LOCKED = "result_locked",
	FREE_PLAY_STARTED = "free_play_started",
	GAME_CLOSED = "game_closed",
	ACTION_UNDONE = "action_undone",
}

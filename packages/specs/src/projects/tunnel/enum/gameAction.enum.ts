// Les actions de jeu du présentateur, envoyées une à une avec le numéro du dernier événement connu
export enum GameActionEnum {
	CHOOSE_THEME = "choose_theme",
	SHOW_QUESTION = "show_question",
	JUDGE = "judge",
	CONTINUE_STREAK = "continue_streak",
	BANK_STREAK = "bank_streak",
	UNDO = "undo",
	ADJUST_SCORE = "adjust_score",
	SHOW_SCENE = "show_scene",
	FINISH_GAME = "finish_game",
	LOCK_RESULT = "lock_result",
}

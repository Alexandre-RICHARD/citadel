// Ce qu'affiche un écran joueurs qui suit le présentateur (la TV). Le serveur n'envoie que ce que la scène montre
export enum SceneEnum {
	LOBBY = "lobby",
	RULES = "rules",
	BOARD = "board",
	THEME_CHOSEN = "theme_chosen",
	QUESTION = "question",
	CORRECT_ANSWER = "correct_answer",
	WRONG_ANSWER = "wrong_answer",
	QUESTION_CANCELLED = "question_cancelled",
	BANKED = "banked",
	TIER_REACHED = "tier_reached",
	RANKING = "ranking",
	PAUSE = "pause",
	VICTORY = "victory",
}

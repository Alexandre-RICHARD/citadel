/**
 * Comme isQuestionUsedSql, sans compter la partie :gameId elle-même : son propre tirage, relancé, efface ses copies.
 * Condition SQL sur l'alias `q` de tunnel_question
 */
export const isQuestionUsedElsewhereSql = `EXISTS (
	SELECT 1
	FROM tunnel_game_question gq
	JOIN tunnel_game_theme gt ON gt.id = gq.game_theme_id
	JOIN tunnel_game g ON g.id = gt.game_id
	WHERE gq.source_question_id = q.id
		AND gq.position IS NOT NULL
		AND g.is_test = FALSE
		AND g.id <> :gameId
)`;

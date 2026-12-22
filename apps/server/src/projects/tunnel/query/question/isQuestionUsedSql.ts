/**
 * Condition SQL, sur l'alias `q` de tunnel_question : la question est utilisée si une copie en a été tirée (position
 * remplie, donc hors réserve) dans une partie qui n'est pas de test. Rien n'est stocké : relancer le tirage d'un
 * brouillon ou le supprimer libère ses questions
 */
export const isQuestionUsedSql = `EXISTS (
	SELECT 1
	FROM tunnel_game_question gq
	JOIN tunnel_game_theme gt ON gt.id = gq.game_theme_id
	JOIN tunnel_game g ON g.id = gt.game_id
	WHERE gq.source_question_id = q.id
		AND gq.position IS NOT NULL
		AND g.is_test = FALSE
)`;

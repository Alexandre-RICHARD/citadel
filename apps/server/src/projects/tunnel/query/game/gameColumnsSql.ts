// Les colonnes d'une partie, sous les noms de GameRow ; sur l'alias `g` de tunnel_game
export const gameColumnsSql = `
	g.id,
	g.user_id AS userId,
	g.name,
	g.code,
	g.recap_token AS recapToken,
	g.status,
	g.timer_enabled AS timerEnabled,
	g.max_questions_per_theme AS maxQuestionsPerTheme,
	g.exclude_used_questions AS excludeUsedQuestions,
	g.is_test AS isTest,
	g.first_tier_percent AS firstTierPercent,
	g.drawn_at AS drawnAt,
	g.started_at AS startedAt,
	g.created_at AS createdAt
`;

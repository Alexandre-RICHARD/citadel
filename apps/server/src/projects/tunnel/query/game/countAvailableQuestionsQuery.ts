import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import { isQuestionUsedElsewhereSql } from "../question/isQuestionUsedElsewhereSql.ts";

/**
 * Pour chaque thème de la banque, combien de questions du compte un tirage de la partie pourrait prendre : toutes, ou
 * celles qu'aucune autre partie n'a utilisées. Un thème sans question n'est pas dans la Map
 */
export async function countAvailableQuestionsQuery(
	userId: number,
	gameId: number,
	sourceThemeIds: number[],
	excludeUsedQuestions: boolean,
): Promise<Map<number, number>> {
	if (sourceThemeIds.length === 0) return new Map();
	try {
		const rows = await sequelize.query<{ themeId: number; count: number }>(
			`
				SELECT q.theme_id AS themeId, COUNT(*) AS count
				FROM tunnel_question q
				WHERE q.user_id = :userId
					AND q.theme_id IN (:sourceThemeIds)
					AND (:excludeUsedQuestions = FALSE OR NOT ${isQuestionUsedElsewhereSql})
				GROUP BY q.theme_id
			`,
			{
				type: QueryTypes.SELECT,
				replacements: { userId, gameId, sourceThemeIds, excludeUsedQuestions },
			},
		);
		return new Map(rows.map(({ themeId, count }) => [themeId, Number(count)]));
	} catch (error) {
		throw new DatabaseError("Failed to count available questions", {
			cause: error,
		});
	}
}

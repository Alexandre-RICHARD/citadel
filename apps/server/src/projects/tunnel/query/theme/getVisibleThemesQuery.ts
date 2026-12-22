import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { ThemeStatsRow } from "../../dbType/themeStatsRow.type.ts";
import { isQuestionUsedSql } from "../question/isQuestionUsedSql.ts";

/**
 * Les thèmes que voit un compte (les siens et les publics), triés par nom, avec les compteurs de SES questions.
 * themeId : un seul thème, pour la réponse d'une création ou d'une modification
 */
export async function getVisibleThemesQuery(
	userId: number,
	themeId: number | null = null,
): Promise<ThemeStatsRow[]> {
	try {
		return await sequelize.query<ThemeStatsRow>(
			`
				SELECT
					t.id,
					t.name,
					t.icon,
					t.color,
					t.user_id IS NULL AS isPublic,
					SUM(q.difficulty = 1) AS easyCount,
					SUM(q.difficulty = 2) AS intermediateCount,
					SUM(q.difficulty = 3) AS hardCount,
					SUM(q.difficulty = 4) AS extremeCount,
					SUM(${isQuestionUsedSql}) AS usedCount
				FROM tunnel_theme t
				LEFT JOIN tunnel_question q ON q.theme_id = t.id AND q.user_id = :userId
				WHERE (t.user_id = :userId OR t.user_id IS NULL)
					AND (:themeId IS NULL OR t.id = :themeId)
				GROUP BY t.id
				ORDER BY t.name, t.id
			`,
			{ replacements: { userId, themeId }, type: QueryTypes.SELECT },
		);
	} catch (error) {
		throw new DatabaseError("Failed to fetch themes", { cause: error });
	}
}

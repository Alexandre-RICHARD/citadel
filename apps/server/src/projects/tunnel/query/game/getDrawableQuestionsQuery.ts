import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { DrawableQuestionRow } from "../../dbType/game/drawableQuestionRow.type.ts";
import { isQuestionUsedElsewhereSql } from "../question/isQuestionUsedElsewhereSql.ts";

// Les questions du compte qu'un tirage peut prendre dans un thème de la banque (seules les siennes, même publique)
export async function getDrawableQuestionsQuery(
	userId: number,
	gameId: number,
	sourceThemeId: number,
	excludeUsedQuestions: boolean,
	transaction: Transaction,
): Promise<DrawableQuestionRow[]> {
	try {
		return await sequelize.query<DrawableQuestionRow>(
			`
				SELECT q.id, q.difficulty, q.statement, q.answer, q.explanation, q.host_note AS hostNote
				FROM tunnel_question q
				WHERE q.user_id = :userId
					AND q.theme_id = :sourceThemeId
					AND (:excludeUsedQuestions = FALSE OR NOT ${isQuestionUsedElsewhereSql})
			`,
			{
				type: QueryTypes.SELECT,
				replacements: { userId, gameId, sourceThemeId, excludeUsedQuestions },
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to fetch drawable questions", {
			cause: error,
		});
	}
}

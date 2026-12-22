import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { QuestionRow } from "../../dbType/questionRow.type.ts";
import { isQuestionUsedSql } from "./isQuestionUsedSql.ts";

type QuestionFilter = { themeId: number } | { questionId: number };

// Les questions du compte, d'un thème (par niveau puis ordre de création) ou une seule
export async function getQuestionsQuery(
	userId: number,
	filter: QuestionFilter,
): Promise<QuestionRow[]> {
	const themeId = "themeId" in filter ? filter.themeId : null;
	const questionId = "questionId" in filter ? filter.questionId : null;

	try {
		return await sequelize.query<QuestionRow>(
			`
				SELECT
					q.id,
					q.theme_id AS themeId,
					q.difficulty,
					q.statement,
					q.answer,
					q.explanation,
					q.host_note AS hostNote,
					${isQuestionUsedSql} AS isUsed,
					q.created_at AS createdAt,
					q.updated_at AS updatedAt
				FROM tunnel_question q
				WHERE q.user_id = :userId
					AND (:themeId IS NULL OR q.theme_id = :themeId)
					AND (:questionId IS NULL OR q.id = :questionId)
				ORDER BY q.difficulty, q.id
			`,
			{
				replacements: { userId, themeId, questionId },
				type: QueryTypes.SELECT,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to fetch questions", { cause: error });
	}
}

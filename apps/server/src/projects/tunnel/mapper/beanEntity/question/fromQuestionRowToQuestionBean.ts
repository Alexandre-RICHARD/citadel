import type { QuestionBean } from "../../../bean/questionBean.type.ts";
import type { QuestionRow } from "../../../dbType/questionRow.type.ts";

export function fromQuestionRowToQuestionBean(row: QuestionRow): QuestionBean {
	return {
		id: row.id,
		themeId: row.themeId,
		difficulty: row.difficulty,
		statement: row.statement,
		answer: row.answer,
		explanation: row.explanation,
		hostNote: row.hostNote,
		isUsed: Boolean(row.isUsed),
		createdAt: row.createdAt,
		updatedAt: row.updatedAt,
	};
}

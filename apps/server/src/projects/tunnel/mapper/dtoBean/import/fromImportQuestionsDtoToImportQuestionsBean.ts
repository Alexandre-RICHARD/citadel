import type { ImportQuestionsBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/imports/importQuestions/importQuestionsBodyDto.type.ts";

import type { ImportQuestionsBean } from "../../../bean/importQuestionsBean.type.ts";

export function fromImportQuestionsDtoToImportQuestionsBean(
	importQuestionsBodyDto: ImportQuestionsBodyDto,
): ImportQuestionsBean {
	return {
		themeIds: [
			...new Set(importQuestionsBodyDto.themes.map((theme) => theme.theme_id)),
		],
		questions: importQuestionsBodyDto.themes.flatMap((theme) =>
			theme.questions.map((question) => ({
				themeId: theme.theme_id,
				difficulty: question.difficulty,
				statement: question.statement,
				answer: question.answer,
				explanation: question.explanation,
				hostNote: null,
			})),
		),
	};
}

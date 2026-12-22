import type { QuestionDto } from "@citadel/specs/src/projects/tunnel/dto/question/questionDto.type.ts";

import type { QuestionBean } from "../../../bean/questionBean.type.ts";

export function fromQuestionBeanToQuestionDto(
	questionBean: QuestionBean,
): QuestionDto {
	return {
		id: questionBean.id,
		themeId: questionBean.themeId,
		difficulty: questionBean.difficulty,
		statement: questionBean.statement,
		answer: questionBean.answer,
		explanation: questionBean.explanation,
		hostNote: questionBean.hostNote,
		isUsed: questionBean.isUsed,
		createdAt: questionBean.createdAt.toISOString(),
		updatedAt: questionBean.updatedAt.toISOString(),
	};
}

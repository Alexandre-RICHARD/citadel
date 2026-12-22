import type { QuestionDto } from "@citadel/specs/src/projects/tunnel/dto/question/questionDto.type";

import { isTemporaryId } from "../../../../common/api/mutation/isTemporaryId";
import type { QuestionFm } from "./questionFm.type";

export function fromQuestionDtoToQuestionFm(question: QuestionDto): QuestionFm {
	return {
		id: question.id,
		themeId: question.themeId,
		difficulty: question.difficulty,
		statement: question.statement,
		answer: question.answer,
		explanation: question.explanation,
		hostNote: question.hostNote,
		isUsed: question.isUsed,
		isTemporary: isTemporaryId(question.id),
	};
}

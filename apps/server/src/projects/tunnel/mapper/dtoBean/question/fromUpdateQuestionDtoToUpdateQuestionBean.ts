import type { UpdateQuestionBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/questions/updateQuestion/updateQuestionBodyDto.type.ts";
import type { UpdateQuestionPathParamDto } from "@citadel/specs/src/projects/tunnel/endpoint/questions/updateQuestion/updateQuestionPathParamDto.type.ts";

import type { UpdateQuestionBean } from "../../../bean/updateQuestionBean.type.ts";

export function fromUpdateQuestionDtoToUpdateQuestionBean(
	updateQuestionPathParamDto: UpdateQuestionPathParamDto,
	updateQuestionBodyDto: UpdateQuestionBodyDto,
): UpdateQuestionBean {
	return {
		id: updateQuestionPathParamDto.id,
		difficulty: updateQuestionBodyDto.difficulty,
		statement: updateQuestionBodyDto.statement,
		answer: updateQuestionBodyDto.answer,
		explanation: updateQuestionBodyDto.explanation,
		hostNote: updateQuestionBodyDto.hostNote,
	};
}

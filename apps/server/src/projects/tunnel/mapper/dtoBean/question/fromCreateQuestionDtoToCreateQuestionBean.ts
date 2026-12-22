import type { CreateQuestionBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/questions/createQuestion/createQuestionBodyDto.type.ts";
import type { CreateQuestionPathParamDto } from "@citadel/specs/src/projects/tunnel/endpoint/questions/createQuestion/createQuestionPathParamDto.type.ts";

import type { CreateQuestionBean } from "../../../bean/createQuestionBean.type.ts";

export function fromCreateQuestionDtoToCreateQuestionBean(
	createQuestionPathParamDto: CreateQuestionPathParamDto,
	createQuestionBodyDto: CreateQuestionBodyDto,
): CreateQuestionBean {
	return {
		themeId: createQuestionPathParamDto.themeId,
		difficulty: createQuestionBodyDto.difficulty,
		statement: createQuestionBodyDto.statement,
		answer: createQuestionBodyDto.answer,
		explanation: createQuestionBodyDto.explanation,
		hostNote: createQuestionBodyDto.hostNote,
	};
}

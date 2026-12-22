import type { QuestionListDto } from "@citadel/specs/src/projects/tunnel/dto/question/questionListDto.type";

import { fromQuestionDtoToQuestionFm } from "./fromQuestionDtoToQuestionFm";
import type { QuestionFm } from "./questionFm.type";

// Par niveau, puis dans l'ordre de saisie : une question créée de façon optimiste (id négatif) va en fin de son niveau.
// null (réponse 204) se lit comme une liste vide
export function fromQuestionListDtoToQuestionListFm(
	questionList: QuestionListDto | null,
): QuestionFm[] {
	return (questionList ?? [])
		.map(fromQuestionDtoToQuestionFm)
		.sort(
			(first, second) =>
				first.difficulty - second.difficulty ||
				Number(first.isTemporary) - Number(second.isTemporary) ||
				Math.abs(first.id) - Math.abs(second.id),
		);
}

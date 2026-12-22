import type { QuestionDto } from "@citadel/specs/src/projects/tunnel/dto/question/questionDto.type";
import type { GetThemeQuestions } from "@citadel/specs/src/projects/tunnel/endpoint/questions/getThemeQuestions/getThemeQuestionsEndpoint.interface";
import type { QueryClient } from "@tanstack/react-query";

import { updateCachedQueryData } from "../../../../common/api/cache/updateCachedQueryData";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// Sans effet si les questions du thème ne sont pas chargées. null (réponse 204) se lit comme une liste vide
export function updateCachedQuestions(
	queryClient: QueryClient,
	themeId: number,
	update: (questions: QuestionDto[]) => QuestionDto[],
): void {
	updateCachedQueryData<GetThemeQuestions["response"]["data"]>(
		queryClient,
		tunnelQueryKeys.themeQuestions(themeId),
		(questionList) => update(questionList ?? []),
	);
}

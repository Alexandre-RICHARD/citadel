import type { QuestionDto } from "@citadel/specs/src/projects/tunnel/dto/question/questionDto.type";
import type { GetThemeQuestions } from "@citadel/specs/src/projects/tunnel/endpoint/questions/getThemeQuestions/getThemeQuestionsEndpoint.interface";
import type { QueryClient } from "@tanstack/react-query";

import { tunnelQueryKeys } from "../tunnelQueryKeys";

// undefined : questions du thème pas encore chargées
export function getCachedQuestions(
	queryClient: QueryClient,
	themeId: number,
): QuestionDto[] | undefined {
	const questionList = queryClient.getQueryData<
		GetThemeQuestions["response"]["data"]
	>(tunnelQueryKeys.themeQuestions(themeId));
	return questionList === undefined ? undefined : (questionList ?? []);
}

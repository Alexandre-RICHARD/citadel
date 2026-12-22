import type { GetThemeQuestions } from "@citadel/specs/src/projects/tunnel/endpoint/questions/getThemeQuestions/getThemeQuestionsEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useSuspenseQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { fromQuestionListDtoToQuestionListFm } from "../model/fromQuestionListDtoToQuestionListFm";
import type { QuestionFm } from "../model/questionFm.type";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// Mes questions du thème, même public. Suspend jusqu'au chargement
export function useThemeQuestions(themeId: number): QuestionFm[] {
	return useSuspenseQuery({
		queryKey: tunnelQueryKeys.themeQuestions(themeId),
		queryFn: async ({ signal }) =>
			(
				await fetchHandler<GetThemeQuestions>(
					{
						url: `${ApiPrefixEnum.TUNNEL}/themes/:themeId/questions`,
						method: HttpMethodEnum.GET,
						protected: true,
						pathParams: { themeId },
					},
					{ signal },
				)
			).data,
		select: fromQuestionListDtoToQuestionListFm,
	}).data;
}

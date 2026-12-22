import type { GetThemeQuestions } from "@citadel/specs/src/projects/tunnel/endpoint/questions/getThemeQuestions/getThemeQuestionsEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { queryOptions } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// Mes questions d'un thème : partagé par la page du thème et l'export, qui lit le même cache
export function themeQuestionsQueryOptions(themeId: number) {
	return queryOptions({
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
	});
}

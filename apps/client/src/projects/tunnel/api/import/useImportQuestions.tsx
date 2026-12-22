import type { ImportQuestionsBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/imports/importQuestions/importQuestionsBodyDto.type";
import type { ImportQuestions } from "@citadel/specs/src/projects/tunnel/endpoint/imports/importQuestions/importQuestionsEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

/**
 * Pas optimiste : jusqu'à 2000 questions d'un coup, tout ou rien. La page attend la réponse et montre le résultat ;
 * les thèmes et leurs questions se relisent ensuite
 */
export function useImportQuestions() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationKey: tunnelQueryKeys.mutation("importQuestions"),
		mutationFn: async (body: ImportQuestionsBodyDto) =>
			(
				await fetchHandler<ImportQuestions>({
					url: `${ApiPrefixEnum.TUNNEL}/imports`,
					method: HttpMethodEnum.POST,
					protected: true,
					body,
				})
			).data,
		onSuccess: async (_result, { themes }) => {
			for (const { theme_id: themeId } of themes)
				queryClient.removeQueries({
					queryKey: tunnelQueryKeys.themeQuestions(themeId),
				});
			await queryClient.invalidateQueries({
				queryKey: tunnelQueryKeys.themeList(),
			});
		},
	});
}

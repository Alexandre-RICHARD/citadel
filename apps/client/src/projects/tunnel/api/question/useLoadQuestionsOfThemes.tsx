import { useQueryClient } from "@tanstack/react-query";

import { fromQuestionListDtoToQuestionListFm } from "../model/fromQuestionListDtoToQuestionListFm";
import type { QuestionFm } from "../model/questionFm.type";
import { themeQuestionsQueryOptions } from "./themeQuestionsQueryOptions";

/**
 * Pour l'export : charge à la demande mes questions de plusieurs thèmes, depuis le cache s'il est frais. Renvoie une
 * fonction, appelée au clic, plutôt que de tout charger à l'ouverture de la page
 */
export function useLoadQuestionsOfThemes(): (
	themeIds: readonly number[],
) => Promise<Map<number, QuestionFm[]>> {
	const queryClient = useQueryClient();
	return async (themeIds) => {
		const lists = await Promise.all(
			themeIds.map(async (themeId) =>
				fromQuestionListDtoToQuestionListFm(
					await queryClient.fetchQuery(themeQuestionsQueryOptions(themeId)),
				),
			),
		);
		return new Map(
			themeIds.map((themeId, index) => [themeId, lists[index] ?? []]),
		);
	};
}

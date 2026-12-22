import { useSuspenseQuery } from "@tanstack/react-query";

import { fromQuestionListDtoToQuestionListFm } from "../model/fromQuestionListDtoToQuestionListFm";
import type { QuestionFm } from "../model/questionFm.type";
import { themeQuestionsQueryOptions } from "./themeQuestionsQueryOptions";

// Mes questions du thème, même public. Suspend jusqu'au chargement
export function useThemeQuestions(themeId: number): QuestionFm[] {
	return useSuspenseQuery({
		...themeQuestionsQueryOptions(themeId),
		select: fromQuestionListDtoToQuestionListFm,
	}).data;
}

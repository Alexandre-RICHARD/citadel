import { insertAt } from "@citadel/common/src/universal/array/insertAt";
import { locateById } from "@citadel/common/src/universal/array/locateById";
import type { LocatedItem } from "@citadel/common/src/universal/array/locatedItem.type";
import { removeById } from "@citadel/common/src/universal/array/removeById";
import type { QuestionDto } from "@citadel/specs/src/projects/tunnel/dto/question/questionDto.type";
import type { DeleteQuestion } from "@citadel/specs/src/projects/tunnel/endpoint/questions/deleteQuestion/deleteQuestionEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { forgetGoneResource } from "../cache/forgetGoneResource";
import { getCachedQuestions } from "../cache/getCachedQuestions";
import { shiftThemeQuestionCount } from "../cache/shiftThemeQuestionCount";
import { updateCachedQuestions } from "../cache/updateCachedQuestions";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type Rollback = LocatedItem<QuestionDto> | null;

// Les parties où elle a été tirée gardent leur copie
export function useDeleteQuestion(themeId: number, questionId: number) {
	return useOptimisticMutation<DeleteQuestion, void, Rollback>({
		mutationKey: tunnelQueryKeys.mutation("deleteQuestion", questionId),
		actionLabel: "supprimer la question",
		buildRequest: () => ({
			url: `${ApiPrefixEnum.TUNNEL}/questions/:id`,
			method: HttpMethodEnum.DELETE,
			protected: true,
			pathParams: { id: questionId },
		}),
		getAffectedQueryKeys: () => [
			tunnelQueryKeys.themeQuestions(themeId),
			tunnelQueryKeys.themeList(),
		],
		applyOptimistic: (queryClient) => {
			const located = locateById(
				getCachedQuestions(queryClient, themeId),
				questionId,
			);
			updateCachedQuestions(queryClient, themeId, (questions) =>
				removeById(questions, questionId),
			);
			if (located)
				shiftThemeQuestionCount(queryClient, themeId, located.item, -1);
			return located;
		},
		revertOptimistic: (queryClient, _variables, located) => {
			if (!located) return;
			updateCachedQuestions(queryClient, themeId, (questions) =>
				insertAt(questions, located.index, located.item),
			);
			shiftThemeQuestionCount(queryClient, themeId, located.item, 1);
		},
		removeGoneResource: (queryClient, _variables, error) =>
			forgetGoneResource(queryClient, error, { themeId, questionId }),
		errorReasons: tunnelErrorReasons,
	});
}

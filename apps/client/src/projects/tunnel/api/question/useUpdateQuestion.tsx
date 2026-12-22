import { locateById } from "@citadel/common/src/universal/array/locateById";
import { replaceById } from "@citadel/common/src/universal/array/replaceById";
import type { QuestionDto } from "@citadel/specs/src/projects/tunnel/dto/question/questionDto.type";
import type { UpdateQuestionBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/questions/updateQuestion/updateQuestionBodyDto.type";
import type { UpdateQuestion } from "@citadel/specs/src/projects/tunnel/endpoint/questions/updateQuestion/updateQuestionEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import type { QueryClient } from "@tanstack/react-query";

import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { forgetGoneResource } from "../cache/forgetGoneResource";
import { getCachedQuestions } from "../cache/getCachedQuestions";
import { shiftThemeQuestionCount } from "../cache/shiftThemeQuestionCount";
import { updateCachedQuestions } from "../cache/updateCachedQuestions";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelFieldLabels } from "../tunnelFieldLabels";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// null : question absente du cache, rien à défaire
type Rollback = QuestionDto | null;

// Une question déjà utilisée reste modifiable : chaque partie garde sa propre copie
export function useUpdateQuestion(themeId: number, questionId: number) {
	// Changer de niveau déplace la question d'un compteur du thème à l'autre
	function moveBetweenCounts(
		queryClient: QueryClient,
		from: QuestionDto,
		to: QuestionDto,
	): void {
		if (from.difficulty === to.difficulty) return;
		shiftThemeQuestionCount(queryClient, themeId, from, -1);
		shiftThemeQuestionCount(queryClient, themeId, to, 1);
	}

	return useOptimisticMutation<UpdateQuestion, UpdateQuestionBodyDto, Rollback>(
		{
			mutationKey: tunnelQueryKeys.mutation("updateQuestion", questionId),
			actionLabel: "modifier la question",
			buildRequest: (body) => ({
				url: `${ApiPrefixEnum.TUNNEL}/questions/:id`,
				method: HttpMethodEnum.PUT,
				protected: true,
				pathParams: { id: questionId },
				body,
			}),
			getAffectedQueryKeys: () => [
				tunnelQueryKeys.themeQuestions(themeId),
				tunnelQueryKeys.themeList(),
			],
			applyOptimistic: (queryClient, fields) => {
				const previous =
					locateById(getCachedQuestions(queryClient, themeId), questionId)
						?.item ?? null;
				if (!previous) return null;
				const next = { ...previous, ...fields };
				updateCachedQuestions(queryClient, themeId, (questions) =>
					replaceById(questions, questionId, () => next),
				);
				moveBetweenCounts(queryClient, previous, next);
				return previous;
			},
			revertOptimistic: (queryClient, fields, previous) => {
				if (!previous) return;
				updateCachedQuestions(queryClient, themeId, (questions) =>
					replaceById(questions, questionId, () => previous),
				);
				moveBetweenCounts(queryClient, { ...previous, ...fields }, previous);
			},
			applyServerResponse: (queryClient, updatedQuestion) =>
				updateCachedQuestions(queryClient, themeId, (questions) =>
					replaceById(questions, questionId, () => updatedQuestion),
				),
			removeGoneResource: (queryClient, _body, error) =>
				forgetGoneResource(queryClient, error, { themeId, questionId }),
			errorReasons: tunnelErrorReasons,
			fieldLabels: tunnelFieldLabels,
		},
	);
}

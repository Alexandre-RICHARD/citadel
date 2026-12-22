import { removeById } from "@citadel/common/src/universal/array/removeById";
import { replaceById } from "@citadel/common/src/universal/array/replaceById";
import type { QuestionDto } from "@citadel/specs/src/projects/tunnel/dto/question/questionDto.type";
import type { CreateQuestionBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/questions/createQuestion/createQuestionBodyDto.type";
import type { CreateQuestion } from "@citadel/specs/src/projects/tunnel/endpoint/questions/createQuestion/createQuestionEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { createTemporaryId } from "../../../../common/api/mutation/createTemporaryId";
import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { forgetGoneResource } from "../cache/forgetGoneResource";
import { shiftThemeQuestionCount } from "../cache/shiftThemeQuestionCount";
import { updateCachedQuestions } from "../cache/updateCachedQuestions";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelFieldLabels } from "../tunnelFieldLabels";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type Rollback = { temporaryId: number };

// Une création à la fois par thème : en saisie en série, la suivante se tape bien après la réponse du serveur
export function useCreateQuestion(themeId: number) {
	return useOptimisticMutation<CreateQuestion, CreateQuestionBodyDto, Rollback>(
		{
			mutationKey: tunnelQueryKeys.mutation("createQuestion", themeId),
			actionLabel: "créer la question",
			buildRequest: (body) => ({
				url: `${ApiPrefixEnum.TUNNEL}/themes/:themeId/questions`,
				method: HttpMethodEnum.POST,
				protected: true,
				pathParams: { themeId },
				body,
			}),
			getAffectedQueryKeys: () => [
				tunnelQueryKeys.themeQuestions(themeId),
				tunnelQueryKeys.themeList(),
			],
			applyOptimistic: (queryClient, fields) => {
				const now = new Date().toISOString();
				const temporaryQuestion: QuestionDto = {
					...fields,
					id: createTemporaryId(),
					themeId,
					isUsed: false,
					createdAt: now,
					updatedAt: now,
				};
				updateCachedQuestions(queryClient, themeId, (questions) => [
					...questions,
					temporaryQuestion,
				]);
				shiftThemeQuestionCount(queryClient, themeId, temporaryQuestion, 1);
				return { temporaryId: temporaryQuestion.id };
			},
			revertOptimistic: (queryClient, fields, { temporaryId }) => {
				updateCachedQuestions(queryClient, themeId, (questions) =>
					removeById(questions, temporaryId),
				);
				shiftThemeQuestionCount(
					queryClient,
					themeId,
					{ difficulty: fields.difficulty, isUsed: false },
					-1,
				);
			},
			applyServerResponse: (
				queryClient,
				createdQuestion,
				_body,
				{ temporaryId },
			) =>
				updateCachedQuestions(queryClient, themeId, (questions) =>
					replaceById(questions, temporaryId, () => createdQuestion),
				),
			removeGoneResource: (queryClient, _body, error) =>
				forgetGoneResource(queryClient, error, { themeId }),
			errorReasons: tunnelErrorReasons,
			fieldLabels: tunnelFieldLabels,
		},
	);
}

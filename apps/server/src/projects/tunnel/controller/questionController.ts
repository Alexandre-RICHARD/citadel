import type { CreateQuestion } from "@citadel/specs/src/projects/tunnel/endpoint/questions/createQuestion/createQuestionEndpoint.interface.ts";
import type { DeleteQuestion } from "@citadel/specs/src/projects/tunnel/endpoint/questions/deleteQuestion/deleteQuestionEndpoint.interface.ts";
import type { GetThemeQuestions } from "@citadel/specs/src/projects/tunnel/endpoint/questions/getThemeQuestions/getThemeQuestionsEndpoint.interface.ts";
import type { UpdateQuestion } from "@citadel/specs/src/projects/tunnel/endpoint/questions/updateQuestion/updateQuestionEndpoint.interface.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";

import { protectedRequestHandler } from "../../../common/routing/protectedRequestHandler.ts";
import { fromCreateQuestionDtoToCreateQuestionBean } from "../mapper/dtoBean/question/fromCreateQuestionDtoToCreateQuestionBean.ts";
import { fromQuestionBeanToQuestionDto } from "../mapper/dtoBean/question/fromQuestionBeanToQuestionDto.ts";
import { fromUpdateQuestionDtoToUpdateQuestionBean } from "../mapper/dtoBean/question/fromUpdateQuestionDtoToUpdateQuestionBean.ts";
import { questionService } from "../service/questionService.ts";

export const questionController = {
	getThemeQuestions: protectedRequestHandler<GetThemeQuestions>(
		async (request, response, session) => {
			const questions = await questionService.getThemeQuestions(
				session.userId,
				request.params.themeId,
			);

			if (questions.length === 0)
				return response.status(HttpStatutCodeSuccessEnum.NO_CONTENT).end();

			return response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(questions.map(fromQuestionBeanToQuestionDto));
		},
	),

	create: protectedRequestHandler<CreateQuestion>(
		async (request, response, session) => {
			const question = await questionService.createQuestion(
				session.userId,
				fromCreateQuestionDtoToCreateQuestionBean(request.params, request.body),
			);

			return response
				.status(HttpStatutCodeSuccessEnum.CREATED)
				.json(fromQuestionBeanToQuestionDto(question));
		},
	),

	update: protectedRequestHandler<UpdateQuestion>(
		async (request, response, session) => {
			const question = await questionService.updateQuestion(
				session.userId,
				fromUpdateQuestionDtoToUpdateQuestionBean(request.params, request.body),
			);

			return response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(fromQuestionBeanToQuestionDto(question));
		},
	),

	delete: protectedRequestHandler<DeleteQuestion>(
		async (request, response, session) => {
			await questionService.deleteQuestion(session.userId, request.params.id);

			return response.status(HttpStatutCodeSuccessEnum.NO_CONTENT).end();
		},
	),
};

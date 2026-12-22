import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";

import { NotFoundError } from "../../../error/NotFoundError.ts";
import type { CreateQuestionBean } from "../bean/createQuestionBean.type.ts";
import type { QuestionBean } from "../bean/questionBean.type.ts";
import type { UpdateQuestionBean } from "../bean/updateQuestionBean.type.ts";
import { fromQuestionRowToQuestionBean } from "../mapper/beanEntity/question/fromQuestionRowToQuestionBean.ts";
import { createQuestionsQuery } from "../query/question/createQuestionsQuery.ts";
import { deleteQuestionQuery } from "../query/question/deleteQuestionQuery.ts";
import { getQuestionsQuery } from "../query/question/getQuestionsQuery.ts";
import { updateQuestionQuery } from "../query/question/updateQuestionQuery.ts";
import { getVisibleThemeIdsQuery } from "../query/theme/getVisibleThemeIdsQuery.ts";

function questionNotFound(questionId: number): NotFoundError {
	return new NotFoundError(
		TunnelErrorCodeEnum.QUESTION_NOT_FOUND,
		`No question with id : ${questionId}`,
	);
}

// Un compte ne voit et ne touche que ses propres questions, y compris dans un thème public
class QuestionService {
	async getThemeQuestions(
		userId: number,
		themeId: number,
	): Promise<QuestionBean[]> {
		await this.assertThemeVisible(userId, themeId);

		const rows = await getQuestionsQuery(userId, { themeId });
		return rows.map(fromQuestionRowToQuestionBean);
	}

	async createQuestion(
		userId: number,
		createQuestionBean: CreateQuestionBean,
	): Promise<QuestionBean> {
		await this.assertThemeVisible(userId, createQuestionBean.themeId);

		const [questionId = 0] = await createQuestionsQuery(userId, [
			createQuestionBean,
		]);
		return this.getQuestion(userId, questionId);
	}

	async updateQuestion(
		userId: number,
		updateQuestionBean: UpdateQuestionBean,
	): Promise<QuestionBean> {
		const wasUpdated = await updateQuestionQuery(userId, updateQuestionBean);
		if (!wasUpdated) throw questionNotFound(updateQuestionBean.id);

		return this.getQuestion(userId, updateQuestionBean.id);
	}

	async deleteQuestion(userId: number, questionId: number): Promise<void> {
		const wasDeleted = await deleteQuestionQuery(userId, questionId);
		if (!wasDeleted) throw questionNotFound(questionId);
	}

	private async assertThemeVisible(
		userId: number,
		themeId: number,
	): Promise<void> {
		const visibleThemeIds = await getVisibleThemeIdsQuery(userId, [themeId]);
		if (visibleThemeIds.length === 0)
			throw new NotFoundError(
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${themeId}`,
			);
	}

	private async getQuestion(
		userId: number,
		questionId: number,
	): Promise<QuestionBean> {
		const [row] = await getQuestionsQuery(userId, { questionId });
		if (row === undefined) throw questionNotFound(questionId);
		return fromQuestionRowToQuestionBean(row);
	}
}

export const questionService = new QuestionService();

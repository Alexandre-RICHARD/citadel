import type { Transaction } from "sequelize";

import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { CreateQuestionBean } from "../../bean/createQuestionBean.type.ts";
import { TunnelQuestion } from "../../models/TunnelQuestion.ts";

// Renvoie les id créés, dans l'ordre reçu
export async function createQuestionsQuery(
	userId: number,
	createQuestionBeans: CreateQuestionBean[],
	transaction: Transaction | null = null,
): Promise<number[]> {
	try {
		const questions = await TunnelQuestion.bulkCreate(
			createQuestionBeans.map((question) => ({ userId, ...question })),
			{ transaction },
		);
		return questions.map((question) => question.id);
	} catch (error) {
		throw new DatabaseError("Failed to create questions", { cause: error });
	}
}

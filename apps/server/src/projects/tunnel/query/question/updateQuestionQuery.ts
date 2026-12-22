import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { UpdateQuestionBean } from "../../bean/updateQuestionBean.type.ts";
import { TunnelQuestion } from "../../models/TunnelQuestion.ts";

// false : aucune question du compte n'a cet id. Une question utilisée reste modifiable : chaque partie a sa copie
export async function updateQuestionQuery(
	userId: number,
	updateQuestionBean: UpdateQuestionBean,
): Promise<boolean> {
	try {
		const question = await TunnelQuestion.findOne({
			where: { id: updateQuestionBean.id, userId },
		});
		if (question === null) return false;

		await question.update({
			difficulty: updateQuestionBean.difficulty,
			statement: updateQuestionBean.statement,
			answer: updateQuestionBean.answer,
			explanation: updateQuestionBean.explanation,
			hostNote: updateQuestionBean.hostNote,
		});
		return true;
	} catch (error) {
		throw new DatabaseError("Failed to update question", { cause: error });
	}
}

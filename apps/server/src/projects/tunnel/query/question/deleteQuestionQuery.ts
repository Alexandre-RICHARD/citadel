import { DatabaseError } from "../../../../error/DatabaseError.ts";
import { TunnelQuestion } from "../../models/TunnelQuestion.ts";

// Ses copies dans les parties restent (source_question_id passe à NULL)
export async function deleteQuestionQuery(
	userId: number,
	questionId: number,
): Promise<boolean> {
	try {
		const deletedCount = await TunnelQuestion.destroy({
			where: { id: questionId, userId },
		});
		return deletedCount > 0;
	} catch (error) {
		throw new DatabaseError("Failed to delete question", { cause: error });
	}
}

import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { GameQuestionRow } from "../../dbType/game/gameQuestionRow.type.ts";

type GameQuestionInsert = Omit<GameQuestionRow, "id"> & {
	sourceQuestionId: number;
};

export async function insertGameQuestionsQuery(
	questions: GameQuestionInsert[],
	transaction: Transaction,
): Promise<void> {
	if (questions.length === 0) return;
	try {
		await sequelize.query(
			`
				INSERT INTO tunnel_game_question
					(game_theme_id, source_question_id, position, difficulty, points, timer_seconds,
					statement, answer, explanation, host_note)
				VALUES :rows
			`,
			{
				type: QueryTypes.INSERT,
				replacements: {
					rows: questions.map((question) => [
						question.gameThemeId,
						question.sourceQuestionId,
						question.position,
						question.difficulty,
						question.points,
						question.timerSeconds,
						question.statement,
						question.answer,
						question.explanation,
						question.hostNote,
					]),
				},
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to insert game questions", {
			cause: error,
		});
	}
}

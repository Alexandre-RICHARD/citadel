import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { GameSettingsBean } from "../../bean/game/gameSettingsBean.type.ts";

export async function updateGameSettingsQuery(
	gameId: number,
	settings: GameSettingsBean,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			`
				UPDATE tunnel_game
				SET name = :name,
					timer_enabled = :timerEnabled,
					max_questions_per_theme = :maxQuestionsPerTheme,
					exclude_used_questions = :excludeUsedQuestions,
					is_test = :isTest,
					first_tier_percent = :firstTierPercent
				WHERE id = :gameId
			`,
			{
				type: QueryTypes.UPDATE,
				replacements: { gameId, ...settings },
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to update game settings", { cause: error });
	}
}

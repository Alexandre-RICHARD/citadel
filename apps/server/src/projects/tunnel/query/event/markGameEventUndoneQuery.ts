import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

export async function markGameEventUndoneQuery(
	gameId: number,
	seq: number,
	undoneAt: Date,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			"UPDATE tunnel_game_event SET undone_at = :undoneAt WHERE game_id = :gameId AND seq = :seq",
			{
				type: QueryTypes.UPDATE,
				replacements: { gameId, seq, undoneAt },
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to undo game event", { cause: error });
	}
}

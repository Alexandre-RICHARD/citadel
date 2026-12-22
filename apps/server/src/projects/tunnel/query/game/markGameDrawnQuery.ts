import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

export async function markGameDrawnQuery(
	gameId: number,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			"UPDATE tunnel_game SET drawn_at = CURRENT_TIMESTAMP(3) WHERE id = :gameId",
			{ type: QueryTypes.UPDATE, replacements: { gameId }, transaction },
		);
	} catch (error) {
		throw new DatabaseError("Failed to mark the game as drawn", {
			cause: error,
		});
	}
}

import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

// Toutes les équipes de la partie ; leurs membres partent en cascade
export async function deleteGameTeamsQuery(
	gameId: number,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query("DELETE FROM tunnel_team WHERE game_id = :gameId", {
			type: QueryTypes.DELETE,
			replacements: { gameId },
			transaction,
		});
	} catch (error) {
		throw new DatabaseError("Failed to delete game teams", { cause: error });
	}
}

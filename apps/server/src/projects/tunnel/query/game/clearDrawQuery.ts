import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

// Efface le tirage : ses copies de questions partent, et la partie redevient « à tirer »
export async function clearDrawQuery(
	gameId: number,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			`
				DELETE gq FROM tunnel_game_question gq
				JOIN tunnel_game_theme gt ON gt.id = gq.game_theme_id
				WHERE gt.game_id = :gameId
			`,
			{ type: QueryTypes.DELETE, replacements: { gameId }, transaction },
		);
		await sequelize.query(
			"UPDATE tunnel_game SET drawn_at = NULL WHERE id = :gameId",
			{ type: QueryTypes.UPDATE, replacements: { gameId }, transaction },
		);
	} catch (error) {
		throw new DatabaseError("Failed to clear the draw", { cause: error });
	}
}

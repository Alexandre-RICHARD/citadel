import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

// Au tirage, les copies des thèmes reprennent le nom, l'emoji et la couleur actuels de la banque
export async function refreshGameThemeCopiesQuery(
	gameId: number,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			`
				UPDATE tunnel_game_theme gt
				JOIN tunnel_theme t ON t.id = gt.source_theme_id
				SET gt.name = t.name, gt.icon = t.icon, gt.color = t.color
				WHERE gt.game_id = :gameId
			`,
			{ type: QueryTypes.UPDATE, replacements: { gameId }, transaction },
		);
	} catch (error) {
		throw new DatabaseError("Failed to refresh game theme copies", {
			cause: error,
		});
	}
}

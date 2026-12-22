import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

/**
 * Remplace les thèmes de la partie par des copies de ceux de la banque, dans l'ordre donné (FIELD donne le rang de
 * chaque id dans la liste). Les anciennes copies et leurs questions tirées partent en cascade.
 * sourceThemeIds : déjà vérifiés visibles par le compte
 */
export async function replaceGameThemesQuery(
	gameId: number,
	sourceThemeIds: number[],
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			"DELETE FROM tunnel_game_theme WHERE game_id = :gameId",
			{
				type: QueryTypes.DELETE,
				replacements: { gameId },
				transaction,
			},
		);
		if (sourceThemeIds.length === 0) return;
		await sequelize.query(
			`
				INSERT INTO tunnel_game_theme (game_id, source_theme_id, name, icon, color, position)
				SELECT :gameId, t.id, t.name, t.icon, t.color, FIELD(t.id, :sourceThemeIds)
				FROM tunnel_theme t
				WHERE t.id IN (:sourceThemeIds)
			`,
			{
				type: QueryTypes.INSERT,
				replacements: { gameId, sourceThemeIds },
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to replace game themes", { cause: error });
	}
}

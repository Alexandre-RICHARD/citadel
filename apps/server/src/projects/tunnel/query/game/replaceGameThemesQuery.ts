import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { ThemeCopySourceRow } from "../../dbType/game/themeCopySourceRow.type.ts";

/**
 * Remplace les thèmes de la partie par des copies de ceux de la banque, dans l'ordre donné. Les anciennes copies et
 * leurs questions tirées partent en cascade. sourceThemeIds : déjà vérifiés visibles par le compte.
 *
 * Les thèmes sont lus, puis insérés ligne à ligne connues (INSERT … VALUES), jamais par un INSERT … SELECT : celui-ci
 * garde le verrou AUTO-INC de toute la table jusqu'à la fin de l'instruction, et deux présentateurs qui choisissent
 * leurs thèmes au même moment s'interbloquent alors (erreur 1467 de MariaDB, vue en e2e avec des tests en parallèle)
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
		const sources = await sequelize.query<ThemeCopySourceRow>(
			"SELECT id, name, icon, color FROM tunnel_theme WHERE id IN (:sourceThemeIds)",
			{
				type: QueryTypes.SELECT,
				replacements: { sourceThemeIds },
				transaction,
			},
		);
		const sourceById = new Map(sources.map((source) => [source.id, source]));
		const rows = sourceThemeIds.flatMap((id, index) => {
			const source = sourceById.get(id);
			return source === undefined
				? []
				: [[gameId, id, source.name, source.icon, source.color, index + 1]];
		});
		await sequelize.query(
			"INSERT INTO tunnel_game_theme (game_id, source_theme_id, name, icon, color, position) VALUES :rows",
			{
				type: QueryTypes.INSERT,
				replacements: { rows },
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to replace game themes", { cause: error });
	}
}

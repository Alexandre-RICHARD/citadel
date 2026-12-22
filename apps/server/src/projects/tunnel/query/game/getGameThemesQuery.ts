import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { GameThemeRow } from "../../dbType/game/gameThemeRow.type.ts";

export async function getGameThemesQuery(
	gameId: number,
): Promise<GameThemeRow[]> {
	try {
		return await sequelize.query<GameThemeRow>(
			`
				SELECT id, source_theme_id AS sourceThemeId, name, icon, color, position
				FROM tunnel_game_theme
				WHERE game_id = :gameId
				ORDER BY position
			`,
			{ type: QueryTypes.SELECT, replacements: { gameId } },
		);
	} catch (error) {
		throw new DatabaseError("Failed to fetch game themes", { cause: error });
	}
}

import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { GameTeamRow } from "../../dbType/game/gameTeamRow.type.ts";

export async function getGameTeamsQuery(
	gameId: number,
): Promise<GameTeamRow[]> {
	try {
		return await sequelize.query<GameTeamRow>(
			`
				SELECT id, name, color, play_order AS playOrder
				FROM tunnel_team
				WHERE game_id = :gameId
				ORDER BY play_order
			`,
			{ type: QueryTypes.SELECT, replacements: { gameId } },
		);
	} catch (error) {
		throw new DatabaseError("Failed to fetch game teams", { cause: error });
	}
}

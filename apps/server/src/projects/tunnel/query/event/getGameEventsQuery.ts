import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { GameEventRow } from "../../dbType/game/gameEventRow.type.ts";

export async function getGameEventsQuery(
	gameId: number,
): Promise<GameEventRow[]> {
	try {
		return await sequelize.query<GameEventRow>(
			`
				SELECT seq, type, payload, created_at AS createdAt, undone_at AS undoneAt
				FROM tunnel_game_event
				WHERE game_id = :gameId
				ORDER BY seq
			`,
			{ type: QueryTypes.SELECT, replacements: { gameId } },
		);
	} catch (error) {
		throw new DatabaseError("Failed to fetch game events", { cause: error });
	}
}

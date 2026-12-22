import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

// La partie d'une équipe, si elle appartient au compte ; null sinon
export async function getTeamGameIdQuery(
	userId: number,
	teamId: number,
): Promise<number | null> {
	try {
		const [row] = await sequelize.query<{ gameId: number }>(
			`
				SELECT t.game_id AS gameId
				FROM tunnel_team t
				JOIN tunnel_game g ON g.id = t.game_id
				WHERE t.id = :teamId AND g.user_id = :userId
			`,
			{ type: QueryTypes.SELECT, replacements: { userId, teamId } },
		);
		return row?.gameId ?? null;
	} catch (error) {
		throw new DatabaseError("Failed to fetch team", { cause: error });
	}
}

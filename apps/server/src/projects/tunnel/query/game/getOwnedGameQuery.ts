import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { GameRow } from "../../dbType/game/gameRow.type.ts";
import { gameColumnsSql } from "./gameColumnsSql.ts";

// null : la partie n'existe pas ou appartient à un autre compte
export async function getOwnedGameQuery(
	userId: number,
	gameId: number,
): Promise<GameRow | null> {
	try {
		const [row] = await sequelize.query<GameRow>(
			`SELECT ${gameColumnsSql} FROM tunnel_game g WHERE g.id = :gameId AND g.user_id = :userId`,
			{ type: QueryTypes.SELECT, replacements: { userId, gameId } },
		);
		return row ?? null;
	} catch (error) {
		throw new DatabaseError("Failed to fetch game", { cause: error });
	}
}

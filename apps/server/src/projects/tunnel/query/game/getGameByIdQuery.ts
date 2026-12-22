import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { GameRow } from "../../dbType/game/gameRow.type.ts";
import { gameColumnsSql } from "./gameColumnsSql.ts";

// Sans contrôle du propriétaire : pour diffuser une partie déjà autorisée
export async function getGameByIdQuery(
	gameId: number,
): Promise<GameRow | null> {
	try {
		const [row] = await sequelize.query<GameRow>(
			`SELECT ${gameColumnsSql} FROM tunnel_game g WHERE g.id = :gameId`,
			{ type: QueryTypes.SELECT, replacements: { gameId } },
		);
		return row ?? null;
	} catch (error) {
		throw new DatabaseError("Failed to fetch game", { cause: error });
	}
}

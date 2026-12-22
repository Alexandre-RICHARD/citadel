import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

// Un ordre de passage sûr le temps du réordonnancement : au-delà des 10 équipes possibles, sous le maximum d'un TINYINT
const TEMPORARY_ORDER_OFFSET = 100;

/**
 * Range les équipes dans l'ordre donné (1, 2, 3… : FIELD donne le rang de chaque id dans la liste). L'unicité de
 * play_order interdit d'échanger deux valeurs directement : toutes passent d'abord hors de portée, puis redescendent
 */
export async function setTeamPlayOrdersQuery(
	gameId: number,
	orderedTeamIds: number[],
	transaction: Transaction,
): Promise<void> {
	if (orderedTeamIds.length === 0) return;
	try {
		await sequelize.query(
			"UPDATE tunnel_team SET play_order = FIELD(id, :orderedTeamIds) + :offset WHERE game_id = :gameId",
			{
				type: QueryTypes.UPDATE,
				replacements: {
					gameId,
					orderedTeamIds,
					offset: TEMPORARY_ORDER_OFFSET,
				},
				transaction,
			},
		);
		await sequelize.query(
			"UPDATE tunnel_team SET play_order = play_order - :offset WHERE game_id = :gameId",
			{
				type: QueryTypes.UPDATE,
				replacements: { gameId, offset: TEMPORARY_ORDER_OFFSET },
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to set team play orders", { cause: error });
	}
}

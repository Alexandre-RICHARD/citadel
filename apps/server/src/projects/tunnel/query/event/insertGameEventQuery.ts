import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { GameEventPayloadBean } from "../../bean/game/gameEventPayloadBean.type.ts";

// seq : unique par partie ; deux actions simultanées ne peuvent donc pas prendre le même numéro
export async function insertGameEventQuery(
	gameId: number,
	seq: number,
	event: GameEventPayloadBean,
	createdAt: Date,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			"INSERT INTO tunnel_game_event (game_id, seq, type, payload, created_at) VALUES (:gameId, :seq, :type, :payload, :createdAt)",
			{
				type: QueryTypes.INSERT,
				replacements: {
					gameId,
					seq,
					type: event.type,
					payload: JSON.stringify(event.payload),
					createdAt,
				},
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to insert game event", { cause: error });
	}
}

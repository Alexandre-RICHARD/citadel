import type { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

/**
 * Le statut rangé en base suit l'état recalculé du journal, pour la liste des parties et l'écran joueurs. Les dates
 * de fin et de verrouillage se posent la première fois et s'effacent si l'action est annulée
 */
export async function updateGameStatusQuery(
	gameId: number,
	status: GameStatusEnum,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			`
				UPDATE tunnel_game
				SET status = :status,
					started_at = IF(:status = 'draft', NULL, COALESCE(started_at, CURRENT_TIMESTAMP(3))),
					finished_at = IF(:status IN ('finished', 'locked', 'closed'), COALESCE(finished_at, CURRENT_TIMESTAMP(3)), NULL),
					locked_at = IF(:status IN ('locked', 'closed'), COALESCE(locked_at, CURRENT_TIMESTAMP(3)), NULL)
				WHERE id = :gameId
			`,
			{
				type: QueryTypes.UPDATE,
				replacements: { gameId, status },
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to update game status", { cause: error });
	}
}

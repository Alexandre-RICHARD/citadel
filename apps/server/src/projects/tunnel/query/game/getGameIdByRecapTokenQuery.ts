import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

// null : aucun jeton ne correspond, ou le résultat de la partie n'est pas encore verrouillé
export async function getGameIdByRecapTokenQuery(
	token: string,
): Promise<number | null> {
	try {
		const [row] = await sequelize.query<{ id: number }>(
			"SELECT id FROM tunnel_game WHERE recap_token = :token AND status IN (:statuses)",
			{
				type: QueryTypes.SELECT,
				replacements: {
					token,
					statuses: [GameStatusEnum.LOCKED, GameStatusEnum.CLOSED],
				},
			},
		);
		return row?.id ?? null;
	} catch (error) {
		throw new DatabaseError("Failed to fetch game by recap token", {
			cause: error,
		});
	}
}

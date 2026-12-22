import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

// null : aucun code ne correspond, ou la partie est clôturée (son code ne fonctionne plus)
export async function getGameIdByCodeQuery(
	code: string,
): Promise<number | null> {
	try {
		const [row] = await sequelize.query<{ id: number }>(
			"SELECT id FROM tunnel_game WHERE code = :code AND status <> :closed",
			{
				type: QueryTypes.SELECT,
				replacements: { code, closed: GameStatusEnum.CLOSED },
			},
		);
		return row?.id ?? null;
	} catch (error) {
		throw new DatabaseError("Failed to fetch game by code", { cause: error });
	}
}

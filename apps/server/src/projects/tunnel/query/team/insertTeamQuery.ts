import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { TeamFieldsBean } from "../../bean/game/teamFieldsBean.type.ts";

// Renvoie l'id créé ; les membres se rangent à part (replaceTeamMembersQuery)
export async function insertTeamQuery(
	gameId: number,
	team: TeamFieldsBean,
	playOrder: number,
	transaction: Transaction,
): Promise<number> {
	try {
		const [id] = await sequelize.query(
			"INSERT INTO tunnel_team (game_id, name, color, play_order) VALUES (:gameId, :name, :color, :playOrder)",
			{
				type: QueryTypes.INSERT,
				replacements: { gameId, name: team.name, color: team.color, playOrder },
				transaction,
			},
		);
		return id;
	} catch (error) {
		throw new DatabaseError("Failed to create team", { cause: error });
	}
}

import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { TeamFieldsBean } from "../../bean/game/teamFieldsBean.type.ts";

export async function updateTeamQuery(
	teamId: number,
	team: TeamFieldsBean,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			"UPDATE tunnel_team SET name = :name, color = :color WHERE id = :teamId",
			{
				type: QueryTypes.UPDATE,
				replacements: { teamId, name: team.name, color: team.color },
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to update team", { cause: error });
	}
}

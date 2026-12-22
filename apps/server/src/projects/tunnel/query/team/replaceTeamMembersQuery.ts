import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

// Un prénom n'a pas d'identité propre : la liste reçue remplace la précédente
export async function replaceTeamMembersQuery(
	teamId: number,
	members: string[],
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			"DELETE FROM tunnel_team_member WHERE team_id = :teamId",
			{
				type: QueryTypes.DELETE,
				replacements: { teamId },
				transaction,
			},
		);
		if (members.length === 0) return;
		await sequelize.query(
			"INSERT INTO tunnel_team_member (team_id, name) VALUES :rows",
			{
				type: QueryTypes.INSERT,
				replacements: { rows: members.map((name) => [teamId, name]) },
				transaction,
			},
		);
	} catch (error) {
		throw new DatabaseError("Failed to replace team members", { cause: error });
	}
}

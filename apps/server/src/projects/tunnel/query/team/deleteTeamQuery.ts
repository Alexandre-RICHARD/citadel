import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

export async function deleteTeamQuery(
	teamId: number,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query("DELETE FROM tunnel_team WHERE id = :teamId", {
			type: QueryTypes.DELETE,
			replacements: { teamId },
			transaction,
		});
	} catch (error) {
		throw new DatabaseError("Failed to delete team", { cause: error });
	}
}

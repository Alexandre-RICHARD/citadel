import { QueryTypes, type Transaction } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

// À la clôture : chaque prénom des membres de la partie est réduit à son initiale, suivie d'un point (« C. »)
export async function anonymizeGameMembersQuery(
	gameId: number,
	transaction: Transaction,
): Promise<void> {
	try {
		await sequelize.query(
			`UPDATE tunnel_team_member AS member
				JOIN tunnel_team AS team ON team.id = member.team_id
				SET member.name = CONCAT(UPPER(LEFT(member.name, 1)), '.')
				WHERE team.game_id = :gameId`,
			{ type: QueryTypes.UPDATE, replacements: { gameId }, transaction },
		);
	} catch (error) {
		throw new DatabaseError("Failed to anonymize game members", {
			cause: error,
		});
	}
}

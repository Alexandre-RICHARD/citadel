import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { TeamMemberRow } from "../../dbType/game/teamMemberRow.type.ts";

// Les membres de toutes les équipes de la partie, dans leur ordre de saisie
export async function getGameTeamMembersQuery(
	gameId: number,
): Promise<TeamMemberRow[]> {
	try {
		return await sequelize.query<TeamMemberRow>(
			`
				SELECT m.team_id AS teamId, m.name
				FROM tunnel_team_member m
				JOIN tunnel_team t ON t.id = m.team_id
				WHERE t.game_id = :gameId
				ORDER BY m.id
			`,
			{ type: QueryTypes.SELECT, replacements: { gameId } },
		);
	} catch (error) {
		throw new DatabaseError("Failed to fetch team members", { cause: error });
	}
}

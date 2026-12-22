import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { GameSummaryRow } from "../../dbType/game/gameSummaryRow.type.ts";

// Les parties d'un compte, la plus récente d'abord
export async function getGameSummariesQuery(
	userId: number,
): Promise<GameSummaryRow[]> {
	try {
		return await sequelize.query<GameSummaryRow>(
			`
				SELECT
					g.id,
					g.name,
					g.code,
					g.status,
					g.recap_token AS recapToken,
					g.is_test AS isTest,
					(SELECT COUNT(*) FROM tunnel_game_theme gt WHERE gt.game_id = g.id) AS themeCount,
					(SELECT COUNT(*) FROM tunnel_team t WHERE t.game_id = g.id) AS teamCount,
					g.created_at AS createdAt,
					g.started_at AS startedAt
				FROM tunnel_game g
				WHERE g.user_id = :userId
				ORDER BY g.created_at DESC, g.id DESC
			`,
			{ type: QueryTypes.SELECT, replacements: { userId } },
		);
	} catch (error) {
		throw new DatabaseError("Failed to fetch games", { cause: error });
	}
}

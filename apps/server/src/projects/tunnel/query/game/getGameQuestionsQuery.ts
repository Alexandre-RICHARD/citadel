import { QueryTypes } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { GameQuestionRow } from "../../dbType/game/gameQuestionRow.type.ts";

// Les questions tirées et la réserve (position vide, en fin), par thème puis dans l'ordre de jeu
export async function getGameQuestionsQuery(
	gameId: number,
): Promise<GameQuestionRow[]> {
	try {
		return await sequelize.query<GameQuestionRow>(
			`
				SELECT
					gq.id,
					gq.game_theme_id AS gameThemeId,
					gq.position,
					gq.difficulty,
					gq.points,
					gq.timer_seconds AS timerSeconds,
					gq.statement,
					gq.answer,
					gq.explanation,
					gq.host_note AS hostNote
				FROM tunnel_game_question gq
				JOIN tunnel_game_theme gt ON gt.id = gq.game_theme_id
				WHERE gt.game_id = :gameId
				ORDER BY gq.game_theme_id, gq.position IS NULL, gq.position, gq.id
			`,
			{ type: QueryTypes.SELECT, replacements: { gameId } },
		);
	} catch (error) {
		throw new DatabaseError("Failed to fetch game questions", { cause: error });
	}
}

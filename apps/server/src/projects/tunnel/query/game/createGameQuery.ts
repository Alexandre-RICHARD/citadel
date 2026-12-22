import { QueryTypes, UniqueConstraintError } from "sequelize";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

type CreatedGame = { id: number } | "codeTaken";

// "codeTaken" : le code ou le jeton tiré existe déjà (une chance sur des milliards) ; le service en tire un autre
export async function createGameQuery(
	userId: number,
	name: string,
	code: string,
	recapToken: string,
): Promise<CreatedGame> {
	try {
		const [id] = await sequelize.query(
			"INSERT INTO tunnel_game (user_id, name, code, recap_token) VALUES (:userId, :name, :code, :recapToken)",
			{
				type: QueryTypes.INSERT,
				replacements: { userId, name, code, recapToken },
			},
		);
		return { id };
	} catch (error) {
		if (error instanceof UniqueConstraintError) return "codeTaken";
		throw new DatabaseError("Failed to create game", { cause: error });
	}
}

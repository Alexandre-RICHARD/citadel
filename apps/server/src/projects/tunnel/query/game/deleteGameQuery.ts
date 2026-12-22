import { sequelize } from "../../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../../error/DatabaseError.ts";

type OkPacket = { affectedRows: number };

// Thèmes, questions, équipes et journal partent en cascade. false : aucune partie du compte n'a cet id
export async function deleteGameQuery(
	userId: number,
	gameId: number,
): Promise<boolean> {
	try {
		// Requête brute : MariaDB renvoie son compte rendu, d'où le nombre de lignes supprimées
		const [result] = await sequelize.query(
			"DELETE FROM tunnel_game WHERE id = :gameId AND user_id = :userId",
			{ replacements: { userId, gameId } },
		);
		return (result as unknown as OkPacket).affectedRows > 0;
	} catch (error) {
		throw new DatabaseError("Failed to delete game", { cause: error });
	}
}

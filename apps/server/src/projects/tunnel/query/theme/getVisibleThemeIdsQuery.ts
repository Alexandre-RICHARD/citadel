import { Op } from "sequelize";

import { DatabaseError } from "../../../../error/DatabaseError.ts";
import { TunnelTheme } from "../../models/TunnelTheme.ts";

// Parmi ces thèmes, ceux où le compte peut ranger des questions : les siens et les publics
export async function getVisibleThemeIdsQuery(
	userId: number,
	themeIds: number[],
): Promise<number[]> {
	if (themeIds.length === 0) return [];

	try {
		const themes = await TunnelTheme.findAll({
			attributes: ["id"],
			where: {
				id: themeIds,
				[Op.or]: [{ userId }, { userId: null }],
			},
		});
		return themes.map((theme) => theme.id);
	} catch (error) {
		throw new DatabaseError("Failed to check themes", { cause: error });
	}
}

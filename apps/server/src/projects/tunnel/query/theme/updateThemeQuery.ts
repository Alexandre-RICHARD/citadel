import { UniqueConstraintError } from "sequelize";

import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { UpdateThemeBean } from "../../bean/updateThemeBean.type.ts";
import { TunnelTheme } from "../../models/TunnelTheme.ts";
import { themeNameConflict } from "./themeNameConflict.ts";

// false : aucun thème du compte n'a cet id (un thème public ne se modifie pas depuis l'application)
export async function updateThemeQuery(
	userId: number,
	updateThemeBean: UpdateThemeBean,
): Promise<boolean> {
	try {
		const theme = await TunnelTheme.findOne({
			where: { id: updateThemeBean.id, userId },
		});
		if (theme === null) return false;

		await theme.update({
			name: updateThemeBean.name,
			icon: updateThemeBean.icon,
			color: updateThemeBean.color,
		});
		return true;
	} catch (error) {
		if (error instanceof UniqueConstraintError)
			throw themeNameConflict(updateThemeBean.name);
		throw new DatabaseError("Failed to update theme", { cause: error });
	}
}

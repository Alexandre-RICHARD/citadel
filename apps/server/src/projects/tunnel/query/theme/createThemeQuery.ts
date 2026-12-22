import { UniqueConstraintError } from "sequelize";

import { DatabaseError } from "../../../../error/DatabaseError.ts";
import type { ThemeFieldsBean } from "../../bean/themeFieldsBean.type.ts";
import { TunnelTheme } from "../../models/TunnelTheme.ts";
import { themeNameConflict } from "./themeNameConflict.ts";

// Renvoie l'id créé ; un nom déjà pris par le compte : 409
export async function createThemeQuery(
	userId: number,
	themeFieldsBean: ThemeFieldsBean,
): Promise<number> {
	try {
		const theme = await TunnelTheme.create({ userId, ...themeFieldsBean });
		return theme.id;
	} catch (error) {
		if (error instanceof UniqueConstraintError)
			throw themeNameConflict(themeFieldsBean.name);
		throw new DatabaseError("Failed to create theme", { cause: error });
	}
}

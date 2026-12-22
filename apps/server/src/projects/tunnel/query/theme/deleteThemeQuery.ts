import { DatabaseError } from "../../../../error/DatabaseError.ts";
import { TunnelTheme } from "../../models/TunnelTheme.ts";

// Ses questions partent avec lui (cascade de V031) ; ses copies dans les parties restent
export async function deleteThemeQuery(
	userId: number,
	themeId: number,
): Promise<boolean> {
	try {
		const deletedCount = await TunnelTheme.destroy({
			where: { id: themeId, userId },
		});
		return deletedCount > 0;
	} catch (error) {
		throw new DatabaseError("Failed to delete theme", { cause: error });
	}
}

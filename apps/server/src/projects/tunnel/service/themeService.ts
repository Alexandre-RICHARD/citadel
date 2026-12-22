import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";

import { NotFoundError } from "../../../error/NotFoundError.ts";
import type { ThemeBean } from "../bean/themeBean.type.ts";
import type { ThemeFieldsBean } from "../bean/themeFieldsBean.type.ts";
import type { UpdateThemeBean } from "../bean/updateThemeBean.type.ts";
import { fromThemeStatsRowToThemeBean } from "../mapper/beanEntity/theme/fromThemeStatsRowToThemeBean.ts";
import { createThemeQuery } from "../query/theme/createThemeQuery.ts";
import { deleteThemeQuery } from "../query/theme/deleteThemeQuery.ts";
import { getVisibleThemesQuery } from "../query/theme/getVisibleThemesQuery.ts";
import { updateThemeQuery } from "../query/theme/updateThemeQuery.ts";

function themeNotFound(themeId: number): NotFoundError {
	return new NotFoundError(
		TunnelErrorCodeEnum.THEME_NOT_FOUND,
		`No theme with id : ${themeId}`,
	);
}

// Un compte voit ses thèmes et les thèmes publics, mais ne modifie que les siens : un thème public ou celui d'un autre
// compte répond comme un thème qui n'existe pas (404)
class ThemeService {
	async getAllThemes(userId: number): Promise<ThemeBean[]> {
		const rows = await getVisibleThemesQuery(userId);
		return rows.map(fromThemeStatsRowToThemeBean);
	}

	async createTheme(
		userId: number,
		themeFieldsBean: ThemeFieldsBean,
	): Promise<ThemeBean> {
		const themeId = await createThemeQuery(userId, themeFieldsBean);
		return this.getVisibleTheme(userId, themeId);
	}

	async updateTheme(
		userId: number,
		updateThemeBean: UpdateThemeBean,
	): Promise<ThemeBean> {
		const wasUpdated = await updateThemeQuery(userId, updateThemeBean);
		if (!wasUpdated) throw themeNotFound(updateThemeBean.id);

		return this.getVisibleTheme(userId, updateThemeBean.id);
	}

	async deleteTheme(userId: number, themeId: number): Promise<void> {
		const wasDeleted = await deleteThemeQuery(userId, themeId);
		if (!wasDeleted) throw themeNotFound(themeId);
	}

	private async getVisibleTheme(
		userId: number,
		themeId: number,
	): Promise<ThemeBean> {
		const [row] = await getVisibleThemesQuery(userId, themeId);
		if (row === undefined) throw themeNotFound(themeId);
		return fromThemeStatsRowToThemeBean(row);
	}
}

export const themeService = new ThemeService();

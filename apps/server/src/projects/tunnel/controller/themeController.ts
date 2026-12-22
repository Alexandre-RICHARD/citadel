import type { CreateTheme } from "@citadel/specs/src/projects/tunnel/endpoint/themes/createTheme/createThemeEndpoint.interface.ts";
import type { DeleteTheme } from "@citadel/specs/src/projects/tunnel/endpoint/themes/deleteTheme/deleteThemeEndpoint.interface.ts";
import type { GetAllThemes } from "@citadel/specs/src/projects/tunnel/endpoint/themes/getAllThemes/getAllThemesEndpoint.interface.ts";
import type { UpdateTheme } from "@citadel/specs/src/projects/tunnel/endpoint/themes/updateTheme/updateThemeEndpoint.interface.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";

import { protectedRequestHandler } from "../../../common/routing/protectedRequestHandler.ts";
import { fromCreateThemeDtoToThemeFieldsBean } from "../mapper/dtoBean/theme/fromCreateThemeDtoToThemeFieldsBean.ts";
import { fromThemeBeanToThemeDto } from "../mapper/dtoBean/theme/fromThemeBeanToThemeDto.ts";
import { fromUpdateThemeDtoToUpdateThemeBean } from "../mapper/dtoBean/theme/fromUpdateThemeDtoToUpdateThemeBean.ts";
import { themeService } from "../service/themeService.ts";

export const themeController = {
	getAll: protectedRequestHandler<GetAllThemes>(
		async (_request, response, session) => {
			const themes = await themeService.getAllThemes(session.userId);

			if (themes.length === 0)
				return response.status(HttpStatutCodeSuccessEnum.NO_CONTENT).end();

			return response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(themes.map(fromThemeBeanToThemeDto));
		},
	),

	create: protectedRequestHandler<CreateTheme>(
		async (request, response, session) => {
			const theme = await themeService.createTheme(
				session.userId,
				fromCreateThemeDtoToThemeFieldsBean(request.body),
			);

			return response
				.status(HttpStatutCodeSuccessEnum.CREATED)
				.json(fromThemeBeanToThemeDto(theme));
		},
	),

	update: protectedRequestHandler<UpdateTheme>(
		async (request, response, session) => {
			const theme = await themeService.updateTheme(
				session.userId,
				fromUpdateThemeDtoToUpdateThemeBean(request.params, request.body),
			);

			return response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(fromThemeBeanToThemeDto(theme));
		},
	),

	delete: protectedRequestHandler<DeleteTheme>(
		async (request, response, session) => {
			await themeService.deleteTheme(session.userId, request.params.id);

			return response.status(HttpStatutCodeSuccessEnum.NO_CONTENT).end();
		},
	),
};

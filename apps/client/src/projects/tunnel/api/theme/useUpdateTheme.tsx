import { locateById } from "@citadel/common/src/universal/array/locateById";
import type { ThemeDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeDto.type";
import type { UpdateThemeBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/themes/updateTheme/updateThemeBodyDto.type";
import type { UpdateTheme } from "@citadel/specs/src/projects/tunnel/endpoint/themes/updateTheme/updateThemeEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { forgetGoneResource } from "../cache/forgetGoneResource";
import { getCachedThemes } from "../cache/getCachedThemes";
import { updateCachedTheme } from "../cache/updateCachedTheme";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelFieldLabels } from "../tunnelFieldLabels";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// null : thème absent de la liste, rien à défaire
type Rollback = Pick<ThemeDto, "name" | "icon" | "color"> | null;

export function useUpdateTheme(themeId: number) {
	return useOptimisticMutation<UpdateTheme, UpdateThemeBodyDto, Rollback>({
		mutationKey: tunnelQueryKeys.mutation("updateTheme", themeId),
		actionLabel: "modifier le thème",
		buildRequest: (body) => ({
			url: `${ApiPrefixEnum.TUNNEL}/themes/:id`,
			method: HttpMethodEnum.PUT,
			protected: true,
			pathParams: { id: themeId },
			body,
		}),
		getAffectedQueryKeys: () => [tunnelQueryKeys.themeList()],
		applyOptimistic: (queryClient, fields) => {
			const located = locateById(getCachedThemes(queryClient), themeId);
			updateCachedTheme(queryClient, themeId, (theme) => ({
				...theme,
				...fields,
			}));
			return (
				located && {
					name: located.item.name,
					icon: located.item.icon,
					color: located.item.color,
				}
			);
		},
		revertOptimistic: (queryClient, _body, previous) => {
			if (previous)
				updateCachedTheme(queryClient, themeId, (theme) => ({
					...theme,
					...previous,
				}));
		},
		applyServerResponse: (queryClient, updatedTheme) =>
			updateCachedTheme(queryClient, themeId, () => updatedTheme),
		removeGoneResource: (queryClient, _body, error) =>
			forgetGoneResource(queryClient, error, { themeId }),
		errorReasons: tunnelErrorReasons,
		fieldLabels: tunnelFieldLabels,
	});
}

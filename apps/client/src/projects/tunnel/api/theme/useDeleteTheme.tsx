import { insertAt } from "@citadel/common/src/universal/array/insertAt";
import { locateById } from "@citadel/common/src/universal/array/locateById";
import type { LocatedItem } from "@citadel/common/src/universal/array/locatedItem.type";
import { removeById } from "@citadel/common/src/universal/array/removeById";
import type { ThemeDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeDto.type";
import type { DeleteTheme } from "@citadel/specs/src/projects/tunnel/endpoint/themes/deleteTheme/deleteThemeEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { forgetGoneResource } from "../cache/forgetGoneResource";
import { forgetTheme } from "../cache/forgetTheme";
import { getCachedThemes } from "../cache/getCachedThemes";
import { updateCachedThemes } from "../cache/updateCachedThemes";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type Rollback = LocatedItem<ThemeDto> | null;

// Emporte les questions du thème : à confirmer avant
export function useDeleteTheme(themeId: number) {
	return useOptimisticMutation<DeleteTheme, void, Rollback>({
		mutationKey: tunnelQueryKeys.mutation("deleteTheme", themeId),
		actionLabel: "supprimer le thème",
		buildRequest: () => ({
			url: `${ApiPrefixEnum.TUNNEL}/themes/:id`,
			method: HttpMethodEnum.DELETE,
			protected: true,
			pathParams: { id: themeId },
		}),
		getAffectedQueryKeys: () => [tunnelQueryKeys.themeList()],
		applyOptimistic: (queryClient) => {
			const located = locateById(getCachedThemes(queryClient), themeId);
			updateCachedThemes(queryClient, (themes) => removeById(themes, themeId));
			return located;
		},
		revertOptimistic: (queryClient, _variables, located) => {
			if (located)
				updateCachedThemes(queryClient, (themes) =>
					insertAt(themes, located.index, located.item),
				);
		},
		// Ses questions n'ont plus lieu d'être
		applyServerResponse: (queryClient) => forgetTheme(queryClient, themeId),
		removeGoneResource: (queryClient, _variables, error) =>
			forgetGoneResource(queryClient, error, { themeId }),
		errorReasons: tunnelErrorReasons,
	});
}

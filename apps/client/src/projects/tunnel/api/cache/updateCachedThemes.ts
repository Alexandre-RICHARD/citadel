import type { ThemeDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeDto.type";
import type { GetAllThemes } from "@citadel/specs/src/projects/tunnel/endpoint/themes/getAllThemes/getAllThemesEndpoint.interface";
import type { QueryClient } from "@tanstack/react-query";

import { updateCachedQueryData } from "../../../../common/api/cache/updateCachedQueryData";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// Sans effet si la liste n'est pas chargée. null (réponse 204) se lit comme une liste vide
export function updateCachedThemes(
	queryClient: QueryClient,
	update: (themes: ThemeDto[]) => ThemeDto[],
): void {
	updateCachedQueryData<GetAllThemes["response"]["data"]>(
		queryClient,
		tunnelQueryKeys.themeList(),
		(themeList) => update(themeList ?? []),
	);
}

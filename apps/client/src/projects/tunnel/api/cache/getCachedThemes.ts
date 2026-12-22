import type { ThemeDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeDto.type";
import type { GetAllThemes } from "@citadel/specs/src/projects/tunnel/endpoint/themes/getAllThemes/getAllThemesEndpoint.interface";
import type { QueryClient } from "@tanstack/react-query";

import { tunnelQueryKeys } from "../tunnelQueryKeys";

// undefined : liste pas encore chargée. null (réponse 204) se lit comme une liste vide
export function getCachedThemes(
	queryClient: QueryClient,
): ThemeDto[] | undefined {
	const themeList = queryClient.getQueryData<GetAllThemes["response"]["data"]>(
		tunnelQueryKeys.themeList(),
	);
	return themeList === undefined ? undefined : (themeList ?? []);
}

import type { GetAllThemes } from "@citadel/specs/src/projects/tunnel/endpoint/themes/getAllThemes/getAllThemesEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { queryOptions } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// Partagé par les pages qui ont besoin des thèmes (liste, page d'un thème, aperçu de l'import) : une seule requête
export const themeListQueryOptions = queryOptions({
	queryKey: tunnelQueryKeys.themeList(),
	queryFn: async ({ signal }) =>
		(
			await fetchHandler<GetAllThemes>(
				{
					url: `${ApiPrefixEnum.TUNNEL}/themes`,
					method: HttpMethodEnum.GET,
					protected: true,
				},
				{ signal },
			)
		).data,
});

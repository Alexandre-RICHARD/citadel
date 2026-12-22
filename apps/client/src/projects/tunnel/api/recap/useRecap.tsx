import type { GetRecap } from "@citadel/specs/src/projects/tunnel/endpoint/recap/getRecap/getRecapEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useSuspenseQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import type { RecapFm } from "../model/recapFm.type";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// Le résumé d'une partie verrouillée, sans compte : il ne change plus, une seule lecture suffit
export function useRecap(token: string): RecapFm {
	return useSuspenseQuery({
		queryKey: tunnelQueryKeys.recap(token),
		queryFn: async ({ signal }) =>
			(
				await fetchHandler<GetRecap>(
					{
						url: `${ApiPrefixEnum.TUNNEL}/recap/:token`,
						method: HttpMethodEnum.GET,
						protected: false,
						pathParams: { token },
					},
					{ signal },
				)
			).data,
		staleTime: Number.POSITIVE_INFINITY,
	}).data;
}

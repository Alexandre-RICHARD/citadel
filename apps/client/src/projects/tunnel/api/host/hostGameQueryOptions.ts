import type { GetHostGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/getHostGame/getHostGameEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { queryOptions } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// Le flux SSE tient la donnée à jour : elle ne se relit jamais d'elle-même
export function hostGameQueryOptions(gameId: number) {
	return queryOptions({
		queryKey: tunnelQueryKeys.hostGame(gameId),
		queryFn: async ({ signal }) =>
			(
				await fetchHandler<GetHostGame>(
					{
						url: `${ApiPrefixEnum.TUNNEL}/games/:id`,
						method: HttpMethodEnum.GET,
						protected: true,
						pathParams: { id: gameId },
					},
					{ signal },
				)
			).data,
		staleTime: Number.POSITIVE_INFINITY,
	});
}

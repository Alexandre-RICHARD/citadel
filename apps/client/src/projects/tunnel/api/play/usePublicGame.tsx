import type { GetPublicGame } from "@citadel/specs/src/projects/tunnel/endpoint/play/getPublicGame/getPublicGameEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { useGameEventStream } from "../live/useGameEventStream";
import { fromPublicGameDtoToPublicGameFm } from "../model/fromPublicGameDtoToPublicGameFm";
import type { PublicGameFm } from "../model/publicGameFm.type";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

/**
 * La partie vue par un écran joueurs, par son code seul, tenue à jour par le flux SSE. Une partie clôturée ou
 * supprimée est relue, d'où une erreur « n'existe plus »
 */
export function usePublicGame(code: string): PublicGameFm {
	const queryClient = useQueryClient();
	useGameEventStream(
		`${ApiPrefixEnum.TUNNEL}/play/${code}/stream`,
		tunnelQueryKeys.publicGame(code),
		() => {
			void queryClient.invalidateQueries({
				queryKey: tunnelQueryKeys.publicGame(code),
			});
		},
	);
	return useSuspenseQuery({
		queryKey: tunnelQueryKeys.publicGame(code),
		queryFn: async ({ signal }) =>
			(
				await fetchHandler<GetPublicGame>(
					{
						url: `${ApiPrefixEnum.TUNNEL}/play/:code`,
						method: HttpMethodEnum.GET,
						protected: false,
						pathParams: { code },
					},
					{ signal },
				)
			).data,
		staleTime: Number.POSITIVE_INFINITY,
		select: (game) => fromPublicGameDtoToPublicGameFm(game),
	}).data;
}

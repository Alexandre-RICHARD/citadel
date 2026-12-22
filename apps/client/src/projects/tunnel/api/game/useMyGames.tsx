import type { GetMyGames } from "@citadel/specs/src/projects/tunnel/endpoint/games/getMyGames/getMyGamesEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useSuspenseQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { fromGameSummaryListDtoToGameSummaryListFm } from "../model/fromGameSummaryListDtoToGameSummaryListFm";
import type { GameSummaryFm } from "../model/gameSummaryFm.type";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// Les parties du compte, la plus récente d'abord
export function useMyGames(): GameSummaryFm[] {
	return useSuspenseQuery({
		queryKey: tunnelQueryKeys.gameList(),
		queryFn: async ({ signal }) =>
			(
				await fetchHandler<GetMyGames>(
					{
						url: `${ApiPrefixEnum.TUNNEL}/games`,
						method: HttpMethodEnum.GET,
						protected: true,
					},
					{ signal },
				)
			).data,
		// Relue à chaque ouverture : une partie change de statut (lancée, verrouillée, clôturée) sur sa propre page, et la
		// liste doit montrer ce statut et le lien du récapitulatif sans attendre
		staleTime: 0,
		select: fromGameSummaryListDtoToGameSummaryListFm,
	}).data;
}

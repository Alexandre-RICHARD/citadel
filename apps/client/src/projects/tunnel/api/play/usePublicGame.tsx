import type { GetPublicGame } from "@citadel/specs/src/projects/tunnel/endpoint/play/getPublicGame/getPublicGameEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { deviceHeaders } from "../../helper/device/deviceHeaders";
import { getDeviceId } from "../../helper/device/getDeviceId";
import { useGameEventStream } from "../live/useGameEventStream";
import { fromPublicGameDtoToPublicGameFm } from "../model/fromPublicGameDtoToPublicGameFm";
import type { PublicGameFm } from "../model/publicGameFm.type";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

/**
 * La partie vue par un écran joueurs, par son code seul, tenue à jour par le flux SSE. Une partie clôturée ou
 * supprimée est relue, d'où une erreur « n'existe plus » ; un flux refusé aussi (salle pleine), d'où le message
 * adapté. L'appareil se présente par son identifiant : en-tête pour l'API, paramètre pour le flux
 */
export function usePublicGame(code: string): PublicGameFm {
	const queryClient = useQueryClient();
	function reread() {
		void queryClient.invalidateQueries({
			queryKey: tunnelQueryKeys.publicGame(code),
		});
	}
	// Partie supprimée ou clôturée : l'état gardé en cache est oublié, pour que la relecture refusée s'affiche au lieu
	// de laisser la dernière scène à l'écran
	function forget() {
		void queryClient.resetQueries({
			queryKey: tunnelQueryKeys.publicGame(code),
		});
	}
	useGameEventStream(
		`${ApiPrefixEnum.TUNNEL}/play/${code}/stream?device=${encodeURIComponent(getDeviceId())}`,
		tunnelQueryKeys.publicGame(code),
		forget,
		{ signalQueryKey: tunnelQueryKeys.gameSignal(code), onRefused: reread },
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
					{ signal, headers: deviceHeaders() },
				)
			).data,
		staleTime: Number.POSITIVE_INFINITY,
		select: (game) => fromPublicGameDtoToPublicGameFm(game),
	}).data;
}

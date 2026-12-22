import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";

import { useGameEventStream } from "../live/useGameEventStream";
import { fromHostGameDtoToHostGameFm } from "../model/fromHostGameDtoToHostGameFm";
import type { HostGameFm } from "../model/hostGameFm.type";
import { tunnelQueryKeys } from "../tunnelQueryKeys";
import { hostGameQueryOptions } from "./hostGameQueryOptions";

/**
 * Toute la partie, pour son présentateur, tenue à jour en direct par son flux SSE. Une seule fois par page : chaque
 * appel ouvre son propre flux. Une partie supprimée entre-temps est relue, d'où une erreur « n'existe plus »
 */
export function useHostGame(gameId: number): HostGameFm {
	const queryClient = useQueryClient();
	useGameEventStream(
		`${ApiPrefixEnum.TUNNEL}/games/${gameId}/stream`,
		tunnelQueryKeys.hostGame(gameId),
		() => {
			void queryClient.invalidateQueries({
				queryKey: tunnelQueryKeys.hostGame(gameId),
			});
		},
	);
	return useSuspenseQuery({
		...hostGameQueryOptions(gameId),
		select: (game) => fromHostGameDtoToHostGameFm(game),
	}).data;
}

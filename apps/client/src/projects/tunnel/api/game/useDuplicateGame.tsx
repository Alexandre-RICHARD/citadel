import type { DuplicateGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/duplicateGame/duplicateGameEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { notifyTunnelFailure } from "../notifyTunnelFailure";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

/**
 * Pas optimiste, comme la création : la copie s'ouvre aussitôt, avec son vrai id et son nouveau code.
 * onCreated : reçoit l'id de la copie
 */
export function useDuplicateGame(
	gameId: number,
	onCreated: (gameId: number) => void,
) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationKey: tunnelQueryKeys.mutation("duplicateGame", gameId),
		mutationFn: async () =>
			(
				await fetchHandler<DuplicateGame>({
					url: `${ApiPrefixEnum.TUNNEL}/games/:id/duplicate`,
					method: HttpMethodEnum.POST,
					protected: true,
					pathParams: { id: gameId },
				})
			).data,
		onSuccess: async (game) => {
			onCreated(game.id);
			await queryClient.invalidateQueries({
				queryKey: tunnelQueryKeys.gameList(),
			});
		},
		onError: (error) => notifyTunnelFailure("dupliquer la partie", error),
	});
}

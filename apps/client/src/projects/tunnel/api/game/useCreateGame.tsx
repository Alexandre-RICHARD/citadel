import type { CreateGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/createGame/createGameEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { notifyTunnelFailure } from "../notifyTunnelFailure";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

/**
 * Pas optimiste : la page de la partie s'ouvre aussitôt créée, et il lui faut son vrai id et son code.
 * onCreated : reçoit l'id de la partie
 */
export function useCreateGame(onCreated: (gameId: number) => void) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationKey: tunnelQueryKeys.mutation("createGame"),
		mutationFn: async (name: string) =>
			(
				await fetchHandler<CreateGame>({
					url: `${ApiPrefixEnum.TUNNEL}/games`,
					method: HttpMethodEnum.POST,
					protected: true,
					body: { name },
				})
			).data,
		onSuccess: async (game) => {
			onCreated(game.id);
			await queryClient.invalidateQueries({
				queryKey: tunnelQueryKeys.gameList(),
			});
		},
		onError: (error) => notifyTunnelFailure("créer la partie", error),
	});
}

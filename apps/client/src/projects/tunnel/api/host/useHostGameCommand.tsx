import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyTunnelFailure } from "../notifyTunnelFailure";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type CommandOptions<Variables> = {
	gameId: number;
	action: string;
	actionLabel: string;
	send: (variables: Variables) => Promise<HostGameDto>;
};

/**
 * Une commande non optimiste sur une partie : tirage (le hasard est côté serveur), lancement (le serveur vérifie
 * que tout est prêt), action de jeu (refusée si le journal a bougé). La réponse remplace la partie en cache ;
 * un refus est annoncé, et la partie relue
 */
export function useHostGameCommand<Variables>({
	gameId,
	action,
	actionLabel,
	send,
}: CommandOptions<Variables>) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationKey: tunnelQueryKeys.mutation(action, gameId),
		mutationFn: send,
		onSuccess: (game) =>
			queryClient.setQueryData(tunnelQueryKeys.hostGame(gameId), game),
		onError: async (error) => {
			notifyTunnelFailure(actionLabel, error);
			await queryClient.invalidateQueries({
				queryKey: tunnelQueryKeys.hostGame(gameId),
			});
		},
	});
}

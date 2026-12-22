import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";
import type { DeleteTeam } from "@citadel/specs/src/projects/tunnel/endpoint/teams/deleteTeam/deleteTeamEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { getCachedHostGame } from "../cache/getCachedHostGame";
import { updateCachedHostGame } from "../cache/updateCachedHostGame";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type Rollback = HostGameDto["teams"] | null;

// Les équipes suivantes remontent d'un rang
export function useDeleteTeam(gameId: number, teamId: number) {
	return useOptimisticMutation<DeleteTeam, undefined, Rollback>({
		mutationKey: tunnelQueryKeys.mutation("deleteTeam", teamId),
		actionLabel: "supprimer l'équipe",
		buildRequest: () => ({
			url: `${ApiPrefixEnum.TUNNEL}/teams/:id`,
			method: HttpMethodEnum.DELETE,
			protected: true,
			pathParams: { id: teamId },
		}),
		getAffectedQueryKeys: () => [tunnelQueryKeys.hostGame(gameId)],
		getResyncQueryKeys: () => [],
		applyOptimistic: (queryClient) => {
			const previous = getCachedHostGame(queryClient, gameId)?.teams ?? null;
			updateCachedHostGame(queryClient, gameId, (game) => ({
				...game,
				teams: game.teams
					.filter(({ id }) => id !== teamId)
					.map((team, index) => ({ ...team, playOrder: index + 1 })),
			}));
			return previous;
		},
		revertOptimistic: (queryClient, _variables, previous) => {
			if (previous)
				updateCachedHostGame(queryClient, gameId, (game) => ({
					...game,
					teams: previous,
				}));
		},
		applyServerResponse: (queryClient, game) =>
			queryClient.setQueryData(tunnelQueryKeys.hostGame(gameId), game),
		errorReasons: tunnelErrorReasons,
	});
}

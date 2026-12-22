import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";
import type { SetTeamOrder } from "@citadel/specs/src/projects/tunnel/endpoint/games/setTeamOrder/setTeamOrderEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { getCachedHostGame } from "../cache/getCachedHostGame";
import { updateCachedHostGame } from "../cache/updateCachedHostGame";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type Rollback = HostGameDto["teams"] | null;

// teamIds : toutes les équipes, dans leur nouvel ordre de passage
export function useSetTeamOrder(gameId: number) {
	return useOptimisticMutation<SetTeamOrder, number[], Rollback>({
		mutationKey: tunnelQueryKeys.mutation("setTeamOrder", gameId),
		actionLabel: "changer l'ordre de passage",
		buildRequest: (teamIds) => ({
			url: `${ApiPrefixEnum.TUNNEL}/games/:id/team-order`,
			method: HttpMethodEnum.PUT,
			protected: true,
			pathParams: { id: gameId },
			body: { teamIds },
		}),
		getAffectedQueryKeys: () => [tunnelQueryKeys.hostGame(gameId)],
		getResyncQueryKeys: () => [],
		applyOptimistic: (queryClient, teamIds) => {
			const previous = getCachedHostGame(queryClient, gameId)?.teams ?? null;
			updateCachedHostGame(queryClient, gameId, (game) => ({
				...game,
				teams: teamIds.flatMap((teamId, index) => {
					const team = game.teams.find(({ id }) => id === teamId);
					return team ? [{ ...team, playOrder: index + 1 }] : [];
				}),
			}));
			return previous;
		},
		revertOptimistic: (queryClient, _teamIds, previous) => {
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

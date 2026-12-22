import type { GameSummaryListDto } from "@citadel/specs/src/projects/tunnel/dto/game/gameSummaryListDto.type";
import type { DeleteGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/deleteGame/deleteGameEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { updateCachedQueryData } from "../../../../common/api/cache/updateCachedQueryData";
import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type Rollback = GameSummaryListDto | null;

export function useDeleteGame(gameId: number) {
	return useOptimisticMutation<DeleteGame, undefined, Rollback>({
		mutationKey: tunnelQueryKeys.mutation("deleteGame", gameId),
		actionLabel: "supprimer la partie",
		buildRequest: () => ({
			url: `${ApiPrefixEnum.TUNNEL}/games/:id`,
			method: HttpMethodEnum.DELETE,
			protected: true,
			pathParams: { id: gameId },
		}),
		getAffectedQueryKeys: () => [tunnelQueryKeys.gameList()],
		applyOptimistic: (queryClient) => {
			const previous =
				queryClient.getQueryData<GameSummaryListDto | null>(
					tunnelQueryKeys.gameList(),
				) ?? null;
			updateCachedQueryData<GameSummaryListDto | null>(
				queryClient,
				tunnelQueryKeys.gameList(),
				(games) => games?.filter(({ id }) => id !== gameId) ?? null,
			);
			queryClient.removeQueries({ queryKey: tunnelQueryKeys.hostGame(gameId) });
			return previous;
		},
		revertOptimistic: (queryClient, _variables, previous) => {
			queryClient.setQueryData(tunnelQueryKeys.gameList(), previous);
		},
		errorReasons: tunnelErrorReasons,
	});
}

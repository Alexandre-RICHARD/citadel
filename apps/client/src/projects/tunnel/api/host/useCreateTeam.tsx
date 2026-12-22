import type { CreateTeamBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/games/createTeam/createTeamBodyDto.type";
import type { CreateTeam } from "@citadel/specs/src/projects/tunnel/endpoint/games/createTeam/createTeamEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { createTemporaryId } from "../../../../common/api/mutation/createTemporaryId";
import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { updateCachedHostGame } from "../cache/updateCachedHostGame";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelFieldLabels } from "../tunnelFieldLabels";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// L'id temporaire de l'équipe ajoutée, à retirer si la création échoue
type Rollback = number;

export function useCreateTeam(gameId: number) {
	return useOptimisticMutation<CreateTeam, CreateTeamBodyDto, Rollback>({
		mutationKey: tunnelQueryKeys.mutation("createTeam", gameId),
		actionLabel: "créer l'équipe",
		buildRequest: (body) => ({
			url: `${ApiPrefixEnum.TUNNEL}/games/:id/teams`,
			method: HttpMethodEnum.POST,
			protected: true,
			pathParams: { id: gameId },
			body,
		}),
		getAffectedQueryKeys: () => [tunnelQueryKeys.hostGame(gameId)],
		getResyncQueryKeys: () => [],
		applyOptimistic: (queryClient, team) => {
			const temporaryId = createTemporaryId();
			updateCachedHostGame(queryClient, gameId, (game) => ({
				...game,
				teams: [
					...game.teams,
					{
						...team,
						id: temporaryId,
						playOrder: game.teams.length + 1,
						isPaused: false,
						score: 0,
						adjustments: [],
					},
				],
			}));
			return temporaryId;
		},
		revertOptimistic: (queryClient, _team, temporaryId) =>
			updateCachedHostGame(queryClient, gameId, (game) => ({
				...game,
				teams: game.teams.filter(({ id }) => id !== temporaryId),
			})),
		applyServerResponse: (queryClient, game) =>
			queryClient.setQueryData(tunnelQueryKeys.hostGame(gameId), game),
		errorReasons: tunnelErrorReasons,
		fieldLabels: tunnelFieldLabels,
	});
}

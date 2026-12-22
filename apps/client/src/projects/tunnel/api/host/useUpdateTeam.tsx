import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";
import type { UpdateTeamBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/teams/updateTeam/updateTeamBodyDto.type";
import type { UpdateTeam } from "@citadel/specs/src/projects/tunnel/endpoint/teams/updateTeam/updateTeamEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { getCachedHostGame } from "../cache/getCachedHostGame";
import { updateCachedHostGame } from "../cache/updateCachedHostGame";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelFieldLabels } from "../tunnelFieldLabels";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type Rollback = HostGameDto["teams"][number] | null;

export function useUpdateTeam(gameId: number, teamId: number) {
	return useOptimisticMutation<UpdateTeam, UpdateTeamBodyDto, Rollback>({
		mutationKey: tunnelQueryKeys.mutation("updateTeam", teamId),
		actionLabel: "modifier l'équipe",
		buildRequest: (body) => ({
			url: `${ApiPrefixEnum.TUNNEL}/teams/:id`,
			method: HttpMethodEnum.PUT,
			protected: true,
			pathParams: { id: teamId },
			body,
		}),
		getAffectedQueryKeys: () => [tunnelQueryKeys.hostGame(gameId)],
		getResyncQueryKeys: () => [],
		applyOptimistic: (queryClient, fields) => {
			const previous =
				getCachedHostGame(queryClient, gameId)?.teams.find(
					({ id }) => id === teamId,
				) ?? null;
			updateCachedHostGame(queryClient, gameId, (game) => ({
				...game,
				teams: game.teams.map((team) =>
					team.id === teamId ? { ...team, ...fields } : team,
				),
			}));
			return previous;
		},
		revertOptimistic: (queryClient, _fields, previous) => {
			if (previous)
				updateCachedHostGame(queryClient, gameId, (game) => ({
					...game,
					teams: game.teams.map((team) =>
						team.id === teamId ? previous : team,
					),
				}));
		},
		applyServerResponse: (queryClient, game) =>
			queryClient.setQueryData(tunnelQueryKeys.hostGame(gameId), game),
		errorReasons: tunnelErrorReasons,
		fieldLabels: tunnelFieldLabels,
	});
}

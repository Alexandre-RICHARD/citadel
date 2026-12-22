import type { RandomizeTeamsBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/games/randomizeTeams/randomizeTeamsBodyDto.type";
import type { RandomizeTeams } from "@citadel/specs/src/projects/tunnel/endpoint/games/randomizeTeams/randomizeTeamsEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { useHostGameCommand } from "./useHostGameCommand";

// Pas optimiste : le hasard est tiré côté serveur, et les équipes existantes sont remplacées
export function useRandomizeTeams(gameId: number) {
	return useHostGameCommand<RandomizeTeamsBodyDto>({
		gameId,
		action: "randomizeTeams",
		actionLabel: "répartir les joueurs",
		send: async (body) =>
			(
				await fetchHandler<RandomizeTeams>({
					url: `${ApiPrefixEnum.TUNNEL}/games/:id/teams/random`,
					method: HttpMethodEnum.POST,
					protected: true,
					pathParams: { id: gameId },
					body,
				})
			).data,
	});
}

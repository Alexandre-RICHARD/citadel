import type { StartGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/startGame/startGameEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { useHostGameCommand } from "./useHostGameCommand";

export function useStartGame(gameId: number) {
	return useHostGameCommand<undefined>({
		gameId,
		action: "startGame",
		actionLabel: "lancer la partie",
		send: async () =>
			(
				await fetchHandler<StartGame>({
					url: `${ApiPrefixEnum.TUNNEL}/games/:id/start`,
					method: HttpMethodEnum.POST,
					protected: true,
					pathParams: { id: gameId },
				})
			).data,
	});
}

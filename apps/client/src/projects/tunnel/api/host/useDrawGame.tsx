import type { DrawGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/drawGame/drawGameEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { useHostGameCommand } from "./useHostGameCommand";

export function useDrawGame(gameId: number) {
	return useHostGameCommand<undefined>({
		gameId,
		action: "drawGame",
		actionLabel: "tirer les questions",
		send: async () =>
			(
				await fetchHandler<DrawGame>({
					url: `${ApiPrefixEnum.TUNNEL}/games/:id/draw`,
					method: HttpMethodEnum.POST,
					protected: true,
					pathParams: { id: gameId },
				})
			).data,
	});
}

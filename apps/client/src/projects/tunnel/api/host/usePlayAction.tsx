import type { PlayActionBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/games/playAction/playActionBodyDto.type";
import type { PlayAction } from "@citadel/specs/src/projects/tunnel/endpoint/games/playAction/playActionEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useQueryClient } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { getCachedHostGame } from "../cache/getCachedHostGame";
import { useHostGameCommand } from "./useHostGameCommand";

type GameAction = PlayActionBodyDto["action"];

/**
 * Une action de jeu, envoyée avec le numéro du dernier événement que connaît l'écran : un double appui arrive avec un
 * numéro périmé et le serveur le refuse. Le nouvel état arrive par la réponse, et par le flux SSE sur les autres écrans
 */
export function usePlayAction(gameId: number) {
	const queryClient = useQueryClient();
	return useHostGameCommand<GameAction>({
		gameId,
		action: "playAction",
		actionLabel: "jouer cette action",
		send: async (action) =>
			(
				await fetchHandler<PlayAction>({
					url: `${ApiPrefixEnum.TUNNEL}/games/:id/actions`,
					method: HttpMethodEnum.POST,
					protected: true,
					pathParams: { id: gameId },
					body: {
						lastSeq: getCachedHostGame(queryClient, gameId)?.lastSeq ?? 0,
						action,
					},
				})
			).data,
	});
}

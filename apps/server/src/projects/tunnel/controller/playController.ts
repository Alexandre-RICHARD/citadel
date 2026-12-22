import type { PlayAction } from "@citadel/specs/src/projects/tunnel/endpoint/games/playAction/playActionEndpoint.interface.ts";
import type { GetPublicGame } from "@citadel/specs/src/projects/tunnel/endpoint/play/getPublicGame/getPublicGameEndpoint.interface.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";

import { asyncRequestHandler } from "../../../common/routing/asyncRequestHandler.ts";
import { protectedRequestHandler } from "../../../common/routing/protectedRequestHandler.ts";
import { playService } from "../service/playService.ts";

export const playController = {
	playAction: protectedRequestHandler<PlayAction>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(
					await playService.playAction(
						session.userId,
						request.params.id,
						request.body.lastSeq,
						request.body.action,
					),
				),
	),

	// L'API joueurs : une famille de routes à part, sans compte, qui ne renvoie que la projection publique
	getPublicGame: asyncRequestHandler<GetPublicGame>(async (request, response) =>
		response
			.status(HttpStatutCodeSuccessEnum.SUCCESS)
			.json(await playService.getPublicGame(request.params.code)),
	),
};

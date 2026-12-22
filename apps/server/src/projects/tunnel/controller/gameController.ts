import type { CreateGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/createGame/createGameEndpoint.interface.ts";
import type { DeleteGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/deleteGame/deleteGameEndpoint.interface.ts";
import type { DrawGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/drawGame/drawGameEndpoint.interface.ts";
import type { DuplicateGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/duplicateGame/duplicateGameEndpoint.interface.ts";
import type { GetHostGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/getHostGame/getHostGameEndpoint.interface.ts";
import type { GetMyGames } from "@citadel/specs/src/projects/tunnel/endpoint/games/getMyGames/getMyGamesEndpoint.interface.ts";
import type { SetGameThemes } from "@citadel/specs/src/projects/tunnel/endpoint/games/setGameThemes/setGameThemesEndpoint.interface.ts";
import type { StartGame } from "@citadel/specs/src/projects/tunnel/endpoint/games/startGame/startGameEndpoint.interface.ts";
import type { UpdateGameSettings } from "@citadel/specs/src/projects/tunnel/endpoint/games/updateGameSettings/updateGameSettingsEndpoint.interface.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";

import { protectedRequestHandler } from "../../../common/routing/protectedRequestHandler.ts";
import { gameService } from "../service/gameService.ts";

export const gameController = {
	getMine: protectedRequestHandler<GetMyGames>(
		async (_request, response, session) => {
			const games = await gameService.getMyGames(session.userId);
			if (games.length === 0)
				return response.status(HttpStatutCodeSuccessEnum.NO_CONTENT).end();
			return response.status(HttpStatutCodeSuccessEnum.SUCCESS).json(games);
		},
	),

	create: protectedRequestHandler<CreateGame>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.CREATED)
				.json(await gameService.createGame(session.userId, request.body.name)),
	),

	getOne: protectedRequestHandler<GetHostGame>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(await gameService.getHostGame(session.userId, request.params.id)),
	),

	updateSettings: protectedRequestHandler<UpdateGameSettings>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(
					await gameService.updateSettings(
						session.userId,
						request.params.id,
						request.body,
					),
				),
	),

	duplicate: protectedRequestHandler<DuplicateGame>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.CREATED)
				.json(
					await gameService.duplicateGame(session.userId, request.params.id),
				),
	),

	delete: protectedRequestHandler<DeleteGame>(
		async (request, response, session) => {
			await gameService.deleteGame(session.userId, request.params.id);
			return response.status(HttpStatutCodeSuccessEnum.NO_CONTENT).end();
		},
	),

	setThemes: protectedRequestHandler<SetGameThemes>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(
					await gameService.setThemes(
						session.userId,
						request.params.id,
						request.body.themeIds,
					),
				),
	),

	draw: protectedRequestHandler<DrawGame>(async (request, response, session) =>
		response
			.status(HttpStatutCodeSuccessEnum.SUCCESS)
			.json(await gameService.draw(session.userId, request.params.id)),
	),

	start: protectedRequestHandler<StartGame>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(await gameService.start(session.userId, request.params.id)),
	),
};

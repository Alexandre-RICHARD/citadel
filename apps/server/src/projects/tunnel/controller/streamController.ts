import type { NextFunction, Request, Response } from "express";

import { requestSessions } from "../../../common/routing/requestSessions.ts";
import { logError } from "../../../error/logError.ts";
import { gameBroadcaster } from "../live/gameBroadcaster.ts";
import { openEventStream } from "../live/openEventStream.ts";
import { presentGame } from "../service/game/presentGame.ts";
import { requireOwnedGame } from "../service/game/requireOwnedGame.ts";
import { playService } from "../service/playService.ts";

type ScreenKind = Parameters<typeof gameBroadcaster.subscribe>[1];

/**
 * Abonne l'écran et renvoie l'état à toutes les écrans de la partie : le nouveau reçoit l'état complet, et la tablette
 * voit le nombre d'écrans connectés changer. Même chose quand il se déconnecte
 */
function streamGame(
	request: Request,
	response: Response,
	gameId: number,
	kind: ScreenKind,
): void {
	const unsubscribe = gameBroadcaster.subscribe(gameId, kind, response);
	openEventStream(request, response, () => {
		unsubscribe();
		if (gameBroadcaster.hasScreens(gameId))
			presentGame(gameId).catch((error: unknown) =>
				logError(error, "Le Tunnel : départ d'un écran"),
			);
	});
	presentGame(gameId).catch(async (error: unknown) => {
		await logError(error, "Le Tunnel : arrivée d'un écran");
		response.end();
	});
}

// Les flux SSE ne passent pas par le routeur typé : leur réponse est un flux, pas un JSON. Les paramètres sont déjà
// validés (requestValidator) et la session posée (requireSession) quand ces fonctions sont appelées
export const streamController = {
	host: async (request: Request, response: Response, next: NextFunction) => {
		try {
			const session = requestSessions.get(request);
			if (session === undefined)
				throw new Error("Host stream reached without a session");
			const gameId = Number(request.params.id);
			await requireOwnedGame(session.userId, gameId);
			streamGame(request, response, gameId, "host");
		} catch (error) {
			next(error);
		}
	},

	player: async (request: Request, response: Response, next: NextFunction) => {
		try {
			const gameId = await playService.requireGameIdByCode(
				String(request.params.code),
			);
			streamGame(request, response, gameId, "player");
		} catch (error) {
			next(error);
		}
	},
};

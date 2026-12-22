import type { SendGameSignal } from "@citadel/specs/src/projects/tunnel/endpoint/games/sendGameSignal/sendGameSignalEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useCallback } from "react";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import type { HostSignalFm } from "../model/hostSignalFm.type";

/**
 * Envoie un message éphémère aux écrans (bouton touché, thème survolé, fenêtre ouverte). Sans attente ni message
 * d'erreur : un signal perdu ne gêne rien, la vraie action suit de toute façon
 */
export function useSendSignal(gameId: number): (signal: HostSignalFm) => void {
	return useCallback(
		(signal: HostSignalFm) => {
			fetchHandler<SendGameSignal>({
				url: `${ApiPrefixEnum.TUNNEL}/games/:id/signal`,
				method: HttpMethodEnum.POST,
				protected: true,
				pathParams: { id: gameId },
				body: signal,
			}).catch(() => {
				// Un signal perdu n'empêche rien : la vraie action, elle, signale ses échecs
			});
		},
		[gameId],
	);
}

import type { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import type { QueryKey } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useEffectEvent } from "react";

import { findPresentationStep } from "../../helper/presentation/findPresentationStep";
import { findStatsSlideIndex } from "../../helper/stats/findStatsSlideIndex";
import type { GameSignalFm } from "../model/gameSignalFm.type";

// Comme fetchHandler : le front appelle /api, que Vite (en dev) ou Caddy (en prod) relaie au serveur
const API_BASE_URL = "/api";

type Options = {
	// Le cache du dernier message éphémère ; sans clé, les messages sont ignorés (la tablette n'en a pas besoin)
	signalQueryKey?: QueryKey;
	// Le flux a été refusé (salle pleine…) : le navigateur ne réessaie pas seul
	onRefused?: () => void;
};

/**
 * Tient une lecture à jour par le flux SSE de la partie : chaque message « state » remplace la donnée en cache.
 * Le navigateur se reconnecte seul après une coupure, et reçoit alors l'état complet. « gone » : la partie a été
 * supprimée ou clôturée. « signal » : un message éphémère, effacé par l'état suivant ; seuls les défilés
 * (présentation des équipes, stats) lui survivent, car un téléphone qui se connecte suffit à renvoyer l'état. url null :
 * aucun flux
 */
export function useGameEventStream(
	url: string | null,
	queryKey: QueryKey,
	onGone: () => void,
	{ signalQueryKey, onRefused }: Options = {},
): void {
	const queryClient = useQueryClient();
	const writeState = useEffectEvent((data: string) => {
		const state = JSON.parse(data) as { status: GameStatusEnum };
		queryClient.setQueryData(queryKey, state);
		if (signalQueryKey !== undefined)
			queryClient.setQueryData<GameSignalFm | null>(
				signalQueryKey,
				(received) =>
					findPresentationStep(state.status, received?.signal) === null &&
					findStatsSlideIndex(state.status, received?.signal) === null
						? null
						: received,
			);
	});
	const writeSignal = useEffectEvent((data: string) => {
		if (signalQueryKey === undefined) return;
		const received: GameSignalFm = {
			signal: JSON.parse(data) as GameSignalFm["signal"],
			receivedAtMs: Date.now(),
		};
		queryClient.setQueryData(signalQueryKey, received);
	});
	const handleGone = useEffectEvent(onGone);
	const handleRefused = useEffectEvent(() => onRefused?.());

	useEffect(() => {
		if (url === null) return undefined;
		const source = new EventSource(`${API_BASE_URL}${url}`);
		// Un événement nommé arrive comme un MessageEvent, dont data est toujours le texte envoyé par le serveur
		source.addEventListener("state", (event: MessageEvent<string>) =>
			writeState(event.data),
		);
		source.addEventListener("signal", (event: MessageEvent<string>) =>
			writeSignal(event.data),
		);
		source.addEventListener("gone", () => {
			source.close();
			handleGone();
		});
		// Une coupure laisse le flux en reconnexion ; un refus (réponse non 200) le ferme pour de bon
		source.addEventListener("error", () => {
			if (source.readyState === EventSource.CLOSED) handleRefused();
		});
		return () => source.close();
	}, [url]);
}

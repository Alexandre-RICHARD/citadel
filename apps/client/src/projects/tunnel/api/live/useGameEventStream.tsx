import type { QueryKey } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useEffectEvent } from "react";

// Comme fetchHandler : le front appelle /api, que Vite (en dev) ou Caddy (en prod) relaie au serveur
const API_BASE_URL = "/api";

/**
 * Tient une lecture à jour par le flux SSE de la partie : chaque message « state » remplace la donnée en cache.
 * Le navigateur se reconnecte seul après une coupure, et reçoit alors l'état complet. « gone » : la partie a été
 * supprimée ou clôturée. url null : aucun flux
 */
export function useGameEventStream(
	url: string | null,
	queryKey: QueryKey,
	onGone: () => void,
): void {
	const queryClient = useQueryClient();
	const writeState = useEffectEvent((data: string) => {
		queryClient.setQueryData(queryKey, JSON.parse(data) as unknown);
	});
	const handleGone = useEffectEvent(onGone);

	useEffect(() => {
		if (url === null) return undefined;
		const source = new EventSource(`${API_BASE_URL}${url}`);
		// Un événement nommé arrive comme un MessageEvent, dont data est toujours le texte envoyé par le serveur
		source.addEventListener("state", (event: MessageEvent<string>) =>
			writeState(event.data),
		);
		source.addEventListener("gone", () => {
			source.close();
			handleGone();
		});
		return () => source.close();
	}, [url]);
}

import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useSyncExternalStore } from "react";

import type { TakenVersionPlatform } from "../../helper/platform/takenVersionPlatform.type";
import { findCachedUserGame } from "../cache/findCachedUserGame";

/**
 * Couples version + plateforme déjà joués d'un jeu du backlog, lus dans le tableau en cache : ils ne se proposent plus
 * pour une nouvelle version jouée. Le serveur refuse de toute façon un doublon. Suit le cache : après « ajouter une autre
 * version jouée », la précédente n'y arrive qu'une fois le formulaire déjà affiché
 */
export function useTakenVersionPlatforms(
	gameId: number,
): TakenVersionPlatform[] {
	const queryClient = useQueryClient();
	const subscribe = useCallback(
		(onChange: () => void) => queryClient.getQueryCache().subscribe(onChange),
		[queryClient],
	);
	const userGame = useSyncExternalStore(subscribe, () =>
		findCachedUserGame(queryClient, gameId),
	);
	return (userGame?.userVersions ?? []).map(({ version, platform }) => ({
		versionId: version.id,
		platformId: platform.id,
	}));
}

import { useQuery } from "@tanstack/react-query";

import type { GameSignalFm } from "../model/gameSignalFm.type";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

// Le dernier message éphémère du présentateur, écrit par le flux de l'écran joueurs ; jamais demandé au serveur
export function useGameSignal(code: string): GameSignalFm | null {
	return useQuery<GameSignalFm | null>({
		queryKey: tunnelQueryKeys.gameSignal(code),
		queryFn: () => null,
		enabled: false,
		initialData: null,
		staleTime: Number.POSITIVE_INFINITY,
	}).data;
}

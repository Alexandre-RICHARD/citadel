import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { useEffect } from "react";

import type { HostGameFm } from "../model/hostGameFm.type";
import type { HostSignalFm } from "../model/hostSignalFm.type";
import { useSendSignal } from "./useSendSignal";

/**
 * Un défilé piloté depuis la tablette : l'étape en cours vit ici, le serveur ne fait que relayer. Elle est renvoyée à
 * chaque nouvel état de la partie : une TV rechargée en plein défilé le reprend. Sans étape (null), CLEAR dès
 * l'ouverture de la page : une tablette rechargée a oublié son défilé, pas la TV. signal : une référence stable
 */
export function useRepeatedSignal(
	game: HostGameFm,
	signal: HostSignalFm | null,
): void {
	const sendSignal = useSendSignal(game.id);
	const relayedGame = signal === null ? null : game;

	useEffect(() => {
		sendSignal(signal ?? { type: GameSignalEnum.CLEAR });
	}, [sendSignal, signal, relayedGame]);

	useEffect(
		() => () => sendSignal({ type: GameSignalEnum.CLEAR }),
		[sendSignal],
	);
}

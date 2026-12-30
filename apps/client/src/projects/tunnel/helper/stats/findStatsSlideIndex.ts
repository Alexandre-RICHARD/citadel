import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";

import type { HostSignalFm } from "../../api/model/hostSignalFm.type";

/**
 * L'écran du défilé des stats que porte un signal ; null s'il n'en porte pas. Il n'existe qu'une fois le résultat
 * verrouillé : un signal en retard ne recouvre pas le hors compétition
 */
export function findStatsSlideIndex(
	status: GameStatusEnum,
	signal: HostSignalFm | undefined,
): number | null {
	return status === GameStatusEnum.LOCKED &&
		signal?.type === GameSignalEnum.STATS
		? signal.slideIndex
		: null;
}

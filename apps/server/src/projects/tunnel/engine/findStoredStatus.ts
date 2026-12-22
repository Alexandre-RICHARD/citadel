import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";

import type { GameState } from "./type/gameState.type.ts";

/**
 * Le statut à ranger en base. Le hors compétition rejoue des tours (statut « en cours » dans le moteur), mais la
 * partie reste verrouillée : son résultat officiel est figé, et son récapitulatif reste ouvert
 */
export function findStoredStatus(state: GameState): GameStatusEnum {
	if (state.freePlay && state.status !== GameStatusEnum.CLOSED)
		return GameStatusEnum.LOCKED;
	return state.status;
}

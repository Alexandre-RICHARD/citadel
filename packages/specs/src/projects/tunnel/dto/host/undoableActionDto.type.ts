import type { GameEventTypeEnum } from "../../enum/gameEventType.enum.ts";

// La dernière action importante, que le présentateur peut encore annuler jusqu'à expiresAt
export type UndoableActionDto = {
	type: GameEventTypeEnum;
	expiresAt: string;
};

import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits.ts";

import type { GameEventBean } from "../bean/game/gameEventBean.type.ts";

// Les actions importantes. Afficher une question ne s'annule pas : l'énoncé a été lu
const UNDOABLE_TYPES = new Set<GameEventTypeEnum>([
	GameEventTypeEnum.THEME_CHOSEN,
	GameEventTypeEnum.ANSWER_JUDGED,
	GameEventTypeEnum.STREAK_CONTINUED,
	GameEventTypeEnum.STREAK_BANKED,
	GameEventTypeEnum.QUESTION_CANCELLED,
	GameEventTypeEnum.TURN_WITHDRAWN,
	GameEventTypeEnum.TURN_PASSED,
	GameEventTypeEnum.TEAM_PAUSED,
	GameEventTypeEnum.TEAM_RESUMED,
	GameEventTypeEnum.TIER_CONTINUED,
	GameEventTypeEnum.SCORE_ADJUSTED,
	GameEventTypeEnum.GAME_FINISHED,
]);

/**
 * L'événement que le présentateur peut encore annuler : la dernière action, si elle est importante et date de moins
 * de 10 secondes. Un changement de scène ne compte pas (afficher le classement ne rend pas un jugement définitif).
 * Une seule annulation : juste après une annulation, il n'y a plus rien à annuler
 */
export function findUndoTarget(
	events: GameEventBean[],
	now: Date,
): GameEventBean | null {
	const lastAction = events.findLast(
		(event) =>
			event.undoneAt === null && event.type !== GameEventTypeEnum.SCENE_CHANGED,
	);
	if (lastAction === undefined || !UNDOABLE_TYPES.has(lastAction.type))
		return null;

	const age = now.getTime() - lastAction.createdAt.getTime();
	return age <= gameLimits.undoWindowMs ? lastAction : null;
}

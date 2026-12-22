import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";

import type { GameActionBean } from "../../../projects/tunnel/bean/game/gameActionBean.type.ts";
import type { GameAggregateBean } from "../../../projects/tunnel/bean/game/gameAggregateBean.type.ts";
import { decideAction } from "../../../projects/tunnel/engine/decideAction.ts";
import { replayGame } from "../../../projects/tunnel/engine/replayGame.ts";

/**
 * Joue des actions comme le service : chacune est décidée contre l'état courant, puis ajoutée au journal (une
 * annulation marque aussi sa cible). Toutes datées de now. Renvoie la partie avec son nouveau journal
 */
export function playGameActions(
	aggregate: GameAggregateBean,
	actions: GameActionBean[],
	now = new Date(),
): GameAggregateBean {
	let current = aggregate;
	for (const action of actions) {
		const decided = decideAction(current, replayGame(current), action, now);
		const events = current.events.map((event) =>
			decided.type === GameEventTypeEnum.ACTION_UNDONE &&
			event.seq === decided.payload.targetSeq
				? { ...event, undoneAt: now }
				: event,
		);
		current = {
			...current,
			events: [
				...events,
				{ ...decided, seq: events.length + 1, createdAt: now, undoneAt: null },
			],
		};
	}
	return current;
}

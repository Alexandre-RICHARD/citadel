import type { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";

import type { BankResult } from "../engine/type/bankResult.type.ts";
import type { GameState } from "../engine/type/gameState.type.ts";

type TurnFact = { teamId: number; themeId: number };

/**
 * Ce qui s'est passé pendant une partie, dans l'ordre, jusqu'à son verrouillage. L'état final ne suffit pas aux stats :
 * il ne dit ni les séries, ni les chutes, ni les scores en cours de route.
 * answers : sans celles des questions annulées. lostPots : la cagnotte laissée dans le thème par une erreur.
 * scoresByTurn : au départ, puis après chaque tour. endedAt : la fin des tours, avant les ajustements
 */
export type GameFacts = {
	state: GameState;
	turnCount: number;
	endedAt: Date | null;
	answers: (TurnFact & { questionId: number; verdict: VerdictEnum })[];
	streaks: (TurnFact & { length: number; hasFallen: boolean })[];
	banks: (TurnFact & BankResult)[];
	lostPots: (TurnFact & { points: number })[];
	decisions: { teamId: number; hasContinued: boolean }[];
	scoresByTurn: Map<number, number>[];
};

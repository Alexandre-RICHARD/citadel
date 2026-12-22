import type { TierStatusDto } from "@citadel/specs/src/projects/tunnel/dto/game/tierStatusDto.type.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { computeTierPercents } from "@citadel/specs/src/projects/tunnel/helper/game/computeTierPercents.ts";

import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import { computeTierTargets } from "../engine/computeTierTargets.ts";
import type { GameState } from "../engine/type/gameState.type.ts";

// Les paliers de la partie et où elle en est ; vide en brouillon, les cibles dépendant des questions tirées
export function buildTierStatusDto(
	aggregate: GameAggregateBean,
	state: GameState,
): TierStatusDto | null {
	if (state.status === GameStatusEnum.DRAFT) return null;
	const { firstTierPercent } = aggregate.game.settings;
	return {
		percents: computeTierPercents(firstTierPercent),
		targets: computeTierTargets(
			state,
			firstTierPercent,
			aggregate.teams.length,
		),
		nextIndex: state.tierIndex,
		reachedIndex: state.reachedTier,
	};
}

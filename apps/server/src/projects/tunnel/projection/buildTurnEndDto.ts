import type { TurnEndDto } from "@citadel/specs/src/projects/tunnel/dto/host/turnEndDto.type.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";

import { isTurnEndScene } from "../engine/isTurnEndScene.ts";
import type { GameState } from "../engine/type/gameState.type.ts";

// Le tour qui vient de finir, tant que le présentateur n'est pas passé à la suite, même si le classement ou les règles
// recouvrent son résultat à la TV
export function buildTurnEndDto(state: GameState): TurnEndDto | null {
	const scene = state.coveredScene ?? state.scene;
	if (!isTurnEndScene(scene)) return null;
	return {
		teamId: scene.teamId,
		themeId: scene.themeId,
		bankedPoints:
			scene.type === SceneEnum.WRONG_ANSWER ? null : (scene.bank?.points ?? 0),
	};
}

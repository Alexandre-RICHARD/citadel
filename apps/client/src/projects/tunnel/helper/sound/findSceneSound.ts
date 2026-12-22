import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";

import type { PublicGameFm } from "../../api/model/publicGameFm.type";
import { SceneSoundEnum } from "./sceneSound.enum";

// Le bruitage d'une scène qui vient d'apparaître, ou rien : les scènes calmes (plateau, question…) se taisent
export function findSceneSound(
	scene: PublicGameFm["scene"],
): SceneSoundEnum | null {
	switch (scene.type) {
		case SceneEnum.CORRECT_ANSWER:
			return scene.bank === null ? SceneSoundEnum.CORRECT : SceneSoundEnum.BANK;
		case SceneEnum.WRONG_ANSWER:
			return SceneSoundEnum.WRONG;
		case SceneEnum.BANKED:
			return scene.bank.stolen.length > 0
				? SceneSoundEnum.STEAL
				: SceneSoundEnum.BANK;
		case SceneEnum.THEME_CHOSEN:
			return scene.difficulty === DifficultyEnum.EXTREME
				? SceneSoundEnum.EXTREME
				: null;
		case SceneEnum.TIER_REACHED:
			return SceneSoundEnum.TIER;
		case SceneEnum.VICTORY:
			return SceneSoundEnum.VICTORY;
		default:
			return null;
	}
}

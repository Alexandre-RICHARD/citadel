import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum";

import type { PublicGameFm } from "../../api/model/publicGameFm.type";
import { SceneSoundEnum } from "./sceneSound.enum";

const CORRECT_SOUNDS: Record<DifficultyEnum, SceneSoundEnum> = {
	[DifficultyEnum.EASY]: SceneSoundEnum.CORRECT_EASY,
	[DifficultyEnum.INTERMEDIATE]: SceneSoundEnum.CORRECT_INTERMEDIATE,
	[DifficultyEnum.HARD]: SceneSoundEnum.CORRECT_HARD,
	[DifficultyEnum.EXTREME]: SceneSoundEnum.CORRECT_EXTREME,
};

const WRONG_SOUNDS: Record<DifficultyEnum, SceneSoundEnum> = {
	[DifficultyEnum.EASY]: SceneSoundEnum.WRONG_EASY,
	[DifficultyEnum.INTERMEDIATE]: SceneSoundEnum.WRONG_INTERMEDIATE,
	[DifficultyEnum.HARD]: SceneSoundEnum.WRONG_HARD,
	[DifficultyEnum.EXTREME]: SceneSoundEnum.WRONG_EXTREME,
};

// Les bruitages d'une scène qui vient d'apparaître : les scènes calmes (plateau, question…) n'en ont pas
export function findSceneSounds(
	scene: PublicGameFm["scene"],
): SceneSoundEnum[] {
	switch (scene.type) {
		case SceneEnum.CORRECT_ANSWER: {
			const correct = CORRECT_SOUNDS[scene.difficulty];
			return scene.verdict === VerdictEnum.BONUS
				? [correct, SceneSoundEnum.BONUS]
				: [correct];
		}
		case SceneEnum.WRONG_ANSWER:
			return [WRONG_SOUNDS[scene.difficulty]];
		case SceneEnum.BANKED:
			return scene.bank.stolen.length > 0
				? [SceneSoundEnum.STEAL]
				: [SceneSoundEnum.BANK];
		case SceneEnum.THEME_CHOSEN:
			return scene.difficulty === DifficultyEnum.EXTREME
				? [SceneSoundEnum.EXTREME]
				: [];
		case SceneEnum.TIER_REACHED:
			return [SceneSoundEnum.TIER];
		case SceneEnum.VICTORY:
			return [SceneSoundEnum.VICTORY];
		default:
			return [];
	}
}

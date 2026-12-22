import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { describe, expect, it } from "vitest";

import { findSceneSound } from "./findSceneSound";
import { SceneSoundEnum } from "./sceneSound.enum";

describe("findSceneSound.ts", () => {
	describe("Sound of a scene", () => {
		it("SHOULD play the steal sound WHEN the bank holds points of another team", () => {
			expect(
				findSceneSound({
					type: SceneEnum.BANKED,
					themeId: 1,
					teamId: 1,
					bank: { points: 8, score: 11, stolen: [{ teamId: 2, points: 8 }] },
				}),
			).toBe(SceneSoundEnum.STEAL);
		});

		it("SHOULD announce an extreme question WHEN the theme chosen leads to one", () => {
			expect(
				findSceneSound({
					type: SceneEnum.THEME_CHOSEN,
					themeId: 1,
					teamId: 1,
					difficulty: DifficultyEnum.EXTREME,
					attempt: 1,
					pot: 0,
				}),
			).toBe(SceneSoundEnum.EXTREME);
		});

		it("SHOULD stay silent WHEN the scene is calm", () => {
			expect(findSceneSound({ type: SceneEnum.BOARD })).toBeNull();
		});
	});
});

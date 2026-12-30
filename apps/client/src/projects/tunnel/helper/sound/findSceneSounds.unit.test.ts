import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum";
import { describe, expect, it } from "vitest";

import { findSceneSounds } from "./findSceneSounds";
import { SceneSoundEnum } from "./sceneSound.enum";

describe("findSceneSounds.ts", () => {
	describe("Sound of a scene", () => {
		it("SHOULD play the steal sound WHEN the bank holds points of another team", () => {
			expect(
				findSceneSounds({
					type: SceneEnum.BANKED,
					themeId: 1,
					teamId: 1,
					bank: { points: 8, score: 11, stolen: [{ teamId: 2, points: 8 }] },
				}),
			).toEqual([SceneSoundEnum.STEAL]);
		});

		it("SHOULD add the bonus to the sound of the level WHEN the answer earns one", () => {
			expect(
				findSceneSounds({
					type: SceneEnum.CORRECT_ANSWER,
					themeId: 1,
					teamId: 1,
					difficulty: DifficultyEnum.HARD,
					verdict: VerdictEnum.BONUS,
					pointsAwarded: 4,
					statement: "",
					answer: "",
					explanation: null,
					pot: 4,
					nextDifficulty: null,
					bank: null,
				}),
			).toEqual([SceneSoundEnum.CORRECT_HARD, SceneSoundEnum.BONUS]);
		});

		it("SHOULD follow the level WHEN the answer is wrong", () => {
			expect(
				findSceneSounds({
					type: SceneEnum.WRONG_ANSWER,
					themeId: 1,
					teamId: 1,
					difficulty: DifficultyEnum.EXTREME,
					pot: 0,
				}),
			).toEqual([SceneSoundEnum.WRONG_EXTREME]);
		});

		it("SHOULD announce an extreme question WHEN the theme chosen leads to one", () => {
			expect(
				findSceneSounds({
					type: SceneEnum.THEME_CHOSEN,
					themeId: 1,
					teamId: 1,
					difficulty: DifficultyEnum.EXTREME,
					attempt: 1,
					pot: 0,
				}),
			).toEqual([SceneSoundEnum.EXTREME]);
		});

		it("SHOULD stay silent WHEN the scene is calm", () => {
			expect(findSceneSounds({ type: SceneEnum.BOARD })).toEqual([]);
		});
	});
});

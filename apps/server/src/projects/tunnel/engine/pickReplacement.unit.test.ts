import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";
import { describe, expect, it } from "vitest";

import type { GameQuestionBean } from "../bean/game/gameQuestionBean.type.ts";
import { pickReplacement } from "./pickReplacement.ts";

function question(id: number, difficulty: DifficultyEnum): GameQuestionBean {
	return {
		id,
		position: null,
		difficulty,
		points: 1,
		timerSeconds: 30,
		statement: "",
		answer: "",
		explanation: null,
		hostNote: null,
	};
}

describe("pickReplacement.ts", () => {
	describe("choice of the replacement", () => {
		it("SHOULD pick a question of the same level WHEN the reserve has one", () => {
			// Arrange
			const reserve = [
				question(1, DifficultyEnum.EASY),
				question(2, DifficultyEnum.HARD),
			];

			// Act
			const replacement = pickReplacement(
				reserve,
				question(9, DifficultyEnum.HARD),
			);

			// Assert
			expect(replacement?.id).toBe(2);
		});

		it("SHOULD pick the easier question WHEN two levels are as close", () => {
			const reserve = [
				question(1, DifficultyEnum.EXTREME),
				question(2, DifficultyEnum.INTERMEDIATE),
			];

			const replacement = pickReplacement(
				reserve,
				question(9, DifficultyEnum.HARD),
			);

			expect(replacement?.id).toBe(2);
		});

		it("SHOULD pick the first one WHEN several questions share the closest level", () => {
			const reserve = [
				question(1, DifficultyEnum.EASY),
				question(2, DifficultyEnum.EASY),
			];

			const replacement = pickReplacement(
				reserve,
				question(9, DifficultyEnum.EXTREME),
			);

			expect(replacement?.id).toBe(1);
		});

		it("SHOULD return null WHEN the reserve is empty", () => {
			expect(pickReplacement([], question(9, DifficultyEnum.EASY))).toBeNull();
		});
	});
});

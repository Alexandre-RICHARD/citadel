import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { describe, expect, it } from "vitest";

import { countByDifficulty } from "./countByDifficulty";

describe("countByDifficulty.ts", () => {
	describe("distribution", () => {
		it("SHOULD count each level, missing ones as 0, WHEN questions are mixed", () => {
			const questions = [
				{ difficulty: DifficultyEnum.EASY },
				{ difficulty: DifficultyEnum.EXTREME },
				{ difficulty: DifficultyEnum.EASY },
			];

			expect(countByDifficulty(questions)).toEqual([2, 0, 0, 1]);
		});
	});
});

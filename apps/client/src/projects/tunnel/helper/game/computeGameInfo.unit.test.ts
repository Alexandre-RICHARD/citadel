import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";
import { describe, expect, it } from "vitest";

import { computeGameInfo } from "./computeGameInfo";

const VALIDATED = { state: QuestionStateEnum.VALIDATED, attemptCount: 1 };
const PENDING = { state: QuestionStateEnum.PENDING, attemptCount: 1 };
const UNTOUCHED = { state: QuestionStateEnum.TO_PLAY, attemptCount: 0 };

describe("computeGameInfo.ts", () => {
	describe("themes and leaders", () => {
		it("SHOULD count remaining questions, completed and untouched themes WHEN the game is under way", () => {
			const info = computeGameInfo(
				[
					{ isCompleted: true, questions: [VALIDATED, VALIDATED] },
					{ isCompleted: false, questions: [VALIDATED, PENDING, UNTOUCHED] },
					{ isCompleted: false, questions: [UNTOUCHED, UNTOUCHED] },
				],
				[],
			);

			expect(info).toEqual({
				remainingQuestions: 4,
				completedThemes: 1,
				untouchedThemes: 1,
				leaderNames: [],
			});
		});

		it("SHOULD name every leading team WHEN teams are tied at the top", () => {
			const info = computeGameInfo(
				[],
				[
					{ name: "Rouges", score: 8, playOrder: 1 },
					{ name: "Bleus", score: 3, playOrder: 2 },
					{ name: "Verts", score: 8, playOrder: 3 },
				],
			);

			expect(info.leaderNames).toEqual(["Rouges", "Verts"]);
		});
	});
});

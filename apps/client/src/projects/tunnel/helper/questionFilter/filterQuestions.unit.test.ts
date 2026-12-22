import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { describe, expect, it } from "vitest";

import type { QuestionFm } from "../../api/model/questionFm.type";
import { filterQuestions } from "./filterQuestions";
import { QuestionUsageFilterEnum } from "./questionUsageFilter.enum";

function buildQuestion(
	id: number,
	difficulty: DifficultyEnum,
	isUsed: boolean,
): QuestionFm {
	return {
		id,
		themeId: 7,
		difficulty,
		statement: "Quel film de 1997 raconte le naufrage d'un paquebot ?",
		answer: "Titanic",
		explanation: null,
		hostNote: null,
		isUsed,
		isTemporary: false,
	};
}

const QUESTIONS = [
	buildQuestion(1, DifficultyEnum.EASY, false),
	buildQuestion(2, DifficultyEnum.EASY, true),
	buildQuestion(3, DifficultyEnum.HARD, false),
];

describe("filterQuestions.ts", () => {
	describe("filters", () => {
		it("SHOULD keep every question WHEN no filter is set", () => {
			expect(
				filterQuestions(QUESTIONS, {
					difficulty: null,
					usage: QuestionUsageFilterEnum.ALL,
				}),
			).toStrictEqual(QUESTIONS);
		});

		it.each([
			{ usage: QuestionUsageFilterEnum.USED, expected: [2] },
			{ usage: QuestionUsageFilterEnum.UNUSED, expected: [1] },
		])(
			"SHOULD combine the difficulty and the usage WHEN both are set to $usage",
			({ usage, expected }) => {
				expect(
					filterQuestions(QUESTIONS, {
						difficulty: DifficultyEnum.EASY,
						usage,
					}).map(({ id }) => id),
				).toStrictEqual(expected);
			},
		);
	});
});

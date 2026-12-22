import type { QuestionDto } from "@citadel/specs/src/projects/tunnel/dto/question/questionDto.type";
import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { describe, expect, it } from "vitest";

import { fromQuestionListDtoToQuestionListFm } from "./fromQuestionListDtoToQuestionListFm";

function buildQuestion(overrides: Partial<QuestionDto>): QuestionDto {
	return {
		id: 1,
		themeId: 7,
		difficulty: DifficultyEnum.EASY,
		statement: "Quel film de 1997 raconte le naufrage d'un paquebot ?",
		answer: "Titanic",
		explanation: null,
		hostNote: null,
		isUsed: false,
		createdAt: "2026-12-20T10:00:00.000Z",
		updatedAt: "2026-12-20T10:00:00.000Z",
		...overrides,
	};
}

describe("fromQuestionListDtoToQuestionListFm.ts", () => {
	describe("mapping", () => {
		it("SHOULD return an empty list WHEN the server answered 204", () => {
			expect(fromQuestionListDtoToQuestionListFm(null)).toStrictEqual([]);
		});

		it("SHOULD sort by difficulty, then put optimistic questions last in their difficulty in creation order", () => {
			const questions = fromQuestionListDtoToQuestionListFm([
				buildQuestion({ id: -2, difficulty: DifficultyEnum.EASY }),
				buildQuestion({ id: 9, difficulty: DifficultyEnum.HARD }),
				buildQuestion({ id: 5, difficulty: DifficultyEnum.EASY }),
				buildQuestion({ id: -1, difficulty: DifficultyEnum.EASY }),
				buildQuestion({ id: 3, difficulty: DifficultyEnum.INTERMEDIATE }),
			]);

			expect(
				questions.map(({ id, isTemporary }) => ({ id, isTemporary })),
			).toStrictEqual([
				{ id: 5, isTemporary: false },
				{ id: -1, isTemporary: true },
				{ id: -2, isTemporary: true },
				{ id: 3, isTemporary: false },
				{ id: 9, isTemporary: false },
			]);
		});
	});
});

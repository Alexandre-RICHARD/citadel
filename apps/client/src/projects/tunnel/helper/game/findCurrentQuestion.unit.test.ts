import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";
import { describe, expect, it } from "vitest";

import { findCurrentQuestion } from "./findCurrentQuestion";

describe("findCurrentQuestion.ts", () => {
	describe("current question", () => {
		it("SHOULD give the first question still to play WHEN earlier ones are pending or validated", () => {
			const questions = [
				{ id: 3, position: 3, state: QuestionStateEnum.TO_PLAY },
				{ id: 1, position: 1, state: QuestionStateEnum.VALIDATED },
				{ id: 2, position: 2, state: QuestionStateEnum.PENDING },
				{ id: 4, position: 4, state: QuestionStateEnum.TO_PLAY },
			];

			expect(findCurrentQuestion(questions)?.id).toBe(3);
		});

		it("SHOULD give undefined WHEN every question is answered", () => {
			const questions = [{ position: 1, state: QuestionStateEnum.VALIDATED }];

			expect(findCurrentQuestion(questions)).toBeUndefined();
		});
	});
});

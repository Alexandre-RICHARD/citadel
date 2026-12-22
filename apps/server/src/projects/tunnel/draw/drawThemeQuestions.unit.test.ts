import { describe, expect, it } from "vitest";

import { drawThemeQuestions } from "./drawThemeQuestions.ts";

const questions = [
	{ id: 1, difficulty: 3 },
	{ id: 2, difficulty: 1 },
	{ id: 3, difficulty: 1 },
	{ id: 4, difficulty: 2 },
	{ id: 5, difficulty: 1 },
	{ id: 6, difficulty: 4 },
];

describe("drawThemeQuestions.ts", () => {
	describe("order and reserve", () => {
		it("SHOULD sort the drawn questions by increasing level WHEN drawing", () => {
			const { drawnIds } = drawThemeQuestions(questions, 4, () => 0.5);
			const levels = drawnIds.map(
				(id) => questions.find((question) => question.id === id)?.difficulty,
			);

			expect(levels).toEqual([1, 2, 3, 4]);
		});

		it("SHOULD keep every question not drawn in the reserve WHEN the maximum is reached", () => {
			const { drawnIds, reserveIds } = drawThemeQuestions(
				questions,
				4,
				() => 0.5,
			);

			expect(reserveIds).toHaveLength(2);
			expect(new Set([...drawnIds, ...reserveIds]).size).toBe(6);
		});
	});
});

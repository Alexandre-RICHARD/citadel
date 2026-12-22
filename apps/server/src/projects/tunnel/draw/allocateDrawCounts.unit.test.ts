import { describe, expect, it } from "vitest";

import { allocateDrawCounts } from "./allocateDrawCounts.ts";

describe("allocateDrawCounts.ts", () => {
	describe("balanced draw", () => {
		it.each([
			{
				reason: "every level has plenty of questions",
				available: [20, 20, 20, 20],
				max: 10,
				expected: [3, 3, 2, 2],
			},
			{
				reason: "a level lacks questions",
				available: [20, 1, 20, 20],
				max: 10,
				expected: [3, 1, 3, 3],
			},
			{
				reason: "the theme has fewer questions than the maximum",
				available: [2, 1, 0, 3],
				max: 10,
				expected: [2, 1, 0, 3],
			},
			{
				reason: "the maximum is smaller than the number of levels",
				available: [5, 5, 5, 5],
				max: 2,
				expected: [1, 1, 0, 0],
			},
		])("SHOULD draw $expected WHEN $reason", ({ available, max, expected }) => {
			const availableByDifficulty = new Map(
				available.map((count, index) => [index + 1, count]),
			);

			expect([
				...allocateDrawCounts(availableByDifficulty, max).values(),
			]).toEqual(expected);
		});
	});
});

import { describe, expect, it } from "vitest";

import { computePossiblePoints } from "./computePossiblePoints";

describe("computePossiblePoints.ts", () => {
	describe("sum", () => {
		it("SHOULD add the points of every drawn question WHEN themes are drawn", () => {
			const themes = [
				{ questions: [{ points: 1 }, { points: 3 }] },
				{ questions: [{ points: 2 }] },
				{ questions: [] },
			];

			expect(computePossiblePoints(themes)).toBe(6);
		});
	});
});

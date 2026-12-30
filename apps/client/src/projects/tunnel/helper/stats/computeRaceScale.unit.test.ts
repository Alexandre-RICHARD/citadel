import { describe, expect, it } from "vitest";

import { computeRaceScale } from "./computeRaceScale";

describe("computeRaceScale.ts", () => {
	describe("Ticks", () => {
		it("SHOULD use round ticks above the best score", () => {
			expect(
				computeRaceScale([{ teamId: 1, scores: [0, 4, 23] }]).ticks,
			).toEqual([0, 5, 10, 15, 20, 25]);
		});

		it("SHOULD go below zero WHEN a score is negative", () => {
			expect(computeRaceScale([{ teamId: 1, scores: [0, -3] }]).ticks).toEqual([
				-3, -2, -1, 0, 1,
			]);
		});
	});

	describe("Positions", () => {
		it("SHOULD put the best score at the top and the last turn on the right", () => {
			const scale = computeRaceScale([{ teamId: 1, scores: [0, 5, 10] }]);

			expect([scale.y(10), scale.y(0), scale.x(2)]).toEqual([0, 1, 1]);
		});
	});
});

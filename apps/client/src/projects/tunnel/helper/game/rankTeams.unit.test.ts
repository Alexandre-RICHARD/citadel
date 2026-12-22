import { describe, expect, it } from "vitest";

import { rankTeams } from "./rankTeams";

describe("rankTeams.ts", () => {
	describe("ranking", () => {
		it("SHOULD share a rank and skip the next one WHEN two teams are tied", () => {
			const ranked = rankTeams([
				{ name: "C", score: 4, playOrder: 3 },
				{ name: "A", score: 9, playOrder: 1 },
				{ name: "B", score: 9, playOrder: 2 },
			]);

			expect(ranked.map(({ name, rank }) => [name, rank])).toEqual([
				["A", 1],
				["B", 1],
				["C", 3],
			]);
		});
	});
});

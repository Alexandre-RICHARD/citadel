import { describe, expect, it } from "vitest";

import { groupStealsByThief } from "./groupStealsByThief";

describe("groupStealsByThief.ts", () => {
	describe("Loot of each thief", () => {
		it("SHOULD add up the victims and put the biggest thief first", () => {
			expect(
				groupStealsByThief([
					{ thiefTeamId: 1, victimTeamId: 2, points: 5 },
					{ thiefTeamId: 3, victimTeamId: 1, points: 4 },
					{ thiefTeamId: 3, victimTeamId: 2, points: 6 },
				]),
			).toEqual([
				{
					teamId: 3,
					loot: 10,
					victims: [
						{ teamId: 2, points: 6 },
						{ teamId: 1, points: 4 },
					],
				},
				{ teamId: 1, loot: 5, victims: [{ teamId: 2, points: 5 }] },
			]);
		});
	});
});

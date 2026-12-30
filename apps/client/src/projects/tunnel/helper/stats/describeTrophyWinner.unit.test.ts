import { TrophyEnum } from "@citadel/specs/src/projects/tunnel/enum/trophy.enum";
import { describe, expect, it } from "vitest";

import { describeTrophyWinner } from "./describeTrophyWinner";

const context = {
	teams: [
		{ id: 1, name: "Les Rouges" },
		{ id: 2, name: "Les Bleus" },
	],
	themes: [{ id: 10, name: "Cinéma" }],
};

describe("describeTrophyWinner.ts", () => {
	describe("Text of a trophy", () => {
		it("SHOULD name the theme and the victims WHEN the trophy has some", () => {
			expect(
				describeTrophyWinner(
					TrophyEnum.HEIST,
					{ teamId: 1, value: 8, outOf: null, themeId: 10, victimTeamIds: [2] },
					context,
				),
			).toBe("8 points volés d’un coup · Cinéma · victime : Les Bleus");
		});

		it("SHOULD compare the choice to the total WHEN the trophy rewards a temper", () => {
			expect(
				describeTrophyWinner(
					TrophyEnum.DAREDEVIL,
					{ teamId: 1, value: 4, outOf: 5, themeId: null, victimTeamIds: [] },
					context,
				),
			).toBe("a continué 4 fois sur 5");
		});
	});
});

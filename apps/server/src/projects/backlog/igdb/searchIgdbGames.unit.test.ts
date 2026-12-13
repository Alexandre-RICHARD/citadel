import { describe, expect, it, vi } from "vitest";

import { createFakeIgdb } from "../../../testUtils/unit/backlog/createFakeIgdb.ts";
import { igdbClient } from "./igdbClient.ts";
import { searchIgdbGames } from "./searchIgdbGames.ts";

// env.ts arrête le process sans .env : le client IGDB n'en a pas besoin ici, ses requêtes sont simulées
vi.mock("../../../configuration/env.ts", () => ({ env: {} }));

const SKYRIM = { id: 72, name: "The Elder Scrolls V: Skyrim", game_type: 0 };
const SKYRIM_SPECIAL = {
	id: 19457,
	name: "The Elder Scrolls V: Skyrim Special Edition",
	game_type: 9,
	parent_game: 72,
};
const DAWNGUARD = {
	id: 2208,
	name: "The Elder Scrolls V: Skyrim - Dawnguard",
	game_type: 1,
	parent_game: 72,
};
const MASS_EFFECT_TRILOGY = {
	id: 900,
	name: "Mass Effect Trilogy",
	game_type: 3,
};
const MASS_EFFECT_2 = {
	id: 902,
	name: "Mass Effect 2",
	game_type: 0,
	bundles: [900],
	first_release_date: 1264550400,
};
const MASS_EFFECT = {
	id: 901,
	name: "Mass Effect",
	game_type: 0,
	bundles: [900],
	first_release_date: 1195516800,
};

const HITMAN_3 = {
	id: 134595,
	name: "Hitman 3",
	game_type: 0,
	bundles: [233571],
};
const WORLD_OF_ASSASSINATION = {
	id: 233571,
	name: "Hitman World of Assassination",
	game_type: 3,
};
const WORLD_OF_ASSASSINATION_DLC = {
	id: 370132,
	name: "Hitman World of Assassination: Bruce Lee",
	game_type: 1,
	parent_game: 233571,
};

function mockIgdb(
	entries: Record<string, unknown>[],
	results: Record<string, unknown>[],
) {
	return vi
		.spyOn(igdbClient, "request")
		.mockImplementation(createFakeIgdb(entries as never, results as never));
}

describe("searchIgdbGames.ts", () => {
	describe("base games", () => {
		it("SHOULD lead a version and a DLC to their game, which takes the place of the best ranked one", async () => {
			// Arrange
			mockIgdb([SKYRIM], [SKYRIM_SPECIAL, DAWNGUARD, SKYRIM]);

			// Act
			const { hits } = await searchIgdbGames("skyrim", 1);

			// Assert
			expect(hits).toStrictEqual([{ game: SKYRIM, matchedName: null }]);
		});

		it("SHOULD name the entry that found the game WHEN the game was not found itself", async () => {
			// Arrange
			mockIgdb([SKYRIM], [DAWNGUARD]);

			// Act
			const { hits } = await searchIgdbGames("dawnguard", 1);

			// Assert
			expect(hits).toStrictEqual([
				{
					game: SKYRIM,
					matchedName: "The Elder Scrolls V: Skyrim - Dawnguard",
				},
			]);
		});

		it("SHOULD give the games of a bundle in release order, after the games found directly", async () => {
			// Arrange
			mockIgdb([MASS_EFFECT, MASS_EFFECT_2], [MASS_EFFECT_TRILOGY, SKYRIM]);

			// Act
			const { hits } = await searchIgdbGames("mass effect", 1);

			// Assert
			expect(hits.map(({ game }) => game.id)).toStrictEqual([72, 901, 902]);
			expect(hits[1]?.matchedName).toBe("Mass Effect Trilogy");
		});

		it("SHOULD give a bundle played as one game itself, and lead its DLC to it", async () => {
			// Arrange
			mockIgdb(
				[HITMAN_3, WORLD_OF_ASSASSINATION],
				[WORLD_OF_ASSASSINATION_DLC, WORLD_OF_ASSASSINATION],
			);

			// Act
			const { hits } = await searchIgdbGames("world of assassination", 1);

			// Assert
			expect(hits).toStrictEqual([
				{ game: WORLD_OF_ASSASSINATION, matchedName: null },
			]);
		});
	});

	describe("pages", () => {
		const manyGames = Array.from({ length: 25 }, (_, index) => ({
			id: 1000 + index,
			name: `Game ${index}`,
			game_type: 0,
		}));

		it("SHOULD give the first 20 games and say there are more WHEN more games were found", async () => {
			// Arrange
			mockIgdb([], manyGames);

			// Act
			const { hits, hasMore } = await searchIgdbGames("game", 1);

			// Assert
			expect(hits.map(({ game }) => game.id)).toStrictEqual(
				manyGames.slice(0, 20).map(({ id }) => id),
			);
			expect(hasMore).toBe(true);
		});

		it("SHOULD give the games after the first 20 WHEN the second page is asked", async () => {
			// Arrange
			mockIgdb([], manyGames);

			// Act
			const { hits, hasMore } = await searchIgdbGames("game", 2);

			// Assert
			expect(hits.map(({ game }) => game.id)).toStrictEqual(
				manyGames.slice(20).map(({ id }) => id),
			);
			expect(hasMore).toBe(false);
		});

		it("SHOULD say there are more WHEN IGDB filled the whole read, which may hold other games", async () => {
			// Arrange
			mockIgdb(
				[],
				Array.from({ length: 50 }, (_, index) => ({
					id: 2000 + index,
					name: `Game ${index}`,
					game_type: 0,
				})),
			);

			// Act
			const { hits, hasMore } = await searchIgdbGames("game", 1);

			// Assert
			expect(hits).toHaveLength(20);
			expect(hasMore).toBe(true);
		});

		it("SHOULD read more entries from IGDB for each page", async () => {
			// Arrange
			const requestSpy = mockIgdb([], []);

			// Act
			await searchIgdbGames("cars", 3);

			// Assert
			const searchBody = requestSpy.mock.calls
				.map(([, body]) => body)
				.findLast((body) => body.startsWith("search"));
			expect(searchBody).toContain("limit 150;");
		});
	});

	describe("requests", () => {
		it("SHOULD exclude mods from the search and escape the quotes of the query", async () => {
			// Arrange
			const requestSpy = mockIgdb([], []);

			// Act
			await searchIgdbGames('the "best" game', 1);

			// Assert
			const searchBody = requestSpy.mock.calls
				.map(([, body]) => body)
				.findLast((body) => body.startsWith("search"));
			expect(searchBody).toContain('search "the \\"best\\" game";');
			expect(searchBody).toContain("where game_type = (0,1,2,3,8,9,10,11);");
		});
	});
});

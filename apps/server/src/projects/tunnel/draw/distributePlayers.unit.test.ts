import { describe, expect, it } from "vitest";

import { distributePlayers } from "./distributePlayers.ts";

const PLAYERS = ["Ana", "Bob", "Cid", "Dan", "Eve", "Fox", "Gus"];

describe("distributePlayers.ts", () => {
	describe("team sizes", () => {
		it("SHOULD keep sizes within one player of each other WHEN players do not divide evenly", () => {
			// Act
			const teams = distributePlayers(PLAYERS, 3);

			// Assert
			expect(teams.map((team) => team.length).sort()).toEqual([2, 2, 3]);
		});

		it("SHOULD place every player exactly once WHEN players are distributed", () => {
			const teams = distributePlayers(PLAYERS, 2);

			expect(teams.flat().sort()).toEqual([...PLAYERS].sort());
		});

		it("SHOULD leave empty teams WHEN there are fewer players than teams", () => {
			const teams = distributePlayers(["Ana"], 3);

			expect(teams).toEqual([["Ana"], [], []]);
		});
	});

	describe("randomness", () => {
		it("SHOULD follow the shuffle WHEN the random source is fixed", () => {
			const teams = distributePlayers(["Ana", "Bob", "Cid", "Dan"], 2, () => 0);

			expect(teams).toEqual([
				["Bob", "Dan"],
				["Cid", "Ana"],
			]);
		});
	});
});

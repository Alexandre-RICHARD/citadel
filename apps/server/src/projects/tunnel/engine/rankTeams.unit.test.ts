import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { describe, expect, it } from "vitest";

import { buildGameAggregate } from "../../../testUtils/unit/tunnel/buildGameAggregate.ts";
import { playGameActions } from "../../../testUtils/unit/tunnel/playGameActions.ts";
import { rankTeams } from "./rankTeams.ts";
import { replayGame } from "./replayGame.ts";

describe("rankTeams.ts", () => {
	describe("Ranking", () => {
		it("SHOULD share a rank and skip the next one WHEN two teams are tied", () => {
			// Arrange
			const game = playGameActions(
				buildGameAggregate({ themes: [[1]], teamCount: 3 }),
				[
					{
						type: GameActionEnum.ADJUST_SCORE,
						teamId: 2,
						points: 3,
						reason: "a",
					},
					{
						type: GameActionEnum.ADJUST_SCORE,
						teamId: 3,
						points: 3,
						reason: "b",
					},
				],
			);

			// Act
			const ranking = rankTeams(replayGame(game), game.teams);

			// Assert
			expect(
				ranking.map(({ team, rank, score }) => ({ id: team.id, rank, score })),
			).toEqual([
				{ id: 2, rank: 1, score: 3 },
				{ id: 3, rank: 1, score: 3 },
				{ id: 1, rank: 3, score: 0 },
			]);
		});
	});
});

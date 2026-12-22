import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { describe, expect, it } from "vitest";

import { buildGameAggregate } from "../../../testUtils/unit/tunnel/buildGameAggregate.ts";
import { playGameActions } from "../../../testUtils/unit/tunnel/playGameActions.ts";
import { findStoredStatus } from "./findStoredStatus.ts";
import { replayGame } from "./replayGame.ts";

describe("findStoredStatus.ts", () => {
	describe("Status written to the database", () => {
		it("SHOULD keep the locked status WHEN free play is running", () => {
			// Arrange
			const game = playGameActions(
				buildGameAggregate({ themes: [[1, 2]], teamCount: 2 }),
				[
					{ type: GameActionEnum.FINISH_GAME },
					{ type: GameActionEnum.LOCK_RESULT },
					{ type: GameActionEnum.START_FREE_PLAY },
				],
			);

			// Act
			const status = findStoredStatus(replayGame(game));

			// Assert
			expect(status).toBe(GameStatusEnum.LOCKED);
		});

		it("SHOULD return the engine status WHEN the game is played normally", () => {
			// Arrange
			const game = buildGameAggregate({ themes: [[1]], teamCount: 2 });

			// Act
			const status = findStoredStatus(replayGame(game));

			// Assert
			expect(status).toBe(GameStatusEnum.RUNNING);
		});
	});
});

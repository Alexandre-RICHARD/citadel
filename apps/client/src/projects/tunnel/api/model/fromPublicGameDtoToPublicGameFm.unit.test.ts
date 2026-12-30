import type { PublicGameDto } from "@citadel/specs/src/projects/tunnel/dto/public/publicGameDto.type";
import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { describe, expect, it } from "vitest";

import { fromPublicGameDtoToPublicGameFm } from "./fromPublicGameDtoToPublicGameFm";

const SERVER_NOW = "2026-12-31T22:00:10.000Z";

function buildGame(scene: PublicGameDto["scene"]): PublicGameDto {
	return {
		name: "Nouvel an",
		code: "ABCD2345",
		status: GameStatusEnum.RUNNING,
		freePlay: false,
		timerEnabled: true,
		isTest: false,
		isDrawn: true,
		themes: [],
		teams: [],
		activeTeamId: 1,
		nextTier: { percent: 60, target: 12 },
		scene,
		stats: null,
		serverNow: SERVER_NOW,
	};
}

describe("fromPublicGameDtoToPublicGameFm.ts", () => {
	describe("question timer", () => {
		it("SHOULD give the local end of the timer WHEN a question is shown", () => {
			const game = buildGame({
				type: SceneEnum.QUESTION,
				themeId: 1,
				teamId: 1,
				difficulty: DifficultyEnum.EASY,
				attempt: 1,
				points: 1,
				pointsAtStake: 1,
				statement: "?",
				timer: {
					endsAt: "2026-12-31T22:00:25.000Z",
					durationSeconds: 20,
					pausedRemainingMs: null,
				},
			});

			const fm = fromPublicGameDtoToPublicGameFm(game, Date.parse(SERVER_NOW));

			expect(fm.scene).toMatchObject({
				timer: {
					durationSeconds: 20,
					endsAtMs: Date.parse("2026-12-31T22:00:25.000Z"),
				},
			});
		});

		it("SHOULD keep the scene as is WHEN it is not a question", () => {
			const fm = fromPublicGameDtoToPublicGameFm(
				buildGame({ type: SceneEnum.BOARD }),
			);

			expect(fm.scene).toEqual({ type: SceneEnum.BOARD });
			expect(fm).not.toHaveProperty("serverNow");
		});
	});
});

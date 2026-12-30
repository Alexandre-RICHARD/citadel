import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";
import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum";
import { describe, expect, it } from "vitest";

import { fromHostGameDtoToHostGameFm } from "./fromHostGameDtoToHostGameFm";

const SERVER_NOW = "2026-12-31T22:00:10.000Z";

function buildGame(overrides: Partial<HostGameDto>): HostGameDto {
	return {
		id: 1,
		name: "Nouvel an",
		code: "ABCD2345",
		recapToken: "x".repeat(24),
		status: GameStatusEnum.RUNNING,
		freePlay: false,
		settings: {
			timerEnabled: true,
			maxQuestionsPerTheme: 10,
			excludeUsedQuestions: true,
			isTest: false,
			firstTierPercent: 60,
		},
		drawnAt: SERVER_NOW,
		startedAt: "2026-12-31T21:00:10.000Z",
		themes: [],
		teams: [],
		play: null,
		tiers: null,
		lastSeq: 3,
		undoable: null,
		scene: SceneEnum.BOARD,
		isPlaySceneCovered: false,
		turnEnd: null,
		viewerCount: 0,
		cheatAttemptCount: 0,
		stats: null,
		serverNow: SERVER_NOW,
		...overrides,
	};
}

describe("fromHostGameDtoToHostGameFm.ts", () => {
	describe("local times", () => {
		it("SHOULD bring the timer, start and undo times to the screen clock WHEN the clocks differ by 2 s", () => {
			const game = buildGame({
				play: {
					phase: TurnPhaseEnum.QUESTION_SHOWN,
					activeTeamId: 1,
					themeId: 1,
					questionId: 1,
					timer: {
						endsAt: "2026-12-31T22:00:38.000Z",
						durationSeconds: 30,
						pausedRemainingMs: null,
					},
					wrongForbidden: false,
					successCount: 0,
					turnNumber: 1,
				},
				undoable: {
					type: GameEventTypeEnum.THEME_CHOSEN,
					expiresAt: "2026-12-31T22:00:15.000Z",
				},
			});
			const receivedAtMs = Date.parse(SERVER_NOW) - 2000;

			const fm = fromHostGameDtoToHostGameFm(game, receivedAtMs);

			expect(fm.play?.timer?.endsAtMs).toBe(
				Date.parse("2026-12-31T22:00:36.000Z"),
			);
			expect(fm.startedAtMs).toBe(Date.parse("2026-12-31T21:00:08.000Z"));
			expect(fm.undoable?.expiresAtMs).toBe(
				Date.parse("2026-12-31T22:00:13.000Z"),
			);
		});

		it("SHOULD keep play and undoable empty WHEN the game is a draft", () => {
			const fm = fromHostGameDtoToHostGameFm(
				buildGame({ status: GameStatusEnum.DRAFT }),
			);

			expect(fm.play).toBeNull();
			expect(fm.undoable).toBeNull();
		});
	});
});

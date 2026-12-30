import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { describe, expect, it } from "vitest";

import { buildGameAggregate } from "../../../testUtils/unit/tunnel/buildGameAggregate.ts";
import { playGameActions } from "../../../testUtils/unit/tunnel/playGameActions.ts";
import type { GameActionBean } from "../bean/game/gameActionBean.type.ts";
import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import { decideAction } from "./decideAction.ts";
import { replayGame } from "./replayGame.ts";

const NOW = new Date("2026-12-31T22:00:00Z");

function decide(game: GameAggregateBean, action: GameActionBean) {
	return decideAction(game, replayGame(game), action, NOW);
}

function expectNotAllowed(act: () => unknown): void {
	expect(act).toThrow(
		expect.objectContaining({
			code: TunnelErrorCodeEnum.ACTION_NOT_ALLOWED,
		}) as Error,
	);
}

function startedGame(): GameAggregateBean {
	return buildGameAggregate({ themes: [[1, 4], [2]], teamCount: 2 });
}

function questionShown(game: GameAggregateBean): GameAggregateBean {
	return playGameActions(
		game,
		[
			{ type: GameActionEnum.CHOOSE_THEME, gameThemeId: 100 },
			{ type: GameActionEnum.SHOW_QUESTION },
		],
		NOW,
	);
}

describe("decideAction.ts", () => {
	describe("turn order", () => {
		it("SHOULD refuse WHEN the host judges before any question is shown", () => {
			expectNotAllowed(() =>
				decide(startedGame(), {
					type: GameActionEnum.JUDGE,
					verdict: VerdictEnum.CORRECT,
				}),
			);
		});

		it("SHOULD refuse WHEN the chosen theme does not belong to the game", () => {
			expectNotAllowed(() =>
				decide(startedGame(), {
					type: GameActionEnum.CHOOSE_THEME,
					gameThemeId: 999,
				}),
			);
		});

		it("SHOULD refuse WHEN the chosen theme is already completed", () => {
			const game = playGameActions(
				startedGame(),
				[
					{ type: GameActionEnum.CHOOSE_THEME, gameThemeId: 200 },
					{ type: GameActionEnum.SHOW_QUESTION },
					{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.CORRECT },
				],
				NOW,
			);

			expectNotAllowed(() =>
				decide(game, { type: GameActionEnum.CHOOSE_THEME, gameThemeId: 200 }),
			);
		});

		it("SHOULD name the active team, never one from the request, WHEN a theme is chosen", () => {
			expect(
				decide(startedGame(), {
					type: GameActionEnum.CHOOSE_THEME,
					gameThemeId: 100,
				}),
			).toEqual({
				type: GameEventTypeEnum.THEME_CHOSEN,
				payload: { teamId: 1, themeId: 100 },
			});
		});
	});

	describe("judgement", () => {
		it.each([
			{ verdict: VerdictEnum.CORRECT, points: 1 },
			{ verdict: VerdictEnum.BONUS, points: 2 },
			{ verdict: VerdictEnum.WRONG, points: 0 },
		])(
			"SHOULD award $points points WHEN an easy question is judged $verdict",
			({ verdict, points }) => {
				expect(
					decide(questionShown(startedGame()), {
						type: GameActionEnum.JUDGE,
						verdict,
					}),
				).toMatchObject({ payload: { questionId: 101, verdict, points } });
			},
		);

		it("SHOULD refuse a wrong verdict WHEN a revealed right answer has just been undone", () => {
			const game = playGameActions(
				questionShown(startedGame()),
				[
					{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.CORRECT },
					{ type: GameActionEnum.UNDO },
				],
				NOW,
			);

			expectNotAllowed(() =>
				decide(game, {
					type: GameActionEnum.JUDGE,
					verdict: VerdictEnum.WRONG,
				}),
			);
		});
	});

	describe("game status", () => {
		it("SHOULD refuse the board WHEN the game is still a draft", () => {
			const draft = buildGameAggregate({
				status: GameStatusEnum.DRAFT,
				themes: [[1]],
				teamCount: 2,
			});

			expectNotAllowed(() =>
				decide(draft, {
					type: GameActionEnum.SHOW_SCENE,
					scene: SceneEnum.BOARD,
				}),
			);
		});

		it("SHOULD refuse to lock the result WHEN the game is still running", () => {
			expectNotAllowed(() =>
				decide(startedGame(), { type: GameActionEnum.LOCK_RESULT }),
			);
		});

		it("SHOULD refuse any action WHEN the game is closed", () => {
			const closed = buildGameAggregate({
				status: GameStatusEnum.CLOSED,
				themes: [[1]],
				teamCount: 2,
			});

			expectNotAllowed(() =>
				decide(closed, {
					type: GameActionEnum.SHOW_SCENE,
					scene: SceneEnum.RULES,
				}),
			);
		});
	});
	describe("flow controls", () => {
		it("SHOULD pick the replacement from the reserve WHEN the shown question is cancelled", () => {
			const game = questionShown(
				buildGameAggregate({
					themes: [[1, 4]],
					reserves: [[4, 1]],
					teamCount: 2,
				}),
			);

			expect(decide(game, { type: GameActionEnum.CANCEL_QUESTION })).toEqual({
				type: GameEventTypeEnum.QUESTION_CANCELLED,
				payload: {
					teamId: 1,
					themeId: 100,
					questionId: 101,
					replacementId: 152,
				},
			});
		});

		it("SHOULD refuse WHEN no question is on screen to be cancelled", () => {
			expectNotAllowed(() =>
				decide(startedGame(), { type: GameActionEnum.CANCEL_QUESTION }),
			);
		});

		it("SHOULD refuse WHEN the active team is paused in the middle of its turn", () => {
			expectNotAllowed(() =>
				decide(questionShown(startedGame()), {
					type: GameActionEnum.PAUSE_TEAM,
					teamId: 1,
				}),
			);
		});

		it("SHOULD refuse WHEN pausing a team would leave no team to play", () => {
			const game = playGameActions(
				startedGame(),
				[{ type: GameActionEnum.PAUSE_TEAM, teamId: 2 }],
				NOW,
			);

			expectNotAllowed(() =>
				decide(game, { type: GameActionEnum.PAUSE_TEAM, teamId: 1 }),
			);
		});

		it("SHOULD refuse WHEN the timer is touched while the timer is disabled", () => {
			const base = startedGame();
			const game = questionShown({
				...base,
				game: {
					...base.game,
					settings: { ...base.game.settings, timerEnabled: false },
				},
			});

			expectNotAllowed(() =>
				decide(game, { type: GameActionEnum.PAUSE_TIMER }),
			);
		});

		it("SHOULD refuse WHEN the game is paused while a question is on screen", () => {
			expectNotAllowed(() =>
				decide(questionShown(startedGame()), {
					type: GameActionEnum.PAUSE_GAME,
				}),
			);
		});

		it("SHOULD refuse WHEN the host continues without any tier reached", () => {
			expectNotAllowed(() =>
				decide(startedGame(), { type: GameActionEnum.CONTINUE_TIER }),
			);
		});

		it("SHOULD refuse to go back to the game WHEN no scene covers it", () => {
			expectNotAllowed(() =>
				decide(questionShown(startedGame()), {
					type: GameActionEnum.SHOW_SCENE,
					scene: null,
				}),
			);
		});

		it("SHOULD refuse the tier menu WHEN no tier is reached", () => {
			expectNotAllowed(() =>
				decide(startedGame(), {
					type: GameActionEnum.SHOW_SCENE,
					scene: SceneEnum.TIER_REACHED,
				}),
			);
		});
	});

	describe("free play and closure", () => {
		function lockedGame(): GameAggregateBean {
			return playGameActions(startedGame(), [
				{ type: GameActionEnum.FINISH_GAME },
				{ type: GameActionEnum.LOCK_RESULT },
			]);
		}

		it("SHOULD refuse free play WHEN the result is not locked yet", () => {
			expectNotAllowed(() =>
				decide(startedGame(), { type: GameActionEnum.START_FREE_PLAY }),
			);
		});

		it("SHOULD refuse free play WHEN it was already opened", () => {
			// Arrange
			const game = playGameActions(lockedGame(), [
				{ type: GameActionEnum.START_FREE_PLAY },
				{ type: GameActionEnum.FINISH_GAME },
			]);

			// Act & Assert
			expectNotAllowed(() =>
				decide(game, { type: GameActionEnum.START_FREE_PLAY }),
			);
		});

		it("SHOULD refuse a score adjustment WHEN free play is running", () => {
			// Arrange
			const game = playGameActions(lockedGame(), [
				{ type: GameActionEnum.START_FREE_PLAY },
			]);

			// Act & Assert
			expectNotAllowed(() =>
				decide(game, {
					type: GameActionEnum.ADJUST_SCORE,
					teamId: 1,
					points: 2,
					reason: "bonus",
				}),
			);
		});

		it("SHOULD refuse the closure WHEN free play is running", () => {
			// Arrange
			const game = playGameActions(lockedGame(), [
				{ type: GameActionEnum.START_FREE_PLAY },
			]);

			// Act & Assert
			expectNotAllowed(() => decide(game, { type: GameActionEnum.CLOSE_GAME }));
		});

		it("SHOULD close the game WHEN its result is locked", () => {
			// Act
			const event = decide(lockedGame(), { type: GameActionEnum.CLOSE_GAME });

			// Assert
			expect(event).toEqual({
				type: GameEventTypeEnum.GAME_CLOSED,
				payload: {},
			});
		});
	});
});

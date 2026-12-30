import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";
import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";
import { describe, expect, it } from "vitest";

import { buildGameAggregate } from "../../../testUtils/unit/tunnel/buildGameAggregate.ts";
import { playGameActions } from "../../../testUtils/unit/tunnel/playGameActions.ts";
import type { GameActionBean } from "../bean/game/gameActionBean.type.ts";
import { computeTeamScore } from "./computeTeamScore.ts";
import { computeThemePot } from "./computeThemePot.ts";
import { replayGame } from "./replayGame.ts";

const RED = 1;
const BLUE = 2;
const GREEN = 3;
const THEME_A = 100;
const THEME_B = 200;

function choose(gameThemeId: number): GameActionBean {
	return { type: GameActionEnum.CHOOSE_THEME, gameThemeId };
}
const show: GameActionBean = { type: GameActionEnum.SHOW_QUESTION };
function judge(verdict: VerdictEnum): GameActionBean {
	return { type: GameActionEnum.JUDGE, verdict };
}
const keepGoing: GameActionBean = { type: GameActionEnum.CONTINUE_STREAK };
const bank: GameActionBean = { type: GameActionEnum.BANK_STREAK };

// L'exemple du cahier des charges (§3) : thème A de 8 questions à 1, 1, 2, 2, 3, 3, 5 et 5 points
function buildExampleGame() {
	return buildGameAggregate({
		themes: [[1, 1, 2, 2, 3, 3, 4, 4], [1]],
		teamCount: 3,
	});
}

const redBanksTwoQuestions = [
	choose(THEME_A),
	show,
	judge(VerdictEnum.CORRECT),
	keepGoing,
	show,
	judge(VerdictEnum.CORRECT),
	bank,
];

const blueFailsOnQuestionSix = [
	choose(THEME_A),
	show,
	judge(VerdictEnum.CORRECT),
	keepGoing,
	show,
	judge(VerdictEnum.BONUS),
	keepGoing,
	show,
	judge(VerdictEnum.CORRECT),
	keepGoing,
	show,
	judge(VerdictEnum.WRONG),
];

describe("replayGame.ts", () => {
	describe("start", () => {
		it("SHOULD stay in the lobby without any turn WHEN the game is a draft", () => {
			const state = replayGame(
				buildGameAggregate({
					status: GameStatusEnum.DRAFT,
					themes: [[1]],
					teamCount: 2,
				}),
			);

			expect(state.status).toBe(GameStatusEnum.DRAFT);
			expect(state.phase).toBeNull();
			expect(state.scene).toEqual({ type: SceneEnum.LOBBY });
		});

		it("SHOULD give the first team the choice of a theme WHEN the game has just started", () => {
			const state = replayGame(buildExampleGame());

			expect(state.phase).toBe(TurnPhaseEnum.CHOOSING_THEME);
			expect(state.activeTeamId).toBe(RED);
			expect(state.scene).toEqual({ type: SceneEnum.BOARD });
		});
	});

	describe("streak and pot", () => {
		it("SHOULD keep the pot in the theme and pass the turn WHEN a team answers wrong", () => {
			const game = playGameActions(buildExampleGame(), [
				...redBanksTwoQuestions,
				...blueFailsOnQuestionSix,
			]);
			const state = replayGame(game);

			expect(
				computeThemePot(
					state.themeQuestions.get(THEME_A) ?? [],
					state.questions,
				),
			).toBe(8);
			expect(state.questions.get(106)?.state).toBe(QuestionStateEnum.TO_PLAY);
			expect(state.activeTeamId).toBe(GREEN);
			expect(state.scene).toEqual({
				type: SceneEnum.WRONG_ANSWER,
				themeId: THEME_A,
				teamId: BLUE,
				questionId: 106,
			});
		});

		it("SHOULD ask the failed question again as a second attempt WHEN the next team picks the same theme", () => {
			const game = playGameActions(buildExampleGame(), [
				...redBanksTwoQuestions,
				...blueFailsOnQuestionSix,
				choose(THEME_A),
			]);
			const state = replayGame(game);

			expect(state.turnQuestionId).toBe(106);
			expect(state.questions.get(106)?.attemptCount).toBe(1);
		});

		it("SHOULD give the whole pot to the team that banks, and report the stolen points, WHEN it recovers another team's streak", () => {
			const game = playGameActions(buildExampleGame(), [
				...redBanksTwoQuestions,
				...blueFailsOnQuestionSix,
				choose(THEME_A),
				show,
				judge(VerdictEnum.CORRECT),
				bank,
			]);
			const state = replayGame(game);

			expect(computeTeamScore(state, RED)).toBe(2);
			expect(computeTeamScore(state, BLUE)).toBe(0);
			expect(computeTeamScore(state, GREEN)).toBe(11);
			expect(state.scene).toEqual({
				type: SceneEnum.BANKED,
				themeId: THEME_A,
				teamId: GREEN,
				bank: { points: 11, stolen: [{ teamId: BLUE, points: 8 }] },
			});
			expect(state.activeTeamId).toBe(RED);
		});

		it("SHOULD let the team decide WHEN it answers right and questions remain", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					show,
					judge(VerdictEnum.BONUS),
				]),
			);

			expect(state.phase).toBe(TurnPhaseEnum.DECIDING);
			expect(state.questions.get(101)?.pointsAwarded).toBe(2);
			expect(state.scene).toMatchObject({
				type: SceneEnum.CORRECT_ANSWER,
				nextQuestionId: 102,
				bank: null,
			});
		});
	});

	describe("end of a theme", () => {
		it("SHOULD bank the pot and pass the turn WHEN the last question of a theme is answered right", () => {
			const game = playGameActions(buildExampleGame(), [
				choose(THEME_B),
				show,
				judge(VerdictEnum.CORRECT),
			]);
			const state = replayGame(game);

			expect(computeTeamScore(state, RED)).toBe(1);
			expect(state.activeTeamId).toBe(BLUE);
			expect(state.scene).toMatchObject({
				type: SceneEnum.CORRECT_ANSWER,
				nextQuestionId: null,
				bank: { points: 1, stolen: [] },
			});
		});

		it("SHOULD finish the game WHEN no question is left to play", () => {
			const state = replayGame(
				playGameActions(buildGameAggregate({ themes: [[1]], teamCount: 2 }), [
					choose(THEME_A),
					show,
					judge(VerdictEnum.CORRECT),
				]),
			);

			expect(state.status).toBe(GameStatusEnum.FINISHED);
			expect(state.phase).toBe(TurnPhaseEnum.OVER);
			expect(state.activeTeamId).toBeNull();
		});
	});

	describe("undo", () => {
		it("SHOULD ignore an undone judgement WHEN replaying the log", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					show,
					judge(VerdictEnum.WRONG),
					{ type: GameActionEnum.UNDO },
				]),
			);

			expect(state.phase).toBe(TurnPhaseEnum.QUESTION_SHOWN);
			expect(state.activeTeamId).toBe(RED);
			expect(state.wrongForbidden).toBe(false);
		});

		it("SHOULD forbid judging wrong WHEN a right answer, already revealed, has been undone", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					show,
					judge(VerdictEnum.CORRECT),
					{ type: GameActionEnum.UNDO },
				]),
			);

			expect(state.phase).toBe(TurnPhaseEnum.QUESTION_SHOWN);
			expect(state.questions.get(101)?.state).toBe(QuestionStateEnum.TO_PLAY);
			expect(state.wrongForbidden).toBe(true);
		});
	});

	describe("adjustments and result", () => {
		it("SHOULD add the adjustment to the score and show the ranking WHEN the host adjusts points", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					{
						type: GameActionEnum.ADJUST_SCORE,
						teamId: BLUE,
						points: -3,
						reason: "fair-play",
					},
				]),
			);

			expect(computeTeamScore(state, BLUE)).toBe(-3);
			expect(state.adjustments.get(BLUE)).toEqual([
				{ points: -3, reason: "fair-play" },
			]);
			expect(state.scene).toEqual({ type: SceneEnum.RANKING });
		});

		it("SHOULD lock the result with every leading team WHEN teams are tied", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					{ type: GameActionEnum.FINISH_GAME },
					{ type: GameActionEnum.LOCK_RESULT },
				]),
			);

			expect(state.status).toBe(GameStatusEnum.LOCKED);
			expect(state.scene).toEqual({
				type: SceneEnum.VICTORY,
				winnerTeamIds: [RED, BLUE, GREEN],
			});
		});
	});
	describe("question cancellation", () => {
		const cancel: GameActionBean = { type: GameActionEnum.CANCEL_QUESTION };
		const withdraw: GameActionBean = { type: GameActionEnum.WITHDRAW };

		it("SHOULD put the closest reserve question in its place and let the team choose WHEN the shown question is cancelled", () => {
			const game = playGameActions(
				buildGameAggregate({
					themes: [[1, 2, 3]],
					reserves: [[4, 2]],
					teamCount: 2,
				}),
				[choose(THEME_A), show, cancel],
			);
			const state = replayGame(game);

			expect(state.themeQuestions.get(THEME_A)?.map(({ id }) => id)).toEqual([
				152, 102, 103,
			]);
			expect(state.reserves.get(THEME_A)?.map(({ id }) => id)).toEqual([151]);
			expect(state.phase).toBe(TurnPhaseEnum.REPLACEMENT_CHOICE);
			expect(state.activeTeamId).toBe(RED);
			expect(state.scene).toEqual({
				type: SceneEnum.QUESTION_CANCELLED,
				themeId: THEME_A,
				teamId: RED,
				nextQuestionId: 152,
			});
		});

		it("SHOULD present the replacement WHEN the team plays on after a cancellation", () => {
			const state = replayGame(
				playGameActions(
					buildGameAggregate({
						themes: [[1, 2]],
						reserves: [[1]],
						teamCount: 2,
					}),
					[
						choose(THEME_A),
						show,
						cancel,
						{ type: GameActionEnum.PLAY_REPLACEMENT },
					],
				),
			);

			expect(state.phase).toBe(TurnPhaseEnum.THEME_CHOSEN);
			expect(state.turnQuestionId).toBe(151);
		});

		it("SHOULD take the points out of the pot WHEN a question the team had answered is cancelled", () => {
			const state = replayGame(
				playGameActions(
					buildGameAggregate({
						themes: [[1, 2]],
						reserves: [[1]],
						teamCount: 2,
					}),
					[choose(THEME_A), show, judge(VerdictEnum.CORRECT), cancel],
				),
			);

			expect(state.successCount).toBe(0);
			expect(
				computeThemePot(
					state.themeQuestions.get(THEME_A) ?? [],
					state.questions,
				),
			).toBe(0);
			expect(state.questions.get(101)?.state).toBe(QuestionStateEnum.TO_PLAY);
		});

		it("SHOULD end the turn without points WHEN the team withdraws before any right answer", () => {
			const state = replayGame(
				playGameActions(
					buildGameAggregate({
						themes: [[1, 2]],
						reserves: [[1]],
						teamCount: 2,
					}),
					[choose(THEME_A), show, cancel, withdraw],
				),
			);

			expect(computeTeamScore(state, RED)).toBe(0);
			expect(state.activeTeamId).toBe(BLUE);
			expect(state.scene).toEqual({ type: SceneEnum.BOARD });
		});

		it("SHOULD bank the pot WHEN the team withdraws after a right answer", () => {
			const state = replayGame(
				playGameActions(
					buildGameAggregate({
						themes: [[1, 1, 1]],
						reserves: [[1]],
						teamCount: 2,
					}),
					[
						choose(THEME_A),
						show,
						judge(VerdictEnum.CORRECT),
						keepGoing,
						show,
						cancel,
						withdraw,
					],
				),
			);

			expect(computeTeamScore(state, RED)).toBe(1);
			expect(state.activeTeamId).toBe(BLUE);
			expect(state.scene).toMatchObject({
				type: SceneEnum.BANKED,
				teamId: RED,
			});
		});

		it("SHOULD bank what is pending and end the game WHEN the last question is cancelled with an empty reserve", () => {
			const state = replayGame(
				playGameActions(
					buildGameAggregate({ themes: [[1, 1]], teamCount: 2 }),
					[
						choose(THEME_A),
						show,
						judge(VerdictEnum.CORRECT),
						keepGoing,
						show,
						cancel,
					],
				),
			);

			expect(state.themeQuestions.get(THEME_A)?.map(({ id }) => id)).toEqual([
				101,
			]);
			expect(computeTeamScore(state, RED)).toBe(1);
			expect(state.status).toBe(GameStatusEnum.FINISHED);
		});

		it("SHOULD bring the question back WHEN the cancellation is undone", () => {
			const state = replayGame(
				playGameActions(
					buildGameAggregate({
						themes: [[1, 2]],
						reserves: [[1]],
						teamCount: 2,
					}),
					[choose(THEME_A), show, cancel, { type: GameActionEnum.UNDO }],
				),
			);

			expect(state.phase).toBe(TurnPhaseEnum.QUESTION_SHOWN);
			expect(state.themeQuestions.get(THEME_A)?.map(({ id }) => id)).toEqual([
				101, 102,
			]);
			expect(state.reserves.get(THEME_A)?.map(({ id }) => id)).toEqual([151]);
		});
	});

	describe("turns and paused teams", () => {
		const pass: GameActionBean = { type: GameActionEnum.PASS_TURN };
		function pauseTeam(teamId: number): GameActionBean {
			return { type: GameActionEnum.PAUSE_TEAM, teamId };
		}

		it("SHOULD give the turn to the next team WHEN the active team passes", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [choose(THEME_A), show, pass]),
			);

			expect(state.activeTeamId).toBe(BLUE);
			expect(state.phase).toBe(TurnPhaseEnum.CHOOSING_THEME);
			expect(state.questions.get(101)?.attemptCount).toBe(1);
			expect(state.scene).toEqual({ type: SceneEnum.BOARD });
		});

		it("SHOULD skip a paused team WHEN the turn passes", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [pauseTeam(BLUE), pass]),
			);

			expect(state.activeTeamId).toBe(GREEN);
		});

		it("SHOULD hand over to the next team WHEN the team about to choose is paused", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [pauseTeam(RED)]),
			);

			expect(state.activeTeamId).toBe(BLUE);
			expect(state.pausedTeamIds).toEqual(new Set([RED]));
		});

		it("SHOULD play again WHEN a paused team is resumed", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					pauseTeam(BLUE),
					{ type: GameActionEnum.RESUME_TEAM, teamId: BLUE },
					pass,
				]),
			);

			expect(state.activeTeamId).toBe(BLUE);
		});
	});

	describe("timer", () => {
		it("SHOULD count the pause and the added time WHEN the host pauses, resumes and extends the timer", () => {
			const shownAt = new Date("2026-12-31T22:00:00Z");
			function at(seconds: number): Date {
				return new Date(shownAt.getTime() + seconds * 1000);
			}
			let game = playGameActions(
				buildExampleGame(),
				[choose(THEME_A), show],
				shownAt,
			);
			game = playGameActions(
				game,
				[{ type: GameActionEnum.PAUSE_TIMER }],
				at(5),
			);
			game = playGameActions(
				game,
				[{ type: GameActionEnum.RESUME_TIMER }],
				at(15),
			);
			game = playGameActions(
				game,
				[{ type: GameActionEnum.EXTEND_TIMER, seconds: 30 }],
				at(20),
			);

			expect(replayGame(game).timer).toEqual({
				shownAt,
				durationSeconds: game.themes[0]?.questions[0]?.timerSeconds,
				pausedAt: null,
				pausedMs: 10_000,
				extraSeconds: 30,
			});
		});
	});

	describe("covered scene", () => {
		function showScene(
			scene:
				| SceneEnum.RULES
				| SceneEnum.RANKING
				| SceneEnum.BOARD
				| SceneEnum.TIER_REACHED
				| null,
		): GameActionBean {
			return { type: GameActionEnum.SHOW_SCENE, scene };
		}
		const questionScene = {
			type: SceneEnum.QUESTION,
			themeId: THEME_A,
			teamId: RED,
			questionId: 101,
		};

		it("SHOULD bring the question back WHEN the host leaves the rules and the ranking", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					show,
					showScene(SceneEnum.RULES),
					showScene(SceneEnum.RANKING),
					showScene(null),
				]),
			);

			expect(state.scene).toEqual(questionScene);
			expect(state.coveredScene).toBeNull();
		});

		it("SHOULD forget the covered question WHEN the game moves on", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					show,
					showScene(SceneEnum.RULES),
					judge(VerdictEnum.CORRECT),
				]),
			);

			expect(state.scene.type).toBe(SceneEnum.CORRECT_ANSWER);
			expect(state.coveredScene).toBeNull();
		});

		it("SHOULD keep the result to go back to WHEN the rules cover a finished turn", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					show,
					judge(VerdictEnum.WRONG),
					showScene(SceneEnum.RULES),
				]),
			);

			expect(state.coveredScene?.type).toBe(SceneEnum.WRONG_ANSWER);
		});

		it("SHOULD move on for good WHEN the board follows the rules after a finished turn", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					show,
					judge(VerdictEnum.WRONG),
					showScene(SceneEnum.RULES),
					showScene(SceneEnum.BOARD),
				]),
			);

			expect(state.scene.type).toBe(SceneEnum.BOARD);
			expect(state.coveredScene).toBeNull();
		});

		it("SHOULD keep the question to go back to WHEN points are adjusted while it is shown", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					show,
					{
						type: GameActionEnum.ADJUST_SCORE,
						teamId: RED,
						points: -1,
						reason: "Test",
					},
				]),
			);

			expect(state.scene.type).toBe(SceneEnum.RANKING);
			expect(state.coveredScene?.type).toBe(SceneEnum.QUESTION);
		});

		it("SHOULD bring the question back after the tier WHEN an adjustment reaches it while the question is shown", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					show,
					{
						type: GameActionEnum.ADJUST_SCORE,
						teamId: RED,
						points: 50,
						reason: "Test",
					},
					showScene(SceneEnum.TIER_REACHED),
					{ type: GameActionEnum.CONTINUE_TIER },
				]),
			);

			expect(state.scene.type).toBe(SceneEnum.QUESTION);
		});

		it("SHOULD keep nothing to go back to WHEN the board follows a finished turn", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					show,
					judge(VerdictEnum.WRONG),
					showScene(SceneEnum.BOARD),
				]),
			);

			expect(state.coveredScene).toBeNull();
		});

		it("SHOULD resume on the game scene WHEN the game was paused over the rules", () => {
			const state = replayGame(
				playGameActions(buildExampleGame(), [
					choose(THEME_A),
					showScene(SceneEnum.RULES),
					{ type: GameActionEnum.PAUSE_GAME },
					{ type: GameActionEnum.RESUME_GAME },
				]),
			);

			expect(state.scene.type).toBe(SceneEnum.THEME_CHOSEN);
		});
	});

	describe("tiers and pauses", () => {
		const showTier: GameActionBean = {
			type: GameActionEnum.SHOW_SCENE,
			scene: SceneEnum.TIER_REACHED,
		};

		// 10 questions à 1 point pour 2 équipes : cibles 3, 4, 5 et 6
		function buildTierGame() {
			return buildGameAggregate({
				themes: [Array.from({ length: 10 }, () => DifficultyEnum.EASY)],
				teamCount: 2,
			});
		}

		function answerAndBank(count: number): GameActionBean[] {
			const answers = Array.from({ length: count }, (_, index) => [
				...(index === 0 ? [] : [keepGoing]),
				show,
				judge(VerdictEnum.CORRECT),
			]).flat();
			return [choose(THEME_A), ...answers, bank];
		}

		it("SHOULD pause the game and keep the banked scene WHEN a team reaches the first target", () => {
			const state = replayGame(
				playGameActions(buildTierGame(), answerAndBank(3)),
			);

			expect(state.status).toBe(GameStatusEnum.PAUSED);
			expect(state.reachedTier).toBe(0);
			expect(state.scene).toMatchObject({ type: SceneEnum.BANKED });
		});

		it("SHOULD show the tier menu with the leading team WHEN the host displays it", () => {
			const state = replayGame(
				playGameActions(buildTierGame(), [...answerAndBank(3), showTier]),
			);

			expect(state.scene).toEqual({
				type: SceneEnum.TIER_REACHED,
				tierIndex: 0,
				teamId: RED,
			});
		});

		it("SHOULD resume on the board and aim at the next target WHEN the host continues", () => {
			const state = replayGame(
				playGameActions(buildTierGame(), [
					...answerAndBank(3),
					{ type: GameActionEnum.CONTINUE_TIER },
				]),
			);

			expect(state.status).toBe(GameStatusEnum.RUNNING);
			expect(state.tierIndex).toBe(1);
			expect(state.reachedTier).toBeNull();
			expect(state.scene).toEqual({ type: SceneEnum.BOARD });
		});

		it("SHOULD keep only the highest tier WHEN a team crosses several targets at once", () => {
			const state = replayGame(
				playGameActions(buildTierGame(), answerAndBank(5)),
			);

			expect(state.reachedTier).toBe(2);
		});

		it("SHOULD restore the previous scene WHEN the game is resumed after a pause", () => {
			const paused = playGameActions(buildExampleGame(), [
				choose(THEME_A),
				{ type: GameActionEnum.PAUSE_GAME },
			]);
			const resumed = playGameActions(paused, [
				{ type: GameActionEnum.RESUME_GAME },
			]);

			expect(replayGame(paused).scene).toEqual({ type: SceneEnum.PAUSE });
			expect(replayGame(resumed).status).toBe(GameStatusEnum.RUNNING);
			expect(replayGame(resumed).scene).toMatchObject({
				type: SceneEnum.THEME_CHOSEN,
			});
		});
	});

	describe("free play and closure", () => {
		const lockResult: GameActionBean[] = [
			{ type: GameActionEnum.FINISH_GAME },
			{ type: GameActionEnum.LOCK_RESULT },
		];
		const startFreePlay: GameActionBean = {
			type: GameActionEnum.START_FREE_PLAY,
		};

		it("SHOULD keep the locked scores WHEN a team banks points during free play", () => {
			// Arrange
			const game = playGameActions(buildExampleGame(), [
				...redBanksTwoQuestions,
				...lockResult,
				startFreePlay,
				choose(THEME_A),
				show,
				judge(VerdictEnum.CORRECT),
				bank,
			]);

			// Act
			const state = replayGame(game);

			// Assert
			expect(state.freePlay).toBe(true);
			expect(state.status).toBe(GameStatusEnum.RUNNING);
			expect(computeTeamScore(state, RED)).toBe(2);
			expect(computeTeamScore(state, BLUE)).toBe(0);
		});

		it("SHOULD reopen turns on the board WHEN free play starts", () => {
			// Arrange
			const game = playGameActions(buildExampleGame(), [
				...lockResult,
				startFreePlay,
			]);

			// Act
			const state = replayGame(game);

			// Assert
			expect(state.phase).toBe(TurnPhaseEnum.CHOOSING_THEME);
			expect(state.activeTeamId).toBe(RED);
			expect(state.scene).toEqual({ type: SceneEnum.BOARD });
		});

		it("SHOULD go back to the locked result WHEN the host finishes the free play", () => {
			// Arrange
			const game = playGameActions(buildExampleGame(), [
				...lockResult,
				startFreePlay,
				{ type: GameActionEnum.FINISH_GAME },
			]);

			// Act
			const state = replayGame(game);

			// Assert
			expect(state.status).toBe(GameStatusEnum.LOCKED);
			expect(state.phase).toBe(TurnPhaseEnum.OVER);
		});

		it("SHOULD close the game WHEN the host closes a locked game", () => {
			// Arrange
			const game = playGameActions(buildExampleGame(), [
				...lockResult,
				{ type: GameActionEnum.CLOSE_GAME },
			]);

			// Act
			const state = replayGame(game);

			// Assert
			expect(state.status).toBe(GameStatusEnum.CLOSED);
		});
	});
});

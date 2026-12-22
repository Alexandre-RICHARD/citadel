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
			const themeA = game.themes[0];

			expect(themeA && computeThemePot(themeA, state.questions)).toBe(8);
			expect(state.questions.get(106)?.state).toBe(QuestionStateEnum.TO_PLAY);
			expect(state.activeTeamId).toBe(GREEN);
			expect(state.scene).toEqual({
				type: SceneEnum.WRONG_ANSWER,
				themeId: THEME_A,
				teamId: BLUE,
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
});

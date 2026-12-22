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
});

import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";
import { describe, expect, it } from "vitest";

import { buildGameAggregate } from "../../../testUtils/unit/tunnel/buildGameAggregate.ts";
import { playGameActions } from "../../../testUtils/unit/tunnel/playGameActions.ts";
import type { GameActionBean } from "../bean/game/gameActionBean.type.ts";
import { replayGame } from "../engine/replayGame.ts";
import { buildTurnEndDto } from "./buildTurnEndDto.ts";

const THEME = 100;

function buildGame() {
	return buildGameAggregate({ themes: [[1, 2, 3]], teamCount: 2 });
}

function project(verdict: VerdictEnum, ...next: GameActionBean[]) {
	return buildTurnEndDto(
		replayGame(
			playGameActions(buildGame(), [
				{ type: GameActionEnum.CHOOSE_THEME, gameThemeId: THEME },
				{ type: GameActionEnum.SHOW_QUESTION },
				{ type: GameActionEnum.JUDGE, verdict },
				...next,
			]),
		),
	);
}

function showScene(scene: SceneEnum.RANKING | SceneEnum.BOARD): GameActionBean {
	return { type: GameActionEnum.SHOW_SCENE, scene };
}

describe("buildTurnEndDto.ts", () => {
	describe("result of the turn", () => {
		it("SHOULD name the team without points WHEN it answered wrong", () => {
			expect(project(VerdictEnum.WRONG)).toEqual({
				teamId: 1,
				themeId: THEME,
				bankedPoints: null,
			});
		});

		it("SHOULD give the points WHEN the team banks", () => {
			expect(
				project(VerdictEnum.CORRECT, { type: GameActionEnum.BANK_STREAK })
					?.bankedPoints,
			).toBe(1);
		});

		it("SHOULD stay empty WHEN the team still has to decide", () => {
			expect(project(VerdictEnum.CORRECT)).toBeNull();
		});
	});

	describe("moving on", () => {
		it("SHOULD keep the result WHEN the ranking covers it", () => {
			expect(
				project(VerdictEnum.WRONG, showScene(SceneEnum.RANKING)),
			).not.toBeNull();
		});

		it("SHOULD forget the result WHEN the host goes back to the board", () => {
			expect(project(VerdictEnum.WRONG, showScene(SceneEnum.BOARD))).toBeNull();
		});
	});
});

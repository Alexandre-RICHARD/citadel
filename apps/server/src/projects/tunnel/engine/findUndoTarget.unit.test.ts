import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { describe, expect, it } from "vitest";

import type { GameEventBean } from "../bean/game/gameEventBean.type.ts";
import { findUndoTarget } from "./findUndoTarget.ts";

const NOW = new Date("2026-12-31T22:00:10Z");

function secondsAgo(seconds: number): Date {
	return new Date(NOW.getTime() - seconds * 1000);
}

function themeChosen(seq: number, createdAt: Date): GameEventBean {
	return {
		type: GameEventTypeEnum.THEME_CHOSEN,
		payload: { teamId: 1, themeId: 100 },
		seq,
		createdAt,
		undoneAt: null,
	};
}

describe("findUndoTarget.ts", () => {
	describe("undo window", () => {
		it("SHOULD return the last action WHEN it is important and less than 10 seconds old", () => {
			const event = themeChosen(1, secondsAgo(9));

			expect(findUndoTarget([event], NOW)).toBe(event);
		});

		it("SHOULD return nothing WHEN the last action is more than 10 seconds old", () => {
			expect(findUndoTarget([themeChosen(1, secondsAgo(11))], NOW)).toBeNull();
		});

		it("SHOULD return nothing WHEN the last action shows a question", () => {
			const events: GameEventBean[] = [
				themeChosen(1, secondsAgo(3)),
				{
					type: GameEventTypeEnum.QUESTION_SHOWN,
					payload: { questionId: 101 },
					seq: 2,
					createdAt: secondsAgo(2),
					undoneAt: null,
				},
			];

			expect(findUndoTarget(events, NOW)).toBeNull();
		});

		it("SHOULD skip scene changes WHEN looking for the last action", () => {
			const event = themeChosen(1, secondsAgo(3));
			const events: GameEventBean[] = [
				event,
				{
					type: GameEventTypeEnum.SCENE_CHANGED,
					payload: { scene: SceneEnum.RANKING },
					seq: 2,
					createdAt: secondsAgo(2),
					undoneAt: null,
				},
			];

			expect(findUndoTarget(events, NOW)).toBe(event);
		});

		it("SHOULD return nothing WHEN the last action is itself an undo", () => {
			const events: GameEventBean[] = [
				themeChosen(1, secondsAgo(5)),
				{ ...themeChosen(2, secondsAgo(4)), undoneAt: secondsAgo(1) },
				{
					type: GameEventTypeEnum.ACTION_UNDONE,
					payload: { targetSeq: 2 },
					seq: 3,
					createdAt: secondsAgo(1),
					undoneAt: null,
				},
			];

			expect(findUndoTarget(events, NOW)).toBeNull();
		});
	});
});

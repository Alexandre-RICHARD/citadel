import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { describe, expect, it } from "vitest";

import { findStatsSlideIndex } from "./findStatsSlideIndex";

const signal = { type: GameSignalEnum.STATS, slideIndex: 4 } as const;

describe("findStatsSlideIndex.ts", () => {
	describe("Slide of a signal", () => {
		it("SHOULD give the slide WHEN the result is locked", () => {
			expect(findStatsSlideIndex(GameStatusEnum.LOCKED, signal)).toBe(4);
		});

		it("SHOULD ignore a late signal WHEN the game goes on for fun", () => {
			expect(findStatsSlideIndex(GameStatusEnum.RUNNING, signal)).toBeNull();
		});
	});
});

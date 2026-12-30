import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { describe, expect, it } from "vitest";

import { findPresentationStep } from "./findPresentationStep";

const signal = { type: GameSignalEnum.TEAM_PRESENTATION, teamId: 3 } as const;

describe("findPresentationStep.ts", () => {
	describe("Step of a signal", () => {
		it("SHOULD give the presented team WHEN the game is a draft", () => {
			expect(findPresentationStep(GameStatusEnum.DRAFT, signal)).toEqual({
				teamId: 3,
			});
		});

		it("SHOULD ignore a late signal WHEN the game has started", () => {
			expect(findPresentationStep(GameStatusEnum.RUNNING, signal)).toBeNull();
		});

		it("SHOULD give nothing WHEN the signal is of another type", () => {
			expect(
				findPresentationStep(GameStatusEnum.DRAFT, {
					type: GameSignalEnum.CLEAR,
				}),
			).toBeNull();
		});
	});
});
